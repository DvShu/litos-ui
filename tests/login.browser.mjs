import * as loginModule from "litos-ui/login";

if (__LOGIN_SOURCE__ && !customElements.get("l-login")) {
  customElements.define("l-login", loginModule.default);
}

const checks = [];
const check = (name, pass) => {
  if (!pass) throw new Error(name);
  checks.push(name);
};
const settle = () =>
  new Promise((resolve) => requestAnimationFrame(() => requestAnimationFrame(resolve)));
const credentials = { username: "fixture-user", password: "fixture-password!" };
const retryCredentials = { username: "retry-user", password: "retry-password!" };
const privateMessage = "private authentication diagnostic";
const errorText = "<b data-login-error-probe>Sign-in failed. Try again.</b>";

const boundary = document.createElement("div");
const scope = boundary.attachShadow({ mode: "open" });
const login = document.createElement("l-login");
const successes = [];
document.addEventListener("login-success", (event) => successes.push(event));
scope.append(login);
document.body.append(boundary);

const root = () => login.shadowRoot ?? login;
const username = () => root().querySelector('input[name="username"]');
const password = () => root().querySelector('input[name="password"]');
const submit = () => root().querySelector('button[type="submit"]');
const toggle = () => root().querySelector('button[type="button"][aria-pressed]');
const form = () => submit().form;
const alert = () =>
  [...root().querySelectorAll('[role="alert"]')].find(
    (element) => element.checkVisibility() && element.textContent.trim(),
  );
const alertText = () => alert()?.textContent.trim() ?? "";
const masked = () =>
  password().type === "password" && toggle().getAttribute("aria-pressed") === "false";
const shown = () => password().type === "text" && toggle().getAttribute("aria-pressed") === "true";
const fieldsMatch = (values) =>
  username().value === values.username && password().value === values.password;
const fill = (values) => {
  for (const [input, value] of [
    [username(), values.username],
    [password(), values.password],
  ]) {
    input.value = value;
    input.dispatchEvent(new Event("input", { bubbles: true, composed: true }));
  }
};
const requestSubmit = () => form().requestSubmit();
const attempts = [];
const deferAuthentication = (values, signal) =>
  new Promise((resolve, reject) => {
    // Deliberately ignore abort in the mock: late settlement must be ignored by Login itself.
    attempts.push({ values, signal, resolve, reject });
  });
const checkSuccess = (count, values) => {
  check(
    "success bubbles and crosses the fixture shadow boundary exactly once",
    successes.length === count,
  );
  const event = successes.at(-1);
  check("success event has bubbling and composed flags", event.bubbles && event.composed);
  const detail = JSON.stringify(event.detail) ?? "";
  check(
    "success event detail contains no submitted credentials",
    !detail.includes(values.username) && !detail.includes(values.password),
  );
};

async function setup() {
  await settle();
  check(
    "l-login is registered from the requested entry",
    __LOGIN_SOURCE__
      ? login instanceof loginModule.default
      : login.constructor === customElements.get("l-login"),
  );
  check(
    "username and password are native inputs",
    username() instanceof HTMLInputElement && password() instanceof HTMLInputElement,
  );
  check(
    "credential inputs and submit button share a native form",
    form() instanceof HTMLFormElement && username().form === form() && password().form === form(),
  );
  check(
    "native inputs expose login autofill hints",
    username().autocomplete === "username" && password().autocomplete === "current-password",
  );
  check("password starts masked and the toggle starts unpressed", masked());
  check("without authenticate the native submit is disabled", submit().matches(":disabled"));

  for (const title of ["Sign in to this fixture", "Updated login heading"]) {
    login.setAttribute("heading", title);
    await settle();
    check(`heading updates to '${title}'`, root().textContent.includes(title));
  }

  login.authenticate = deferAuthentication;
  await settle();
  fill({ username: "", password: credentials.password });
  requestSubmit();
  await settle();
  check("missing username does not authenticate", attempts.length === 0 && successes.length === 0);
  login.reset();
}

async function verifyKeyboardToggle() {
  await settle();
  check("native input enters both credentials", fieldsMatch(credentials));
  check(
    "Space reveals the password and presses the toggle without submitting",
    shown() && attempts.length === 0,
  );
}

async function verifyKeyboardSubmit() {
  await settle();
  check("Enter submits the form exactly once", attempts.length === 1 && successes.length === 0);
  const attempt = attempts[0];
  check(
    "authenticate receives the entered credentials and a live AbortSignal",
    attempt.values.username === credentials.username &&
      attempt.values.password === credentials.password &&
      attempt.signal instanceof AbortSignal &&
      !attempt.signal.aborted,
  );
  submit().click();
  requestSubmit();
  await settle();
  check("pending authentication blocks additional valid submissions", attempts.length === 1);
  attempt.resolve();
  await settle();
  checkSuccess(1, credentials);
  check(
    "successful authentication clears and masks the password",
    password().value === "" && masked(),
  );
  check("successful authentication does not show an alert", !alertText());
}

async function verifyMissingPassword() {
  await settle();
  check(
    "Enter with the password missing does not authenticate",
    attempts.length === 0 && successes.length === 0,
  );
}

async function verifyErrorsAndReset() {
  fill(credentials);
  requestSubmit();
  await settle();
  check("the form can submit again after success", attempts.length === 2);
  attempts
    .at(-1)
    .reject(new Error(`${privateMessage}: ${credentials.username}/${credentials.password}`));
  await settle();
  const generic = alertText();
  check(
    "a rejection shows a nonempty generic alert without leaking the error or credentials",
    generic &&
      ![privateMessage, credentials.username, credentials.password].some((value) =>
        generic.includes(value),
      ),
  );
  check("a rejected attempt does not emit login-success", successes.length === 1);

  login.setAttribute("error-text", errorText);
  fill(credentials);
  requestSubmit();
  await settle();
  check("the form can retry after failure", attempts.length === 3);
  attempts.at(-1).reject(new Error(privateMessage));
  await settle();
  check(
    "configured error text appears as literal text in the alert",
    alertText() === errorText && !root().querySelector("[data-login-error-probe]"),
  );

  login.reset();
  await settle();
  check("reset clears an active error alert", !alertText());

  fill(credentials);
  toggle().click();
  await settle();
  check("the password can be revealed again after reset", fieldsMatch(credentials) && shown());
  requestSubmit();
  await settle();
  check("precondition: an authentication attempt is pending before reset", attempts.length === 4);
  const canceled = attempts.at(-1);
  login.reset();
  await settle();
  check("reset aborts the pending AbortSignal", canceled.signal.aborted);
  check(
    "reset clears both fields and masks the password",
    !username().value && !password().value && masked(),
  );
  canceled.resolve();
  await settle();
  check("late success from reset is ignored", successes.length === 1 && !alertText());
}

async function verifyDisabled() {
  fill(credentials);
  login.setAttribute("disabled", "");
  await settle();
  submit().click();
  requestSubmit();
  await settle();
  check(
    "disabled Login ignores valid submission even with authenticate set",
    attempts.length === 4 && successes.length === 1,
  );
  login.removeAttribute("disabled");
  login.authenticate = undefined;
  await settle();
  check("removing authenticate disables the submit button again", submit().matches(":disabled"));
}

async function verifyReconnect() {
  login.authenticate = deferAuthentication;
  await settle();
  for (const outcome of ["resolve", "reject"]) {
    const start = attempts.length;
    const completed = successes.length;
    fill(credentials);
    if (!shown()) toggle().click();
    await settle();
    check("precondition: the password is revealed before an attempt is disconnected", shown());
    requestSubmit();
    await settle();
    check(
      "precondition: authentication is pending before disconnect",
      attempts.length === start + 1,
    );
    const stale = attempts.at(-1);
    login.remove();
    await settle();
    check("disconnect aborts the pending AbortSignal", stale.signal.aborted);
    scope.append(login);
    await settle();
    check("reconnect remasks the password", masked());

    fill(retryCredentials);
    requestSubmit();
    await settle();
    check("a new attempt can start after reconnect", attempts.length === start + 2);
    const current = attempts.at(-1);
    stale[outcome](new Error(privateMessage));
    await settle();
    check(
      `stale ${outcome} after reconnect cannot change the current fields, alert or success events`,
      fieldsMatch(retryCredentials) && !alertText() && successes.length === completed,
    );
    requestSubmit();
    await settle();
    check(
      "stale completion does not unblock a still-pending attempt",
      attempts.length === start + 2 && !current.signal.aborted,
    );
    current.resolve();
    await settle();
    checkSuccess(completed + 1, retryCredentials);
    check(
      "the current reconnect attempt clears and remasks its password",
      password().value === "" && masked(),
    );
  }
}

async function verifySynchronousCallback() {
  const completed = successes.length;
  const calls = [];
  login.authenticate = (values, signal) => {
    calls.push({ values, signal });
  };
  await settle();
  fill(credentials);
  requestSubmit();
  await settle();
  check(
    "a callback returning void authenticates once with the submitted fields and an AbortSignal",
    calls.length === 1 &&
      calls[0].values.username === credentials.username &&
      calls[0].values.password === credentials.password &&
      calls[0].signal instanceof AbortSignal,
  );
  checkSuccess(completed + 1, credentials);
  check(
    "synchronous success also clears and masks the password",
    password().value === "" && masked(),
  );
}

window.loginFixture = {
  checks,
  credentials,
  setup,
  focusUsername: () => username().focus(),
  focusPassword: () => password().focus(),
  focusToggle: () => toggle().focus(),
  verifyMissingPassword,
  verifyKeyboardToggle,
  verifyKeyboardSubmit,
  verifyErrorsAndReset,
  verifyDisabled,
  verifyReconnect,
  verifySynchronousCallback,
};