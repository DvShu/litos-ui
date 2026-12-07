import type { default as Login, LoginPhoneCodeRequest } from "../../../src/components/login";
import { loginDemoCopy } from "./login-demo-language";

type DemoStatus = "success" | "codeSent" | "registered" | "resetDone";

function delay(signal: AbortSignal) {
  signal.throwIfAborted();
  return new Promise<void>((resolve, reject) => {
    const timer = setTimeout(() => {
      signal.removeEventListener("abort", cancel);
      resolve();
    }, 450);
    function cancel() {
      clearTimeout(timer);
      reject(signal.reason);
    }
    signal.addEventListener("abort", cancel, { once: true });
  });
}

export function bindLoginDemoAuth(
  login: Login,
  showStatus: (status: DemoStatus | null) => void,
  signal: AbortSignal,
) {
  if (signal.aborted) return;

  const demoPhone = "+12025550142";
  const matchesDemoPhone = ({ phone, dialCode }: LoginPhoneCodeRequest) =>
    dialCode === undefined ? phone === demoPhone : dialCode === "+1" && phone === "2025550142";
  const demoCode = "123456";
  const getForm = () => (login.view === "login" ? login.loginMethod : login.view);
  let currentForm = getForm();
  let activeRequest: AbortController | undefined;

  const clearFeedback = () => {
    login.removeAttribute("error-text");
    showStatus(null);
  };
  const observer = new MutationObserver(() => {
    const nextForm = getForm();
    if (nextForm === currentForm) return;
    currentForm = nextForm;
    activeRequest?.abort();
    clearFeedback();
  });
  observer.observe(login, { attributeFilter: ["view", "login-method"] });
  signal.addEventListener(
    "abort",
    () => {
      observer.disconnect();
      activeRequest?.abort();
    },
    { once: true },
  );

  async function run(
    resolveStatus: () => DemoStatus | undefined,
    failure: "submitFailed" | "codeFailed",
  ) {
    if (signal.aborted || login.loading) return;

    const request = new AbortController();
    const requestedForm = getForm();
    currentForm = requestedForm;
    activeRequest = request;

    try {
      login.loading = true;
      clearFeedback();
      await delay(request.signal);
      if (request.signal.aborted || requestedForm !== getForm()) return;
      const status = resolveStatus();
      if (status) {
        if (status !== "codeSent") login.reset();
        showStatus(status);
      } else {
        const locale = login.getAttribute("locale") === "en" ? "en" : "zh-CN";
        login.setAttribute("error-text", loginDemoCopy[locale][failure]);
      }
    } catch (error) {
      if (!request.signal.aborted) throw error;
    } finally {
      activeRequest = undefined;
      login.loading = false;
    }
  }

  login.addEventListener(
    "submit",
    ({ detail }) => {
      return run(() => {
        const { action, params } = detail;
        if (action === "login") {
          return params.username === "demo@example.com" && params.password === "demo1234"
            ? "success"
            : undefined;
        }
        if (params.code !== demoCode) return;
        if (action === "phone-login") return matchesDemoPhone(params) ? "success" : undefined;
        return action === "register" ? "registered" : "resetDone";
      }, "submitFailed");
    },
    { signal },
  );
  login.addEventListener(
    "send-code",
    ({ detail: { params } }) => {
      return run(
        () => ("phone" in params && !matchesDemoPhone(params) ? undefined : "codeSent"),
        "codeFailed",
      );
    },
    { signal },
  );
}