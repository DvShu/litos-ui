import {
  BaseComponent,
  Button,
  Checkbox,
  EyeOffOutlineIcon,
  EyeOutlineIcon,
  Form,
  FormItem,
  Input,
  LoadingIcon,
  MailOutlineIcon,
  MobileOutlineIcon,
  regist,
} from "litos-ui";
import * as loginModule from "litos-ui/login";
import { bindLoginDemoAuth } from "../docs/.vitepress/theme/login-demo-auth.ts";

if (__LOGIN_SOURCE__)
  regist([FormItem, Form, Input, Button, Checkbox, LoadingIcon, loginModule.default]);

const checks = [];
const check = (name, pass) => {
  if (!pass) throw new Error(name);
  checks.push(name);
};
const settle = () =>
  new Promise((resolve) => requestAnimationFrame(() => requestAnimationFrame(resolve)));
let codeClockTime = Date.now() - 3_600_000;
async function withCodeClock(verify) {
  const { now } = Date;
  const { setTimeout, clearTimeout } = window;
  const pending = new Map();
  let nextTimer = 0;
  Date.now = () => codeClockTime;
  window.setTimeout = (callback, delay = 0, ...args) => {
    if (delay <= 0) return setTimeout.call(window, callback, delay, ...args);
    const id = --nextTimer;
    pending.set(id, { callback: () => callback(...args), due: codeClockTime + delay });
    return id;
  };
  window.clearTimeout = (id) => {
    if (id < 0) pending.delete(id);
    else clearTimeout.call(window, id);
  };
  const advance = (milliseconds = 60_000) => {
    codeClockTime += milliseconds;
    for (const [id, timer] of pending) {
      if (timer.due > codeClockTime) continue;
      pending.delete(id);
      timer.callback();
    }
  };
  try {
    await verify(advance);
  } finally {
    try {
      advance();
    } finally {
      Date.now = now;
      window.setTimeout = setTimeout;
      window.clearTimeout = clearTimeout;
    }
  }
}
const credentials = { email: "fixture-user@example.test", password: "fixture-password!" };
const retryCredentials = { email: "retry-user@example.test", password: "retry-password!" };
const errorText = "<b data-login-error-probe>Sign-in failed. Try again.</b>";
const gif = "data:image/gif;base64,R0lGODlhAQABAIAAAAAAAP///yH5BAEAAAAALAAAAAABAAEAAAIBRAA7";
check(
  "login and its form components are registered before mounting",
  ["l-login", "l-form", "l-form-item", "l-input", "l-button", "l-checkbox"].every((name) =>
    customElements.get(name),
  ),
);

const boundary = document.createElement("div");
const scope = boundary.attachShadow({ mode: "open" });
const login = document.createElement("l-login");
const submitEvents = [];
const codeEvents = [];
const escapedFormEvents = [];
document.addEventListener("change", (event) => escapedFormEvents.push(event), true);
document.addEventListener(
  "submit",
  (event) => {
    if (event.composedPath()[0] === login && event instanceof CustomEvent) submitEvents.push(event);
    else escapedFormEvents.push(event);
  },
  true,
);
document.addEventListener("send-code", (event) => codeEvents.push(event), true);
scope.append(login);
document.body.append(boundary);

const root = () => login.shadowRoot ?? login;
const emailField = () => root().querySelector('l-input[name="email"]');
const passwordField = () => root().querySelector('l-input[name="password"]');
const emailInput = () => emailField().shadowRoot.querySelector("input");
const password = () => passwordField().shadowRoot.querySelector("input");
const submit = () => root().querySelector('l-button[html-type="submit"]');
const spinner = () => submit().shadowRoot.querySelector("l-loading-icon");
const toggle = () => root().querySelector(".reveal");
const eyeIcons = () => [...toggle().children];
const visibleEye = () => {
  const icons = eyeIcons().filter((icon) => icon.checkVisibility());
  return icons.length === 1 ? icons[0].localName : undefined;
};
const form = () => submit().form;
const alert = () =>
  [...root().querySelectorAll('[role="alert"]')].find(
    (element) => element.checkVisibility() && element.textContent.trim(),
  );
const alertText = () => alert()?.textContent.trim() ?? "";
const masked = () =>
  password().type === "password" &&
  toggle().getAttribute("aria-pressed") === "false" &&
  visibleEye() === "l-eye-outline-icon";
const shown = () =>
  password().type === "text" &&
  toggle().getAttribute("aria-pressed") === "true" &&
  visibleEye() === "l-eye-off-outline-icon";
const fieldsMatch = (values) =>
  emailInput().value === values.email && password().value === values.password;
const fill = (values) => {
  for (const [input, value] of [
    [emailInput(), values.email],
    [password(), values.password],
  ]) {
    input.value = value;
    input.dispatchEvent(new Event("input", { bubbles: true, composed: true }));
  }
};
const requestSubmit = () => form().requestSubmit();
const matchesDetail = (event, detail) => JSON.stringify(event?.detail) === JSON.stringify(detail);

function verifyInitialRender() {
  const markup = "<strong data-login-heading-probe>Custom title</strong>";
  const inertDocument = document.implementation.createHTMLDocument();
  const unupgraded = inertDocument.createElement("l-login");
  unupgraded.setAttribute("heading", markup);
  unupgraded.setAttribute("description", "Initial description");
  unupgraded.setAttribute("locale", "en");
  unupgraded.setAttribute("logo-src", gif);
  unupgraded.setAttribute("logo-alt", "Initial logo");
  unupgraded.setAttribute("image-src", gif);
  unupgraded.setAttribute("image-alt", "Initial image");

  scope.append(unupgraded);
  const shadow = unupgraded.shadowRoot;
  const initialHeading = shadow.querySelector('[part="heading"]');
  check(
    "the initial heading is rendered as text and the labels use the initial locale",
    initialHeading.textContent === markup &&
      !shadow.querySelector("[data-login-heading-probe]") &&
      shadow.querySelector('label[for="login-password"]').textContent === "Password" &&
      shadow.querySelector('[part="language-switch"] button[aria-pressed="true"]').lang === "en",
  );
  check(
    "an initial description renders below the heading",
    initialHeading.nextElementSibling?.matches('p[part="description"]') &&
      initialHeading.nextElementSibling.textContent === "Initial description",
  );
  check(
    "the native inputs have English placeholders on first render",
    shadow.querySelector("#login-email").shadowRoot.querySelector("input").placeholder ===
      "Enter your email" &&
      shadow.querySelector("#login-password").shadowRoot.querySelector("input").placeholder ===
        "Enter your password",
  );
  check(
    "initial submit is available for event-driven applications",
    !shadow.querySelector('l-button[html-type="submit"]').matches(":disabled"),
  );
  const logo = shadow.querySelector('[part="logo"]');
  const image = shadow.querySelector('[part="image"]');
  check(
    "both initial image addresses and alt texts are present in the mounted layout",
    !logo.hidden &&
      logo.alt === "Initial logo" &&
      logo.getAttribute("src") === gif &&
      !shadow.querySelector('[part="visual"]').hidden &&
      image.alt === "Initial image" &&
      image.getAttribute("src") === gif,
  );
  unupgraded.remove();
  const disabled = inertDocument.createElement("l-login");
  disabled.disabled = true;
  scope.append(disabled);
  check(
    "disabled assigned before upgrade is reflected and initializes the disabled controls",
    !Object.hasOwn(disabled, "disabled") &&
      disabled.hasAttribute("disabled") &&
      disabled.shadowRoot.querySelector("l-form").disabled &&
      disabled.shadowRoot.querySelector(".reveal").disabled &&
      disabled.shadowRoot.querySelector('l-button[html-type="submit"]').matches(":disabled"),
  );
  disabled.remove();

  const configured = inertDocument.createElement("l-login");
  configured.setAttribute("login-method", "phone");
  configured.setAttribute("default-dial-code", "65");
  configured.setAttribute("allow-dial-code-select", "false");
  scope.append(configured);
  const dialCode = configured.shadowRoot.querySelector(".dial-code");
  check(
    "initial attributes lock a built-in calling code before the first frame",
    dialCode.disabled &&
      dialCode.value === "+65" &&
      dialCode.selectedOptions[0].textContent === "+65 新加坡" &&
      configured.defaultDialCode === "+65",
  );
  configured.remove();

  const pending = inertDocument.createElement("l-login");
  pending.loginMethod = "phone";
  pending.dialCodeOptions = [{ dialCode: "+44", label: "英国" }, { dialCode: "+81" }];
  pending.defaultDialCode = "+81";
  pending.allowDialCodeSelect = false;
  scope.append(pending);
  const pendingDialCode = pending.shadowRoot.querySelector(".dial-code");
  check(
    "calling code properties assigned before upgrade apply the custom array directly",
    pendingDialCode.value === "+81" &&
      pendingDialCode.disabled &&
      pending.getAttribute("default-dial-code") === "+81" &&
      pending.getAttribute("allow-dial-code-select") === "false" &&
      pending.dialCodeOptions.length === 2 &&
      !pending.hasAttribute("dial-code-options"),
  );
  pending.remove();
}

async function setup() {
  verifyInitialRender();
  await settle();
  check(
    "l-login is registered from the requested entry",
    __LOGIN_SOURCE__
      ? login instanceof loginModule.default
      : login.constructor === customElements.get("l-login"),
  );
  check(
    "email and password are native inputs",
    emailInput() instanceof HTMLInputElement && password() instanceof HTMLInputElement,
  );
  check(
    "credential fields use a single border on the shared input component",
    [
      [emailField(), emailInput()],
      [passwordField(), password()],
    ].every(([field, input]) => {
      const style = getComputedStyle(field);
      return (
        style.borderInlineStartStyle === "solid" &&
        Number.parseFloat(style.borderInlineStartWidth) > 0 &&
        getComputedStyle(input).borderInlineStartWidth === "0px"
      );
    }),
  );
  check(
    "shared form, field and submit components belong to the login form",
    form() instanceof HTMLFormElement &&
      form() === root().querySelector("l-form").nativeForm &&
      emailField().form === form() &&
      passwordField().form === form() &&
      root().querySelectorAll("l-form-item:not([hidden])").length === 2,
  );
  check(
    "the native form and both inputs opt out of autocomplete",
    form().autocomplete === "off" &&
      emailInput().autocomplete === "off" &&
      password().autocomplete === "off",
  );
  if (__LOGIN_SOURCE__) {
    check(
      "the original manual registration renders both fallback glyphs",
      eyeIcons().length === 2 &&
        eyeIcons().every((icon) => icon.querySelector("svg path")) &&
        masked(),
    );
    check(
      "manual Login registration renders the login method glyphs before registering the icons",
      Boolean(root().querySelector("l-mail-outline-icon svg path")) &&
        Boolean(root().querySelector("l-mobile-outline-icon svg path")),
    );
    regist([EyeOutlineIcon, EyeOffOutlineIcon, MailOutlineIcon, MobileOutlineIcon]);
  }
  check(
    "both registered eye icons contain SVG paths and the masked password starts with the open eye",
    eyeIcons().length === 2 &&
      eyeIcons().every((icon) => icon.shadowRoot?.querySelector("svg path")) &&
      masked(),
  );
  check(
    "the icon-only toggle exposes a localized accessible name",
    toggle().textContent.trim() === "" && toggle().getAttribute("aria-label") === "显示密码",
  );
  check("a submit listener need not be registered before mounting", !submit().matches(":disabled"));
  check(
    "the default login uses Chinese placeholders",
    emailInput().placeholder === "请输入邮箱" && password().placeholder === "请输入密码",
  );
  check(
    "credential inputs keep their editing hints and accessible labels",
    emailInput().enterKeyHint === "next" &&
      password().enterKeyHint === "go" &&
      !emailInput().spellcheck &&
      !password().spellcheck &&
      !!emailInput().getAttribute("aria-label") &&
      !!password().getAttribute("aria-label"),
  );

  for (const title of ["Sign in to this fixture", "Updated login heading"]) {
    login.setAttribute("heading", title);
    await settle();
    check(`heading updates to '${title}'`, root().textContent.includes(title));
  }

  await settle();
  fill({ email: "", password: credentials.password });
  requestSubmit();
  await settle();
  check("missing email does not emit a submit event", submitEvents.length === 0);
  login.reset();
}

async function verifyKeyboardToggle() {
  await settle();
  check("native input enters both credentials", fieldsMatch(credentials));
  check(
    "Space reveals the password and presses the toggle without submitting",
    shown() && submitEvents.length === 0,
  );
  const button = toggle();
  const style = getComputedStyle(button);
  const glyph = button.querySelector("l-eye-off-outline-icon").shadowRoot.querySelector("path");
  check(
    "the pressed toggle colors the glyph red and shows keyboard focus without an outer border",
    getComputedStyle(glyph).stroke === "rgb(245, 34, 45)" &&
      style.borderBlockEndWidth === "0px" &&
      style.outlineStyle === "none" &&
      button.matches(":focus-visible") &&
      getComputedStyle(button, "::after").borderBlockEndWidth === "2px",
  );
  for (const field of [emailField(), passwordField()]) {
    field.formStateRestoreCallback("autofilled value", "autocomplete");
    field.formStateRestoreCallback(JSON.stringify({ version: 1, value: "stale value" }), "restore");
  }
  check(
    "both fields reject browser autofill and history restoration, even with the password revealed",
    password().autocomplete === "off" && fieldsMatch(credentials),
  );
  password().dispatchEvent(new Event("change", { bubbles: true }));
  check("credential change events stay inside login", escapedFormEvents.length === 0);
}

async function verifyKeyboardSubmit() {
  await settle();
  const event = submitEvents[0];
  check(
    "Enter emits one composed submit event with email and password",
    submitEvents.length === 1 &&
      event.bubbles &&
      event.composed &&
      matchesDetail(event, { action: "login", params: credentials }) &&
      escapedFormEvents.length === 0,
  );
  check(
    "dispatching a submit leaves input values and feedback under application control",
    fieldsMatch(credentials) && shown() && !login.loading && !spinner() && !alertText(),
  );
  login.loading = true;
  requestSubmit();
  await settle();
  check(
    "application loading displays the icon with the action text and blocks repeated submission",
    submitEvents.length === 1 &&
      !!spinner()?.shadowRoot?.querySelector("svg") &&
      submit().getAttribute("loading-text") === submit().textContent,
  );
  login.loading = false;
  login.reset();
  await settle();
  check(
    "application reset clears the form and remasks the password",
    masked() && fieldsMatch({ email: "", password: "" }),
  );
}

async function verifyMissingPassword() {
  await settle();
  check(
    "a missing password reports a field-specific message without submitting",
    passwordField().validity.customError &&
      passwordField().validationMessage === "请输入 8～30 个字符的密码" &&
      submitEvents.length === 0,
  );
}

async function verifyErrorsAndReset() {
  fill(credentials);
  login.setAttribute("error-text", errorText);
  await settle();
  check(
    "the application error appears immediately and renders as plain text",
    alertText() === errorText && !root().querySelector("[data-login-error-probe]"),
  );
  fill(retryCredentials);
  await settle();
  check("editing inputs preserves the application error", alertText() === errorText);
  login.loading = true;
  login.reset();
  await settle();
  check(
    "reset clears fields while preserving application loading and error state",
    login.loading && alertText() === errorText && fieldsMatch({ email: "", password: "" }),
  );
  login.loading = false;
  login.setAttribute("error-text", "   ");
  await settle();
  check("a blank error-text attribute clears the alert", !alertText());
  login.setAttribute("error-text", errorText);
  await settle();
  login.removeAttribute("error-text");
  await settle();
  check("removing the error-text attribute clears the alert", !alertText());
}

function verifyErrorDuration() {
  const demo = document.createElement("l-login");
  const { requestAnimationFrame, cancelAnimationFrame } = window;
  const { now } = performance;
  const pendingFrames = new Map();
  let time = 0;
  let nextFrame = 0;
  performance.now = () => time;
  window.requestAnimationFrame = (callback) => {
    const id = --nextFrame;
    pendingFrames.set(id, callback);
    return id;
  };
  window.cancelAnimationFrame = (id) => {
    if (id < 0) pendingFrames.delete(id);
    else cancelAnimationFrame.call(window, id);
  };
  const advanceFrame = (elapsed = 0) => {
    time += elapsed;
    for (const [id, callback] of [...pendingFrames]) {
      if (pendingFrames.delete(id)) callback(time);
    }
  };
  const displayed = () => demo.shadowRoot.querySelector('[part="error"]').textContent;

  try {
    demo.setAttribute("error-duration", "2");
    demo.setAttribute("error-text", "First error");
    scope.append(demo);
    advanceFrame(1000);
    check("the initial error is visible before its deadline", displayed() === "First error");
    demo.setAttribute("error-text", "New error");
    advanceFrame(1000);
    check("replacing an error restarts its duration", displayed() === "New error");

    demo.setAttribute("error-duration", "0.5");
    advanceFrame(499);
    check("a changed duration applies to the visible error", displayed() === "New error");
    advanceFrame(1);
    advanceFrame();
    check(
      "the deadline clears the attribute and alert",
      !demo.hasAttribute("error-text") && !displayed(),
    );

    demo.setAttribute("error-text", "Keep while detached");
    advanceFrame(100);
    demo.remove();
    advanceFrame(1000);
    check(
      "disconnect cancels the pending dismissal",
      demo.getAttribute("error-text") === "Keep while detached",
    );
    scope.append(demo);
    advanceFrame(500);
    advanceFrame();
    check(
      "reconnecting restarts dismissal of a visible error",
      !demo.hasAttribute("error-text") && !displayed(),
    );

    demo.setAttribute("error-text", "Persistent error");
    demo.setAttribute("error-duration", "0");
    advanceFrame(5000);
    check(
      "setting the duration to zero cancels automatic dismissal",
      displayed() === "Persistent error",
    );
  } finally {
    demo.remove();
    performance.now = now;
    window.requestAnimationFrame = requestAnimationFrame;
    window.cancelAnimationFrame = cancelAnimationFrame;
  }
}

async function verifyDisabled() {
  const count = submitEvents.length;
  fill(credentials);
  login.setAttribute("disabled", "");
  await settle();
  submit().click();
  requestSubmit();
  await settle();
  check("disabled Login ignores valid submission", submitEvents.length === count);
  login.removeAttribute("disabled");
  await settle();
  requestSubmit();
  await settle();
  check(
    "enabling Login allows submission without changing entered credentials",
    submitEvents.length === count + 1 && !spinner() && fieldsMatch(credentials),
  );
}

async function verifyReconnect() {
  const count = submitEvents.length;
  toggle().click();
  await settle();
  check("precondition: the password is revealed before disconnect", shown());
  login.remove();
  await settle();
  scope.append(login);
  await settle();
  check("reconnect remasks the password", masked());
  const glyph = toggle().querySelector("l-eye-outline-icon").shadowRoot.querySelector("path");
  glyph.dispatchEvent(new MouseEvent("click", { bubbles: true, composed: true }));
  await settle();
  check("a nested icon click reaches the password toggle after reconnect", shown());
  toggle().click();
  await settle();
  fill({ ...retryCredentials, email: ` ${retryCredentials.email} ` });
  requestSubmit();
  await settle();
  check(
    "the reconnected form emits exactly one event with trimmed email credentials",
    submitEvents.length === count + 1 &&
      matchesDetail(submitEvents.at(-1), { action: "login", params: retryCredentials }),
  );
}

async function verifyFrameUpdates() {
  class UpdateProbe extends BaseComponent {
    static observedAttributes = ["first", "second", "third", "fourth"];
    updates = [];

    updateDOM(changed) {
      this.updates.push([...changed]);
      if (changed.has("first")) {
        this.setAttribute("third", "from the update");
        this.setAttribute("fourth", "from the update");
      }
    }
  }
  customElements.define("login-test-update-probe", UpdateProbe);
  const probe = new UpdateProbe();
  scope.append(probe);
  probe.setAttribute("first", "initial");
  probe.setAttribute("second", "same frame");
  await settle();
  check(
    "attribute changes within updateDOM are batched in a second frame",
    JSON.stringify(probe.updates) ===
      JSON.stringify([
        ["first", "second"],
        ["third", "fourth"],
      ]),
  );
  probe.setAttribute("first", "after disconnect");
  probe.remove();
  await settle();
  check("disconnect cancels an update waiting for the next frame", probe.updates.length === 2);
}

async function verifyAttributeUpdates() {
  const shadow = root();
  const mail = shadow.querySelector("l-mail-outline-icon");
  const mobile = shadow.querySelector("l-mobile-outline-icon");
  const findDescription = () => shadow.querySelector('[part="description"]');
  check("omitting description leaves no paragraph below the title", !findDescription());
  const image = shadow.querySelector('[part="image"]');
  const passwordInput = password();
  fill(credentials);
  login.setAttribute("image-src", gif);
  await settle();
  await image.decode();
  await settle();

  const markup = "<em>Custom description</em>";
  login.setAttribute("description", markup);
  await settle();
  const description = findDescription();
  check(
    "adding a description inserts a paragraph with plain text and preserves the input",
    description?.previousElementSibling?.matches('[part="heading"]') &&
      description.textContent === markup &&
      description.childElementCount === 0 &&
      password() === passwordInput &&
      fieldsMatch(credentials),
  );

  const mutations = [];
  const observer = new MutationObserver((entries) => mutations.push(...entries));
  observer.observe(shadow, { subtree: true, attributes: true, childList: true });
  try {
    login.setAttribute("description", "Updated description");
    await settle();
    check(
      "changing description updates only the description node",
      description.textContent === "Updated description" &&
        mutations.length === 1 &&
        mutations[0].target === description,
    );

    mutations.length = 0;
    login.setAttribute("image-alt", "Updated alternative text");
    await settle();
    check(
      "changing image-alt writes only the image alt attribute",
      image.alt === "Updated alternative text" &&
        mutations.length === 1 &&
        mutations[0].target === image &&
        mutations[0].attributeName === "alt",
    );
  } finally {
    observer.disconnect();
  }

  login.removeAttribute("heading");
  login.setAttribute("locale", "en-US");
  await settle();
  check(
    "coalesced heading and locale changes use the new locale fallback and preserve the input",
    shadow.querySelector("h2").textContent === "Sign in" &&
      submit().textContent === "Sign in" &&
      toggle().getAttribute("aria-label") === "Show password" &&
      form().lang === "en" &&
      emailInput().placeholder === "Enter your email" &&
      password().placeholder === "Enter your password" &&
      password() === passwordInput &&
      fieldsMatch(credentials),
  );
  check(
    "locale updates the method button text and preserves the decorative icons",
    mail.parentElement.textContent === "Email" &&
      mobile.parentElement.textContent === "Phone" &&
      [mail, mobile].every(
        (icon) =>
          icon.isConnected &&
          icon.checkVisibility() &&
          icon.getAttribute("aria-hidden") === "true" &&
          icon.shadowRoot?.querySelector("svg path"),
      ),
  );

  login.removeAttribute("image-src");
  login.removeAttribute("image-alt");
  login.removeAttribute("locale");
  login.reset();
  await settle();
  check(
    "reset preserves attribute state and removing locale restores the default language",
    shadow.querySelector("h2").textContent === "登录" &&
      toggle().getAttribute("aria-label") === "显示密码" &&
      form().lang === "zh-CN" &&
      emailInput().placeholder === "请输入邮箱" &&
      password().placeholder === "请输入密码" &&
      description.textContent === "Updated description" &&
      image.alt === "" &&
      !emailInput().value &&
      !password().value,
  );
  login.removeAttribute("description");
  await settle();
  check("removing description removes the paragraph", !findDescription());
  login.setAttribute("description", "  ");
  await settle();
  check("a whitespace-only description leaves no paragraph", !findDescription());
  login.removeAttribute("description");
}

async function verifyImageLayout() {
  const visual = () => root().querySelector('[part="visual"]');
  const image = () => root().querySelector('[part="image"]');
  const canvas = document.createElement("canvas");
  canvas.width = canvas.height = 2;
  const png = canvas.toDataURL("image/png");
  const jpg = canvas.toDataURL("image/jpeg");

  boundary.style.inlineSize = "700px";
  const panel = form().parentElement;
  check(
    "the form and image panels are direct children of the shadow root",
    panel.parentNode === root() && visual().parentNode === root(),
  );
  check("without an image, the visual panel is hidden", visual().hidden);
  login.setAttribute("image-alt", "A glass sculpture");
  for (const source of [png, jpg, gif]) {
    login.setAttribute("image-src", source);
    await settle();
    await image().decode();
    check(
      `${source.split(";")[0]} is decoded and displayed`,
      !visual().hidden && image().getAttribute("src") === source && image().naturalWidth > 0,
    );
  }
  check("the image exposes its configured alt text", image().alt === "A glass sculpture");
  check(
    "the image is to the right on wide containers",
    visual().checkVisibility() &&
      visual().getBoundingClientRect().left >= form().getBoundingClientRect().right,
  );
  check(
    "the wide layout keeps the two-to-three panel ratio and default minimum height",
    Math.abs(panel.getBoundingClientRect().width * 1.5 - visual().getBoundingClientRect().width) <
      1 &&
      login.getBoundingClientRect().height >= 30 * parseFloat(getComputedStyle(login).fontSize),
  );
  login.toggleAttribute("reverse", true);
  await settle();
  check(
    "the reverse attribute reverses the flex row and rounds the outside of the image",
    getComputedStyle(login).flexDirection === "row-reverse" &&
      visual().getBoundingClientRect().right <= form().getBoundingClientRect().left &&
      getComputedStyle(visual()).borderStartStartRadius ===
        getComputedStyle(login).borderStartStartRadius &&
      getComputedStyle(visual()).borderStartEndRadius === "0px",
  );
  login.setAttribute("show-image", "false");
  login.style.setProperty("--l-login-background", "rgb(235, 240, 252)");
  await settle();
  const layoutBounds = login.getBoundingClientRect();
  const formBounds = form().getBoundingClientRect();
  check(
    "hiding a configured image centers the form on the full component background",
    !visual().checkVisibility() &&
      Math.abs(layoutBounds.left + layoutBounds.right - (formBounds.left + formBounds.right)) < 1 &&
      getComputedStyle(login).backgroundColor === "rgb(235, 240, 252)",
  );
  login.removeAttribute("show-image");
  login.toggleAttribute("reverse", false);
  await settle();
  check(
    "removing reverse restores the normal row and the corresponding image corners",
    getComputedStyle(login).flexDirection === "row" &&
      visual().getBoundingClientRect().left >= form().getBoundingClientRect().right &&
      getComputedStyle(visual()).borderStartEndRadius ===
        getComputedStyle(login).borderStartEndRadius &&
      getComputedStyle(visual()).borderStartStartRadius === "0px",
  );
  login.style.removeProperty("--l-login-background");
  await settle();

  const brand = document.createElement("span");
  brand.slot = "brand";
  brand.textContent = "LitosUI";
  login.append(brand);
  const brandSlot = () => root().querySelector('slot[name="brand"]');
  const defaultLanguage = () => root().querySelector('[part="language-switch"]');
  const brandIsAboveForm = () => {
    const branding = brand.getBoundingClientRect();
    const language = defaultLanguage().getBoundingClientRect();
    const heading = root().querySelector('[part="heading"]').getBoundingClientRect();
    const panel = form().parentElement.getBoundingClientRect();
    const padding = Number.parseFloat(getComputedStyle(form()).paddingBlockStart);
    return (
      brandSlot().assignedElements()[0] === brand &&
      Math.abs(Math.min(branding.top, language.top) - panel.top - padding) < 1 &&
      Math.abs(branding.left - heading.left) < 1 &&
      Math.max(branding.bottom, language.bottom) <= form().getBoundingClientRect().top
    );
  };
  await settle();
  check(
    "the logo aligns with the form and starts at the top of the wide login panel",
    brandIsAboveForm(),
  );

  fill(credentials);
  const illustration = image();
  boundary.style.inlineSize = "360px";
  await settle();
  check(
    "narrow containers keep the form visible and give the image panel no layout space",
    form().checkVisibility() && visual().getClientRects().length === 0 && fieldsMatch(credentials),
  );
  check("the logo stays at the top above the form on narrow containers", brandIsAboveForm());

  login.style.fontSize = "20px";
  check(
    "the form, input text, and dial code scale with the Login font size",
    getComputedStyle(form()).maxInlineSize === "520px" &&
      getComputedStyle(password()).fontSize === "20px" &&
      getComputedStyle(root().querySelector(".dial-code")).minBlockSize === "55px",
  );
  const breakpoint = 38 * parseFloat(getComputedStyle(login).fontSize);
  boundary.style.inlineSize = `${breakpoint - 1}px`;
  await settle();
  check("the image remains hidden just below 38em", !visual().checkVisibility());
  boundary.style.inlineSize = `${breakpoint}px`;
  await settle();
  check("the image appears at 38em of outer component width", visual().checkVisibility());

  login.style.removeProperty("font-size");
  boundary.style.inlineSize = "700px";
  await settle();
  check(
    "widening the container restores the same image beside the form and preserves the entered values",
    image() === illustration &&
      visual().checkVisibility() &&
      visual().getBoundingClientRect().left >= form().getBoundingClientRect().right &&
      fieldsMatch(credentials),
  );

  const languageSwitch = defaultLanguage();
  const english = languageSwitch.querySelector('[lang="en"]');
  const chinese = languageSwitch.querySelector('[lang="zh-CN"]');
  const localeChanges = [];
  const events = new AbortController();
  boundary.addEventListener("locale-change", (event) => localeChanges.push(event.detail.locale), {
    signal: events.signal,
  });
  check(
    "the default language switch is visible with Chinese selected",
    languageSwitch.checkVisibility() && chinese.getAttribute("aria-pressed") === "true",
  );
  english.click();
  await settle();
  check(
    "the built-in switch updates the locale, keeps the entered values, and emits locale-change",
    login.getAttribute("locale") === "en" &&
      english.getAttribute("aria-pressed") === "true" &&
      root().querySelector("h2").textContent === "Sign in" &&
      fieldsMatch(credentials) &&
      JSON.stringify(localeChanges) === '["en"]',
  );
  english.click();
  chinese.click();
  await settle();
  check(
    "switching back emits once, and selecting the current language emits nothing",
    chinese.getAttribute("aria-pressed") === "true" &&
      JSON.stringify(localeChanges) === '["en","zh-CN"]',
  );

  const language = document.createElement("button");
  language.slot = "language";
  language.textContent = "EN";
  language.addEventListener("click", () => login.setAttribute("locale", "en"));
  login.append(language);
  await settle();
  const languageSlot = root().querySelector('slot[name="language"]');
  const languageRect = language.getBoundingClientRect();
  const formRect = form().getBoundingClientRect();
  const formPadding = Number.parseFloat(getComputedStyle(form()).paddingInlineEnd);
  check(
    "custom language content replaces the default switch to the right of the logo",
    languageSlot.assignedElements()[0] === language &&
      !languageSwitch.checkVisibility() &&
      languageRect.left > brand.getBoundingClientRect().right &&
      languageRect.bottom <= formRect.top &&
      Math.abs(languageRect.right - formRect.right + formPadding) < 1,
  );

  language.click();
  await settle();
  check(
    "the slotted language control can switch the locale without clearing input",
    root().querySelector("h2").textContent === "Sign in" && fieldsMatch(credentials),
  );
  const replacement = document.createElement("select");
  replacement.slot = "language";
  language.replaceWith(replacement);
  check(
    "the app can replace the language control",
    languageSlot.assignedElements()[0] === replacement,
  );
  replacement.remove();
  check(
    "removing the custom control restores the default switch with the current locale",
    languageSwitch.checkVisibility() &&
      english.getAttribute("aria-pressed") === "true" &&
      localeChanges.length === 2,
  );
  events.abort();
  login.removeAttribute("locale");

  login.setAttribute("image-src", "data:image/png;base64,AAAA");
  await settle();
  await image()
    .decode()
    .catch(() => {});
  await settle();
  check("a failed image falls back to the form", visual().hidden);

  login.setAttribute("image-src", png);
  login.removeAttribute("image-alt");
  login.remove();
  scope.append(login);
  await image().decode();
  check(
    "a remounted login displays its configured image",
    visual().checkVisibility() && image().alt === "",
  );
  login.removeAttribute("image-src");
  await settle();
  check(
    "removing the image source hides the panel again",
    visual().hidden && !image().hasAttribute("src"),
  );
  brand.remove();
  await settle();
  check(
    "without a logo the remounted login keeps its language switch visible",
    !root().querySelector('[part="logo"]').checkVisibility() && defaultLanguage().checkVisibility(),
  );
}

async function verifyLogoSource() {
  login.setAttribute("image-src", gif);
  login.setAttribute("logo-src", gif);
  login.setAttribute("logo-alt", "Company logo");
  await settle();
  const logo = root().querySelector('[part="logo"]');
  const image = root().querySelector('[part="image"]');
  await Promise.all([logo.decode(), image.decode()]);
  check(
    "setting the logo address and alt text displays an image above the form",
    logo.checkVisibility() &&
      logo.alt === "Company logo" &&
      logo.getBoundingClientRect().bottom <= form().getBoundingClientRect().top,
  );

  const brand = document.createElement("span");
  brand.slot = "brand";
  brand.textContent = "Custom brand";
  login.append(brand);
  check(
    "custom brand content takes priority over the configured logo",
    brand.checkVisibility() && logo.getClientRects().length === 0,
  );
  brand.remove();
  check("removing custom brand content reveals the configured logo", logo.checkVisibility());

  login.setAttribute("logo-src", "data:image/png;base64,AAAA");
  await settle();
  await logo.decode().catch(() => {});
  await settle();
  check("a failed logo leaves no placeholder", logo.getClientRects().length === 0);

  login.setAttribute("logo-src", gif);
  await settle();
  await logo.decode();
  check("changing a failed logo to a valid image shows it again", logo.checkVisibility());
  login.removeAttribute("logo-src");
  login.removeAttribute("logo-alt");
  await settle();
  check(
    "clearing the logo does not change the right image",
    logo.hidden &&
      !logo.hasAttribute("src") &&
      logo.alt === "" &&
      image.getAttribute("src") === gif &&
      image.checkVisibility(),
  );
  login.removeAttribute("image-src");
}

async function verifyFieldFocus() {
  const primaryColor = "rgb(0, 123, 255)";
  boundary.style.setProperty("--l-primary-color", primaryColor);
  await settle();
  const selectedMethod = root().querySelector('.method-switch button[aria-pressed="true"]');
  const selectedGlyph = selectedMethod
    .querySelector("l-mail-outline-icon")
    .shadowRoot.querySelector("path");
  const forgotLink = root().querySelector('a[data-view="forgot-password"]');
  const white = "rgb(255, 255, 255)";
  check(
    "the selected login method uses white text and icon on the primary color by default",
    getComputedStyle(selectedMethod).backgroundColor === primaryColor &&
      getComputedStyle(selectedMethod).color === white &&
      getComputedStyle(selectedGlyph).stroke === white,
  );
  const contrastColor = "rgb(34, 34, 34)";
  boundary.style.setProperty("--l-login-method-text-color", contrastColor);
  check(
    "the selected login method, its icon and form links inherit the current theme colors",
    getComputedStyle(selectedMethod).backgroundColor === primaryColor &&
      getComputedStyle(selectedMethod).color === contrastColor &&
      getComputedStyle(selectedGlyph).stroke === contrastColor &&
      getComputedStyle(forgotLink).color === primaryColor,
  );
  boundary.style.removeProperty("--l-login-method-text-color");
  check(
    "removing the custom foreground restores the selected method's white text and icon",
    getComputedStyle(selectedMethod).color === white &&
      getComputedStyle(selectedGlyph).stroke === white,
  );
  for (const field of [emailField(), passwordField()]) {
    const input = field.shadowRoot.querySelector("input");
    for (const transition of field.getAnimations()) transition.finish();
    const resting = getComputedStyle(field);
    check(
      `${field.name} uses the theme color at rest`,
      resting.borderInlineStartColor === primaryColor,
    );
    const restingBorder = Number.parseFloat(resting.borderInlineStartWidth);
    const bounds = field.getBoundingClientRect();
    input.focus();
    const focused = getComputedStyle(field);
    const focusedBounds = field.getBoundingClientRect();
    check(
      `${field.name} shows focus on its border without an outer outline or shadow`,
      field.matches(":focus-within") &&
        Number.parseFloat(focused.borderInlineStartWidth) > restingBorder &&
        focused.borderInlineStartColor === primaryColor &&
        focused.outlineStyle === "none" &&
        focused.boxShadow === "none" &&
        bounds.width === focusedBounds.width &&
        bounds.height === focusedBounds.height,
    );
    input.blur();
  }
  boundary.style.removeProperty("--l-primary-color");
}

async function verifyAgreements() {
  const row = root().querySelector('[part="agreements"]');
  const checkbox = row.querySelector("l-checkbox");
  const control = checkbox.formItemControl;
  const terms = row.querySelector('[part="terms-link"]');
  const privacy = row.querySelector('[part="privacy-link"]');
  const separator = row.querySelector(".agreement-separator");
  const label = checkbox.querySelector(".agreement-label");
  const error = row.querySelector(".agreement-error");
  const submitted = [];
  const activations = [];
  const onAgreementClick = (event) => activations.push(event);
  document.addEventListener("agreement-click", onAgreementClick);
  const onSubmit = (event) => submitted.push(event.detail.params);
  login.addEventListener("submit", onSubmit);
  fill(credentials);
  check(
    "agreements are hidden and optional without configuration",
    row.hidden && !checkbox.hasAttribute("required"),
  );

  login.setAttribute("show-terms", "");
  await settle();
  const slot = checkbox.shadowRoot.querySelector("slot");
  check(
    "the consent text and both agreement links use the checkbox's default slot",
    slot.assignedElements().includes(label) &&
      slot.assignedElements().includes(terms) &&
      slot.assignedElements().includes(privacy),
  );
  check(
    "a single configured agreement shows its link and an unchecked, required checkbox",
    !row.hidden &&
      !terms.hidden &&
      privacy.hidden &&
      separator.hidden &&
      terms.matches("a[href]") &&
      privacy.matches("a[href]") &&
      checkbox.hasAttribute("required") &&
      !control.checked,
  );
  requestSubmit();
  await settle();
  check(
    "submitting with valid credentials requires consent and shows a localized error",
    submitted.length === 0 &&
      error.textContent === "请先勾选同意协议。" &&
      checkbox.validity.valueMissing &&
      fieldsMatch(credentials),
  );
  const page = location.href;
  const termsClick = new MouseEvent("click", { bubbles: true, cancelable: true, composed: true });
  terms.dispatchEvent(termsClick);
  check(
    "the service agreement emits a composed event without navigating, checking consent or submitting",
    termsClick.defaultPrevented &&
      activations.length === 1 &&
      activations[0].detail.type === "terms" &&
      activations[0].bubbles &&
      activations[0].composed &&
      location.href === page &&
      !control.checked &&
      submitted.length === 0,
  );
  label.click();
  check(
    "the consent label toggles the checkbox and clears the error",
    control.checked && !error.textContent,
  );

  login.setAttribute("show-privacy", "");
  requestSubmit();
  await settle();
  check(
    "adding another agreement requires consent again even if submitted before the DOM update",
    submitted.length === 0 &&
      !control.checked &&
      !terms.hidden &&
      !privacy.hidden &&
      !separator.hidden &&
      separator.textContent.trim() === "和",
  );
  privacy.click();
  check(
    "the privacy agreement emits a separate event and leaves consent unchanged",
    activations.length === 2 &&
      activations[1].detail.type === "privacy" &&
      location.href === page &&
      !control.checked &&
      submitted.length === 0,
  );
  const middleClick = new MouseEvent("auxclick", {
    button: 1,
    bubbles: true,
    cancelable: true,
    composed: true,
  });
  privacy.dispatchEvent(middleClick);
  check(
    "middle-clicking a link delegates to the application and cancels default navigation",
    middleClick.defaultPrevented &&
      activations.length === 3 &&
      activations[2].detail.type === "privacy",
  );
  checkbox.click();
  login.setAttribute("locale", "en");
  await settle();
  check(
    "the agreement text and accessible name follow locale and retain consent",
    control.checked &&
      terms.textContent === "Terms of Service" &&
      privacy.textContent === "Privacy Policy" &&
      separator.textContent.trim() === "and" &&
      control.getAttribute("aria-label") ===
        "I have read and agree to the Terms of Service and Privacy Policy",
  );
  check(
    "the checkbox does not add a field to native form data",
    [...new FormData(form()).keys()].join(",") === "email,password",
  );

  requestSubmit();
  await settle();
  check(
    "accepting the agreements permits login and does not add data to the authentication payload",
    submitted.length === 1 &&
      submitted[0].email === credentials.email &&
      submitted[0].password === credentials.password &&
      Object.keys(submitted[0]).length === 2,
  );

  login.reset();
  await settle();
  check("reset clears agreement consent and feedback", !control.checked && !error.textContent);
  login.removeAttribute("show-terms");
  await settle();
  check(
    "privacy can be displayed on its own",
    !row.hidden && terms.hidden && !privacy.hidden && separator.hidden,
  );
  login.removeAttribute("show-privacy");
  await settle();
  terms.click();
  privacy.click();
  check(
    "unconfigured agreements have no checkbox requirement and emit no activation",
    row.hidden && !checkbox.hasAttribute("required") && activations.length === 3,
  );
  login.removeAttribute("locale");
  document.removeEventListener("agreement-click", onAgreementClick);
  login.removeEventListener("submit", onSubmit);
}

async function verifyAgreementUrls() {
  const demo = document.createElement("l-login");
  demo.setAttribute("show-terms", "");
  demo.setAttribute("show-privacy", "");
  demo.setAttribute("terms-url", "/terms?returnTo=/login");
  const activations = [];
  demo.addEventListener("agreement-click", ({ detail }) => activations.push(detail.type));
  scope.append(demo);
  const terms = demo.shadowRoot.querySelector('[part="terms-link"]');
  const privacy = demo.shadowRoot.querySelector('[part="privacy-link"]');
  const clickWasIntercepted = (link, type = "click", button = 0) => {
    let intercepted;
    link.addEventListener(
      type,
      (event) => {
        intercepted = event.defaultPrevented;
        event.preventDefault();
      },
      { once: true },
    );
    link.dispatchEvent(new MouseEvent(type, { button, bubbles: true, cancelable: true }));
    return intercepted;
  };

  try {
    check(
      "a configured terms address is a native new-tab link on first render",
      terms.href === new URL("/terms?returnTo=/login", location.href).href &&
        terms.target === "_blank" &&
        terms.relList.contains("noopener") &&
        terms.relList.contains("noreferrer") &&
        clickWasIntercepted(terms) === false &&
        activations.length === 0,
    );
    check(
      "an unconfigured privacy address still emits agreement-click while terms is configured",
      clickWasIntercepted(privacy) === true && activations.join() === "privacy",
    );
    demo.setAttribute("privacy-url", "/privacy");
    check(
      "middle-click uses a newly configured privacy address in the same frame",
      clickWasIntercepted(privacy, "auxclick", 1) === false &&
        privacy.href === new URL("/privacy", location.href).href &&
        privacy.target === "_blank" &&
        activations.join() === "privacy",
    );

    demo.setAttribute("terms-url", "javascript:void(0)");
    demo.removeAttribute("privacy-url");
    await settle();
    check(
      "unsafe and removed URLs restore the existing agreement event behavior",
      terms.getAttribute("href") === "#" &&
        !terms.target &&
        !privacy.target &&
        clickWasIntercepted(terms) === true &&
        clickWasIntercepted(privacy) === true &&
        activations.join() === "privacy,terms,privacy",
    );
  } finally {
    demo.remove();
  }
}

async function verifyLoginModes(advance) {
  const shadow = root();
  const phoneField = shadow.querySelector("#login-phone");
  const phone = phoneField.shadowRoot.querySelector("input");
  const codeField = shadow.querySelector("#login-code");
  const code = codeField.shadowRoot.querySelector("input");
  const confirmationField = shadow.querySelector("#login-confirmation");
  const confirmation = confirmationField.shadowRoot.querySelector("input");
  const switcher = shadow.querySelector(".method-switch");
  const send = shadow.querySelector(".send-code");
  const fieldError = (field) =>
    field.closest("l-form-item").shadowRoot.querySelector(".l-form-item__error")?.textContent;
  check(
    "the password toggle and primary text code button use the shared input suffix",
    toggle().assignedSlot?.name === "suffix" &&
      send.assignedSlot?.name === "suffix" &&
      send.shadowRoot.querySelector(".l-btn-primary.l-btn-text") !== null,
  );
  const enter = (input, value) => {
    input.value = value;
    input.dispatchEvent(new Event("input", { bubbles: true, composed: true }));
  };
  const visibleFields = () =>
    [...shadow.querySelectorAll("l-form-item:not([hidden])")]
      .map((field) => field.getAttribute("prop"))
      .join(",");
  const start = submitEvents.length;
  const startCodes = codeEvents.length;
  const phoneNumber = "+12025550142";
  check(
    "email and password are the default login fields and the method switch is visible",
    emailInput().inputMode === "email" && !switcher.hidden && visibleFields() === "email,password",
  );
  const slotButton = document.createElement("button");
  slotButton.slot = "footer";
  slotButton.dataset.method = "phone";
  login.append(slotButton);
  slotButton.click();
  slotButton.remove();
  check(
    "a slotted button with a matching attribute does not switch the login method",
    login.loginMethod === "email",
  );
  await settle();
  const switchMutations = [];
  const observer = new MutationObserver((records) => switchMutations.push(...records));
  observer.observe(shadow, { attributes: true, subtree: true });
  login.setAttribute("show-method-switch", "false");
  await settle();
  observer.disconnect();
  check(
    "show-method-switch only updates the visibility of the method switch",
    switcher.hidden &&
      switchMutations.length === 1 &&
      switchMutations[0].target === switcher &&
      switchMutations[0].attributeName === "hidden",
  );
  login.setAttribute("login-method", "phone");
  await settle();
  check(
    "the phone method can be selected programmatically while the switch is hidden",
    login.loginMethod === "phone" &&
      switcher.hidden &&
      visibleFields() === "phone,code" &&
      phone.type === "tel" &&
      code.type === "text" &&
      code.inputMode === "numeric",
  );
  enter(phone, "not a phone");
  send.click();
  await settle();
  check(
    "sending a code requires a valid phone number and shows its field-specific message",
    codeEvents.length === startCodes &&
      phoneField.validity.customError &&
      phoneField.validationMessage === "请输入正确的手机号" &&
      fieldError(phoneField) === "请输入正确的手机号",
  );
  const createElement = document.createElement;
  const inputsCreatedDuringLocaleChange = [];
  document.createElement = function (...args) {
    const element = createElement.apply(this, args);
    if (element instanceof HTMLInputElement) inputsCreatedDuringLocaleChange.push(element);
    return element;
  };
  try {
    login.setAttribute("locale", "en");
    await settle();
  } finally {
    document.createElement = createElement;
  }
  check(
    "changing locale translates the visible phone error without rerunning native constraints",
    fieldError(phoneField) === "Enter a valid phone number." &&
      !inputsCreatedDuringLocaleChange.some((input) => input.type === "tel"),
  );
  login.removeAttribute("locale");
  await settle();
  enter(phone, phoneNumber);
  send.click();
  const phoneEvent = codeEvents.at(-1);
  check(
    "send-code crosses Shadow DOM and preserves an explicitly entered international number",
    codeEvents.length === startCodes + 1 &&
      phoneEvent.bubbles &&
      phoneEvent.composed &&
      matchesDetail(phoneEvent, { params: { phone: phoneNumber } }) &&
      !login.loading,
  );
  advance();
  login.loading = true;
  send.click();
  await settle();
  check("application loading prevents another code request", codeEvents.length === startCodes + 1);
  login.loading = false;
  login.loginMethod = "email";
  await settle();

  login.removeAttribute("show-method-switch");
  await settle();
  shadow.querySelector('[data-method="phone"]').click();
  await settle();
  check(
    "switching methods retains the phone number and removes email-only actions",
    phone.value === phoneNumber && shadow.querySelector(".view-actions").hidden,
  );
  for (const invalidCode of ["01234", "0012345", "12x456"]) {
    enter(code, invalidCode);
    requestSubmit();
    check(
      `phone login rejects a code that is not six digits: ${invalidCode}`,
      codeField.validity.customError &&
        codeField.validationMessage === "请输入正确的验证码" &&
        submitEvents.length === start,
    );
  }
  await settle();
  check(
    "an invalid verification code shows a field-specific message",
    fieldError(codeField) === "请输入正确的验证码",
  );
  enter(code, "001234");
  requestSubmit();
  await settle();
  check(
    "phone login preserves an explicitly entered international number and leading zeros in the code",
    submitEvents.length === start + 1 &&
      matchesDetail(submitEvents.at(-1), {
        action: "phone-login",
        params: { phone: phoneNumber, code: "001234" },
      }) &&
      code.value === "001234",
  );

  shadow.querySelector('[data-method="email"]').click();
  await settle();
  const forgotLink = shadow.querySelector('a[data-view="forgot-password"][href]');
  const registerLink = shadow.querySelector('a[data-view="register"][href]');
  const actionGap =
    forgotLink.getBoundingClientRect().top - submit().getBoundingClientRect().bottom;
  check(
    "the email actions sit immediately below the submit button",
    actionGap >= 0 && actionGap <= 16,
  );
  const page = location.href;
  login.setAttribute("allow-register", "false");
  registerLink.click();
  await settle();
  check(
    "hiding the registration link leaves password recovery available",
    !registerLink.checkVisibility() && forgotLink.checkVisibility() && login.view === "login",
  );
  login.removeAttribute("allow-register");
  login.setAttribute("allow-forgot-password", "false");
  forgotLink.click();
  await settle();
  check(
    "hiding the password recovery link leaves registration available",
    !forgotLink.checkVisibility() && registerLink.checkVisibility() && login.view === "login",
  );
  login.setAttribute("allow-register", "false");
  await settle();
  registerLink.focus();
  forgotLink.focus();
  check(
    "hiding both links removes the empty action row and its focus targets",
    shadow.querySelector(".view-actions").hidden &&
      shadow.activeElement !== registerLink &&
      shadow.activeElement !== forgotLink,
  );
  login.view = "register";
  await settle();
  const backLink = shadow.querySelector('a[data-view="login"][href]');
  check("an explicitly selected form still shows the return link", backLink.checkVisibility());
  backLink.click();
  login.removeAttribute("allow-register");
  login.removeAttribute("allow-forgot-password");
  await settle();
  check(
    "removing the link attributes restores both default actions",
    login.view === "login" && registerLink.checkVisibility() && forgotLink.checkVisibility(),
  );
  login.disabled = true;
  await settle();
  registerLink.click();
  check(
    "disabled view links are skipped by Tab and do not change the view or location",
    registerLink.getAttribute("aria-disabled") === "true" &&
      registerLink.tabIndex === -1 &&
      login.view === "login" &&
      location.href === page,
  );
  login.disabled = false;
  await settle();
  forgotLink.click();
  await settle();
  check(
    "the forgot-password link opens its form without navigating and focuses the heading",
    login.view === "forgot-password" &&
      location.href === page &&
      shadow.activeElement === shadow.querySelector('[part="heading"]') &&
      switcher.hidden &&
      visibleFields() === "email,code,password,confirmation" &&
      password().placeholder === "请输入新密码" &&
      confirmation.placeholder === "请再次输入新密码" &&
      submit().textContent === "重置密码",
  );
  enter(emailInput(), "invalid-email");
  send.click();
  check(
    "requesting an email code requires a valid address and shows the email validation message",
    codeEvents.length === startCodes + 1 &&
      emailField().validity.customError &&
      emailField().validationMessage === "请输入正确的邮箱地址",
  );
  enter(emailInput(), ` ${credentials.email} `);
  send.click();
  await settle();
  check(
    "password reset can request an email code without filling passwords",
    codeEvents.length === startCodes + 2 &&
      matchesDetail(codeEvents.at(-1), {
        params: { email: credentials.email, purpose: "forgot-password" },
      }),
  );
  enter(code, "001234");
  enter(password(), credentials.password);
  enter(confirmation, retryCredentials.password);
  requestSubmit();
  await settle();
  check(
    "unmatched new passwords display a confirmation error and cannot submit",
    confirmationField.validationMessage === "两次输入的密码不一致。" &&
      submitEvents.length === start + 1,
  );
  enter(confirmation, credentials.password);
  requestSubmit();
  await settle();
  check(
    "reset emits the email, code with leading zeros and new password while preserving values",
    submitEvents.length === start + 2 &&
      matchesDetail(submitEvents.at(-1), {
        action: "reset-password",
        params: { email: credentials.email, code: "001234", password: credentials.password },
      }) &&
      confirmation.value === credentials.password &&
      password().value === credentials.password &&
      code.value === "001234",
  );

  check(
    "the return link has the same color and underline as the forgot-password link",
    getComputedStyle(backLink).color === getComputedStyle(forgotLink).color &&
      getComputedStyle(backLink).textDecorationLine ===
        getComputedStyle(forgotLink).textDecorationLine,
  );
  backLink.click();
  await settle();
  check(
    "the return link opens the login form without changing the URL",
    login.view === "login" && location.href === page,
  );
  const registerClick = new MouseEvent("auxclick", { button: 1, bubbles: true, cancelable: true });
  const registerLabel = document.createElement("span");
  registerLabel.textContent = registerLink.textContent;
  registerLink.replaceChildren(registerLabel);
  registerLabel.dispatchEvent(registerClick);
  await settle();
  check(
    "middle-clicking a child of the register link cancels navigation and opens its form",
    registerClick.defaultPrevented &&
      location.href === page &&
      login.view === "register" &&
      switcher.hidden &&
      visibleFields() === "email,code,password,confirmation" &&
      password().placeholder === "请输入密码" &&
      confirmation.placeholder === "请再次输入密码" &&
      submit().textContent === "注册",
  );
  advance();
  send.click();
  await settle();
  check(
    "registration and reset use distinct email code purposes",
    codeEvents.length === startCodes + 3 &&
      matchesDetail(codeEvents.at(-1), {
        params: { email: credentials.email, purpose: "register" },
      }),
  );
  enter(password(), credentials.password);
  enter(confirmation, credentials.password);
  requestSubmit();
  check("registration still requires a code", submitEvents.length === start + 2);
  enter(code, "012345");
  requestSubmit();
  await settle();
  check(
    "registration emits exactly the email, code, and password and preserves the input values",
    submitEvents.length === start + 3 &&
      matchesDetail(submitEvents.at(-1), {
        action: "register",
        params: { email: credentials.email, code: "012345", password: credentials.password },
      }) &&
      password().value === credentials.password &&
      confirmation.value === credentials.password &&
      code.value === "012345",
  );
}

async function verifyDialCodes(advance) {
  login.view = "login";
  login.loginMethod = "phone";
  login.reset();
  await settle();

  const shadow = root();
  const dialCode = shadow.querySelector('select[part="dial-code"]');
  const phone = shadow.querySelector("#login-phone").shadowRoot.querySelector("input");
  const code = shadow.querySelector("#login-code").shadowRoot.querySelector("input");
  const send = shadow.querySelector(".send-code");
  const enter = (input, value) => {
    input.value = value;
    input.dispatchEvent(new Event("input", { bubbles: true, composed: true }));
  };
  const select = (value) => {
    dialCode.value = value;
    dialCode.dispatchEvent(new Event("change", { bubbles: true }));
  };
  const expected = [
    ["+86", "13800138000"],
    ["+852", "91234567"],
    ["+60", "0123456789", "123456789"],
    ["+65", "81234567"],
    ["+1", "2025550142"],
  ];
  check(
    "a labeled native select offers all five calling codes and defaults to mainland China",
    dialCode.value === "+86" &&
      dialCode.selectedOptions[0].textContent === "+86 中国大陆" &&
      dialCode.getAttribute("aria-label") === "国家或地区电话区号" &&
      [...dialCode.options].map((option) => option.value).join() ===
        expected.map(([prefix]) => prefix).join() &&
      dialCode.assignedSlot?.name === "prefix",
  );
  const previousWidth = boundary.style.inlineSize;
  const previousFontSize = login.style.fontSize;
  boundary.style.inlineSize = "320px";
  login.style.fontSize = "20px";
  const prefixArea = dialCode.assignedSlot.parentElement;
  const displayedWidth = dialCode.getBoundingClientRect().width;
  const numberWidth = phone.getBoundingClientRect().width;
  prefixArea.style.setProperty("max-inline-size", "none", "important");
  dialCode.style.setProperty("max-inline-size", "none", "important");
  const naturalWidth = dialCode.getBoundingClientRect().width;
  prefixArea.style.removeProperty("max-inline-size");
  dialCode.style.removeProperty("max-inline-size");
  boundary.style.inlineSize = previousWidth;
  login.style.fontSize = previousFontSize;
  check(
    "the full Chinese dial code and its arrow fit at a larger font size on narrow layouts",
    displayedWidth >= naturalWidth && numberWidth >= 60,
  );
  for (const [prefix, localNumber, nationalNumber = localNumber] of expected) {
    const codes = codeEvents.length;
    const submissions = submitEvents.length;
    select(prefix);
    enter(phone, localNumber);
    send.click();
    enter(code, "001234");
    requestSubmit();
    check(
      `${prefix} passes the calling code separately for code requests and login`,
      codeEvents.length === codes + 1 &&
        matchesDetail(codeEvents.at(-1), { params: { phone: nationalNumber, dialCode: prefix } }) &&
        submitEvents.length === submissions + 1 &&
        matchesDetail(submitEvents.at(-1), {
          action: "phone-login",
          params: { phone: nationalNumber, dialCode: prefix, code: "001234" },
        }),
    );
    advance();
  }
  const codes = codeEvents.length;
  const submissions = submitEvents.length;
  select("+852");
  check(
    "changing the prefix preserves the local number and clears its old code",
    phone.value === "2025550142" && code.value === "",
  );
  enter(phone, "1234567890123");
  send.click();
  enter(code, "123456");
  requestSubmit();
  check(
    "a local number that exceeds the international length limit cannot request a code or sign in",
    codeEvents.length === codes && submitEvents.length === submissions,
  );

  login.setAttribute("locale", "en");
  boundary.style.inlineSize = "300px";
  await settle();
  check(
    "localization preserves the selector value and a narrow layout leaves space for the number",
    dialCode.value === "+852" &&
      dialCode.selectedOptions[0].textContent === "+852 HK" &&
      dialCode.getAttribute("aria-label") === "Country or region calling code" &&
      dialCode.getBoundingClientRect().right <= phone.getBoundingClientRect().left &&
      phone.getBoundingClientRect().width >= 100,
  );
  dialCode.focus();
  check(
    "the native selector receives focus without an outline or a thicker phone field border",
    shadow.activeElement === dialCode &&
      getComputedStyle(dialCode).outlineStyle === "none" &&
      getComputedStyle(phone.getRootNode().host).borderInlineStartWidth === "1px",
  );
  login.loading = true;
  await settle();
  check("loading disables the calling code selector", dialCode.disabled);
  login.loading = false;
  login.disabled = true;
  await settle();
  check("disabling Login disables its calling code selector", dialCode.disabled);
  login.disabled = false;
  login.removeAttribute("locale");
  boundary.style.removeProperty("inline-size");
  login.reset();
  await settle();
  check(
    "reset restores the default calling code and empties the phone and verification code",
    !dialCode.disabled && dialCode.value === "+86" && phone.value === "" && code.value === "",
  );

  const originalCodes = codeEvents.length;
  const originalSubmissions = submitEvents.length;
  const customLabel = "<strong>英国</strong>";
  login.dialCodeOptions = [
    { dialCode: "44", label: customLabel },
    { dialCode: "+44", label: "Duplicate" },
    { dialCode: "+0", label: "Invalid" },
    { dialCode: "+81", label: "日本" },
  ];
  check(
    "custom options normalize the prefix, render plain text, and fall back to their first item",
    login.defaultDialCode === "+44" &&
      dialCode.value === "+44" &&
      dialCode.options.length === 2 &&
      dialCode.options[0].textContent === `+44 ${customLabel}` &&
      !dialCode.querySelector("strong") &&
      login.dialCodeOptions[0].dialCode === "+44" &&
      !login.hasAttribute("dial-code-options"),
  );
  const options = login.dialCodeOptions;
  options[0].label = "Changed outside Login";
  login.setAttribute("locale", "en");
  await settle();
  check(
    "the option list getter returns a copy and locale changes preserve custom labels",
    dialCode.options[0].textContent === `+44 ${customLabel}`,
  );
  login.defaultDialCode = "+81";
  check("changing the default selects it immediately", dialCode.value === "+81");
  select("+44");
  login.dialCodeOptions = [
    { dialCode: "+81", label: "Japan" },
    { dialCode: "+44", label: "UK" },
  ];
  check(
    "assigning a new options array preserves the current selection when available",
    dialCode.value === "+44" && dialCode.selectedOptions[0].textContent === "+44 UK",
  );
  enter(phone, "9012345678");
  enter(code, "123456");
  login.allowDialCodeSelect = false;
  check(
    "locking the selector switches to the configured default, clears the old code, and emits nothing",
    dialCode.disabled &&
      dialCode.value === "+81" &&
      code.value === "" &&
      codeEvents.length === originalCodes &&
      submitEvents.length === originalSubmissions,
  );
  send.click();
  enter(code, "123456");
  requestSubmit();
  check(
    "both requests use the locked calling code for a local number",
    codeEvents.length === originalCodes + 1 &&
      matchesDetail(codeEvents.at(-1), { params: { phone: "9012345678", dialCode: "+81" } }) &&
      submitEvents.length === originalSubmissions + 1 &&
      matchesDetail(submitEvents.at(-1), {
        action: "phone-login",
        params: { phone: "9012345678", dialCode: "+81", code: "123456" },
      }),
  );
  login.setAttribute("allow-dial-code-select", "true");
  select("+44");
  login.reset();
  check(
    "reset restores the configured default instead of the built-in default",
    !dialCode.disabled && dialCode.value === "+81",
  );
  login.dialCodeOptions = null;
  check(
    "clearing the options property restores the built-in list and resolves the default",
    dialCode.options.length === 5 && login.defaultDialCode === "+86" && dialCode.value === "+86",
  );
  login.defaultDialCode = null;
  login.removeAttribute("allow-dial-code-select");
  login.removeAttribute("locale");
}

async function verifySendCodeCountdown(advance) {
  const demo = document.createElement("l-login");
  demo.loginMethod = "phone";
  scope.append(demo);
  const shadow = () => demo.shadowRoot;
  const button = () => shadow().querySelector(".send-code");
  const buttonColor = () => {
    const native = button().shadowRoot.querySelector("button");
    for (const transition of native.getAnimations()) transition.finish();
    return getComputedStyle(native).color;
  };
  const readyColor = buttonColor();
  const count = codeEvents.length;
  const submitted = [];
  demo.addEventListener("submit", ({ detail }) => submitted.push(detail));
  try {
    button().click();
    check(
      "invalid contact details leave the send button available without a countdown",
      codeEvents.length === count && button().textContent === "获取验证码" && !button().disabled,
    );

    shadow().querySelector("#login-phone").value = "13800138000";
    button().click();
    button().dispatchEvent(new MouseEvent("click", { bubbles: true, composed: true }));
    check(
      "a valid send starts at 60 seconds and guards against duplicate click events",
      codeEvents.length === count + 1 && button().disabled && button().textContent === "60s",
    );
    check(
      "the countdown uses the readable default login text color",
      buttonColor() === "rgb(34, 34, 34)",
    );
    demo.style.setProperty("--l-fill-secondary-color", "#262626");
    demo.style.setProperty("--l-text-color", "rgba(255, 255, 255, 0.88)");
    check(
      "the countdown follows the dark theme text color",
      buttonColor() === getComputedStyle(demo).color,
    );
    shadow().querySelector("#login-code").value = "123456";
    shadow().querySelector("form").requestSubmit();
    check(
      "a received code can be submitted during the countdown",
      submitted.at(-1)?.action === "phone-login",
    );

    advance(1000);
    check("the timer updates the visible seconds", button().textContent === "59s");
    demo.setAttribute("locale", "en");
    demo.view = "register";
    demo.reset();
    await settle();
    check(
      "language changes, switching forms, and reset preserve the remaining time",
      button().disabled &&
        button().textContent === "59s" &&
        button().getAttribute("aria-label") === "Get another code in 59s",
    );

    demo.remove();
    advance(29_000);
    scope.append(demo);
    check(
      "remounting restores time from the same deadline",
      button().disabled && button().textContent === "30s",
    );
    advance(29_999);
    check(
      "the button stays disabled until the full minute passes",
      button().disabled && button().textContent === "1s",
    );
    demo.loading = true;
    await settle();
    advance(1);
    check(
      "the countdown clears at the deadline while application loading still disables sending",
      button().disabled && button().textContent === "Get code",
    );
    demo.loading = false;
    await settle();
    check(
      "the expired send button restores its enabled state and action color when loading ends",
      !button().disabled && buttonColor() === readyColor,
    );

    shadow().querySelector("#login-email").value = credentials.email;
    button().click();
    check(
      "sending an email code also starts the full countdown",
      codeEvents.length === count + 2 &&
        matchesDetail(codeEvents.at(-1), {
          params: { email: credentials.email, purpose: "register" },
        }) &&
        button().disabled &&
        button().textContent === "60s",
    );
  } finally {
    demo.remove();
  }
}

async function verifyPasswordLength() {
  const demo = document.createElement("l-login");
  scope.append(demo);
  const shadow = demo.shadowRoot;
  const form = shadow.querySelector("form");
  const validation = shadow.querySelector("l-form");
  const email = shadow.querySelector("#login-email");
  const password = shadow.querySelector("#login-password");
  const confirmation = shadow.querySelector("#login-confirmation");
  const code = shadow.querySelector("#login-code");
  const submissions = [];
  demo.addEventListener("submit", ({ detail }) => submissions.push(detail));
  const native = password.shadowRoot.querySelector("input");
  const confirmationInput = confirmation.shadowRoot.querySelector("input");
  const confirmationItem = confirmation.closest("l-form-item");
  const enterConfirmation = (value) => {
    confirmationInput.value = value;
    confirmationInput.dispatchEvent(new Event("input", { bubbles: true, composed: true }));
  };
  try {
    const rules = validation.validator.rules;
    const passwordRule = rules.password;
    check(
      "all credential fields are registered in the Form rule table",
      ["email", "phone", "code", "password"].every(
        (name) => rules[name][0].rule instanceof RegExp,
      ) &&
        rules.confirmation.length === 1 &&
        rules.confirmation[0].sameKey === "password" &&
        !shadow.querySelector("l-input[pattern], l-input[required], l-input[invalid-message]"),
    );
    check(
      "password is announced as required and confirmation has only an equality rule",
      native.getAttribute("aria-required") === "true" &&
        confirmationInput.getAttribute("aria-required") === "false" &&
        confirmationInput.minLength === -1 &&
        confirmationInput.maxLength === -1 &&
        confirmationItem.getAttribute("verify") === "same:password",
    );
    shadow.querySelector(".reveal").click();
    check(
      "revealing the password preserves the Form rule",
      native.type === "text" && validation.validator.rules.password === passwordRule,
    );

    for (const [view, action] of [
      ["login", "login"],
      ["register", "register"],
      ["forgot-password", "reset-password"],
    ]) {
      demo.view = view;
      await settle();
      email.value = credentials.email;
      code.value = "123456";
      for (const [length, accepted] of [
        [7, false],
        [8, true],
        [30, true],
        [31, false],
      ]) {
        const value = "a".repeat(length);
        password.value = value;
        confirmation.value = value;
        const previousCount = submissions.length;
        form.requestSubmit();
        check(
          `${view} ${accepted ? "accepts" : "rejects"} a ${length}-character password`,
          accepted
            ? submissions.length === previousCount + 1 &&
                submissions.at(-1)?.action === action &&
                submissions.at(-1)?.params.password === value
            : submissions.length === previousCount &&
                password.validationMessage === "请输入 8～30 个字符的密码" &&
                password.validity.customError,
        );
      }
      if (view !== "login") {
        password.value = "validpwd";
        const previousCount = submissions.length;
        for (const value of ["", "short", "a".repeat(31)]) {
          enterConfirmation(value);
          check(
            `${view} confirmation accepts typing ${value.length} characters`,
            confirmationInput.value === value &&
              !confirmation.validity.tooShort &&
              !confirmation.validity.tooLong,
          );
          form.requestSubmit();
          check(
            `${view} reports a mismatch for ${value.length} confirmation characters`,
            submissions.length === previousCount &&
              confirmation.validity.customError &&
              confirmation.validationMessage === "两次输入的密码不一致。",
          );
        }
        enterConfirmation(password.value);
        form.requestSubmit();
        check(
          `${view} accepts the corrected confirmation password`,
          submissions.length === previousCount + 1 && confirmation.validity.valid,
        );
      }
    }

    enterConfirmation("");
    form.requestSubmit();
    demo.setAttribute("locale", "en");
    await settle();
    check(
      "the existing confirmation error is translated by the Form rule",
      confirmation.validationMessage === "The passwords do not match." &&
        confirmationItem.shadowRoot.querySelector(".l-form-item__error")?.textContent ===
          "The passwords do not match.",
    );
    password.value = "short";
    form.requestSubmit();
    check(
      "the password length message follows the selected language",
      password.validationMessage === "Enter a password with 8–30 characters.",
    );
  } finally {
    demo.remove();
  }
}

async function verifyExternalLoading() {
  login.view = "login";
  login.loginMethod = "email";
  const count = submitEvents.length;
  await settle();
  fill(credentials);
  login.setAttribute("loading-text", "正在验证…");
  login.setAttribute("loading", "");
  requestSubmit();
  await settle();
  check(
    "external loading blocks programmatic submission and shows the custom text",
    submitEvents.length === count &&
      login.loading &&
      form().getAttribute("aria-busy") === "true" &&
      !!spinner()?.shadowRoot?.querySelector("svg") &&
      submit().shadowRoot.querySelector("button").textContent === "正在验证…",
  );
  login.removeAttribute("loading-text");
  login.view = "register";
  login.setAttribute("locale", "en");
  await settle();
  check(
    "removing the custom text uses the current localized action, including after changing forms",
    submit().shadowRoot.querySelector("button").textContent === "Sign up" && Boolean(spinner()),
  );
  login.setAttribute("loading", "false");
  await settle();
  check("loading false clears the loading icon", !login.loading && !spinner());
  login.loading = true;
  await settle();
  check("setting the loading property activates an attribute previously set to false", !!spinner());
  login.loading = false;
  login.removeAttribute("locale");
}

async function verifyDemoRequestOnFormSwitch() {
  login.view = "login";
  login.loginMethod = "email";
  await settle();
  login.reset();

  const events = new AbortController();
  const statuses = [];
  bindLoginDemoAuth(login, (status) => statuses.push(status), events.signal);
  try {
    fill({ email: "demo@example.com", password: "demo1234" });
    requestSubmit();
    check("the demo starts an asynchronous email login", login.loading);

    root().querySelector('[data-view="register"]').click();
    await settle();
    check(
      "switching to registration cancels the demo login",
      login.view === "register" && !login.loading,
    );

    fill(retryCredentials);
    root().querySelector(".send-code").click();
    await new Promise((resolve) => setTimeout(resolve, 550));
    check(
      "the registration demo shows its own result and keeps the new form values",
      statuses.filter(Boolean).join() === "codeSent" &&
        fieldsMatch(retryCredentials) &&
        !login.loading &&
        !alertText(),
    );
    root().querySelector('[data-view="login"]').click();
    await settle();
    check("switching forms clears a completed demo status", statuses.at(-1) === null);

    fill({ email: "demo@example.com", password: "incorrect-password" });
    requestSubmit();
    await new Promise((resolve) => setTimeout(resolve, 550));
    check("a failed demo request shows an error in its form", !!alertText());
    root().querySelector('[data-method="phone"]').click();
    await settle();
    check("switching login methods clears the completed error", !alertText());
  } finally {
    events.abort();
  }
}

async function verifyHistorySync() {
  const originalUrl = location.href;
  const originalState = history.state;
  const signInUrl = new URL(location.href);
  signInUrl.searchParams.set("next", "/account");
  signInUrl.hash = "sign-in";
  history.replaceState({ fixture: true }, "", signInUrl);

  const demo = document.createElement("l-login");
  scope.append(demo);
  const link = (view) => demo.shadowRoot.querySelector(`[data-view="${view}"]`);
  const traverse = async (action) => {
    const popped = new Promise((resolve) =>
      window.addEventListener("popstate", resolve, { once: true }),
    );
    action();
    await popped;
    await settle();
  };
  try {
    link("register").click();
    check(
      "history sync is off by default",
      !demo.syncHistory && demo.view === "register" && location.href === signInUrl.href,
    );
    demo.syncHistory = true;
    await settle();
    check(
      "enabling sync reads the current URL",
      demo.hasAttribute("sync-history") && demo.view === "login",
    );

    link("register").click();
    const registerUrl = new URL(signInUrl);
    registerUrl.searchParams.set("view", "register");
    const entryCount = history.length;
    check(
      "registration adds a history entry and preserves other URL parts and state",
      demo.view === "register" && location.href === registerUrl.href && history.state.fixture,
    );
    await traverse(() => history.back());
    check("browser Back opens sign-in", demo.view === "login" && location.href === signInUrl.href);
    await traverse(() => history.forward());
    check(
      "browser Forward restores registration without adding entries",
      demo.view === "register" &&
        location.href === registerUrl.href &&
        history.length === entryCount,
    );
    await traverse(() => {
      link("login").click();
      link("login").click();
    });
    check(
      "return to login consumes one Back action",
      demo.view === "login" && history.length === entryCount,
    );

    demo.view = "forgot-password";
    const recoveryUrl = new URL(signInUrl);
    recoveryUrl.searchParams.set("view", "forgot-password");
    check("programmatic view changes also update the URL", location.href === recoveryUrl.href);
    demo.removeAttribute("sync-history");
    history.replaceState({ fixture: true }, "", registerUrl);
    window.dispatchEvent(new PopStateEvent("popstate"));
    check("removing sync-history stops history updates", demo.view === "forgot-password");

    demo.syncHistory = true;
    demo.remove();
    history.replaceState({ fixture: true }, "", recoveryUrl);
    window.dispatchEvent(new PopStateEvent("popstate"));
    check("a detached Login no longer listens to history", demo.view === "register");
    scope.append(demo);
    check(
      "mounting reads a deep link before rendering",
      demo.view === "forgot-password" &&
        demo.shadowRoot.querySelector('[part="heading"]').textContent === "找回密码",
    );
    link("login").click();
    check(
      "return from a direct link replaces the current entry and preserves its state",
      demo.view === "login" && location.href === signInUrl.href && history.state.fixture,
    );
  } finally {
    demo.remove();
    history.replaceState(originalState, "", originalUrl);
  }
}

window.loginFixture = {
  checks,
  credentials,
  setup,
  focusEmail: () => emailInput().focus(),
  focusPassword: () => password().focus(),
  focusToggle: () => toggle().focus(),
  verifyMissingPassword,
  verifyKeyboardToggle,
  verifyKeyboardSubmit,
  verifyErrorsAndReset,
  verifyErrorDuration,
  verifyDisabled,
  verifyReconnect,
  verifyFrameUpdates,
  verifyAttributeUpdates,
  verifyImageLayout,
  verifyLogoSource,
  verifyFieldFocus,
  verifyAgreements,
  verifyAgreementUrls,
  verifyLoginModes: () => withCodeClock(verifyLoginModes),
  verifyDialCodes: () => withCodeClock(verifyDialCodes),
  verifySendCodeCountdown: () => withCodeClock(verifySendCodeCountdown),
  verifyPasswordLength,
  verifyExternalLoading,
  verifyDemoRequestOnFormSwitch,
  verifyHistorySync,
};