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
const credentials = { username: "fixture-user@example.test", password: "fixture-password!" };
const retryCredentials = { username: "retry-user@example.test", password: "retry-password!" };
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
const usernameField = () => root().querySelector('l-input[name="username"]');
const passwordField = () => root().querySelector('l-input[name="password"]');
const username = () => usernameField().shadowRoot.querySelector("input");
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
      shadow.querySelector('label[for="login-password"]').textContent === "Password",
  );
  check(
    "an initial description renders below the heading",
    initialHeading.nextElementSibling?.matches('p[part="description"]') &&
      initialHeading.nextElementSibling.textContent === "Initial description",
  );
  check(
    "the native inputs have English placeholders on first render",
    shadow.querySelector("#login-username").shadowRoot.querySelector("input").placeholder ===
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
    "username and password are native inputs",
    username() instanceof HTMLInputElement && password() instanceof HTMLInputElement,
  );
  check(
    "credential fields use a single border on the shared input component",
    [
      [usernameField(), username()],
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
      usernameField().form === form() &&
      passwordField().form === form() &&
      root().querySelectorAll("l-form-item:not([hidden])").length === 2,
  );
  check(
    "the native form and both inputs opt out of autocomplete",
    form().autocomplete === "off" &&
      username().autocomplete === "off" &&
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
    username().placeholder === "请输入邮箱" && password().placeholder === "请输入密码",
  );
  check(
    "credential inputs keep their editing hints and accessible labels",
    username().enterKeyHint === "next" &&
      password().enterKeyHint === "go" &&
      !username().spellcheck &&
      !password().spellcheck &&
      !!username().getAttribute("aria-label") &&
      !!password().getAttribute("aria-label"),
  );

  for (const title of ["Sign in to this fixture", "Updated login heading"]) {
    login.setAttribute("heading", title);
    await settle();
    check(`heading updates to '${title}'`, root().textContent.includes(title));
  }

  await settle();
  fill({ username: "", password: credentials.password });
  requestSubmit();
  await settle();
  check("missing username does not emit a submit event", submitEvents.length === 0);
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
  for (const field of [usernameField(), passwordField()]) {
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
    "Enter emits one composed submit event with only the action and params",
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
    masked() && fieldsMatch({ username: "", password: "" }),
  );
}

async function verifyMissingPassword() {
  await settle();
  check("missing password does not emit a submit event", submitEvents.length === 0);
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
    login.loading && alertText() === errorText && fieldsMatch({ username: "", password: "" }),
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
  fill(retryCredentials);
  requestSubmit();
  await settle();
  check(
    "the reconnected form emits exactly one event with new credentials",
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
      username().placeholder === "Enter your email" &&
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
      username().placeholder === "请输入邮箱" &&
      password().placeholder === "请输入密码" &&
      description.textContent === "Updated description" &&
      image.alt === "" &&
      !username().value &&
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
      login.getBoundingClientRect().height >=
        30 * parseFloat(getComputedStyle(document.documentElement).fontSize),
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
  const brandIsAboveForm = () => {
    const branding = brand.getBoundingClientRect();
    const heading = root().querySelector('[part="heading"]').getBoundingClientRect();
    const panel = form().parentElement.getBoundingClientRect();
    const padding = Number.parseFloat(getComputedStyle(form()).paddingBlockStart);
    return (
      brandSlot().assignedElements()[0] === brand &&
      Math.abs(branding.top - panel.top - padding) < 1 &&
      Math.abs(branding.left - heading.left) < 1 &&
      branding.bottom <= form().getBoundingClientRect().top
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

  const breakpoint = 38 * parseFloat(getComputedStyle(document.documentElement).fontSize);
  boundary.style.inlineSize = `${breakpoint - 1}px`;
  await settle();
  check("the image remains hidden just below 38rem", !visual().checkVisibility());
  boundary.style.inlineSize = `${breakpoint}px`;
  await settle();
  check("the image appears at 38rem of outer component width", visual().checkVisibility());

  boundary.style.inlineSize = "700px";
  await settle();
  check(
    "widening the container restores the same image beside the form and preserves the entered values",
    image() === illustration &&
      visual().checkVisibility() &&
      visual().getBoundingClientRect().left >= form().getBoundingClientRect().right &&
      fieldsMatch(credentials),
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
    "the language slot is placed to the right of the logo and above the form",
    languageSlot.assignedElements()[0] === language &&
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
  check("an empty brand slot uses no vertical space", brandSlot().parentElement.offsetHeight === 0);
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
  const primaryColor = "rgb(18, 128, 82)";
  const contrastColor = "rgb(255, 246, 207)";
  boundary.style.setProperty("--l-primary-color", primaryColor);
  boundary.style.setProperty("--l-login-method-text-color", contrastColor);
  await settle();
  const selectedMethod = root().querySelector('.method-switch button[aria-pressed="true"]');
  const selectedGlyph = selectedMethod
    .querySelector("l-mail-outline-icon")
    .shadowRoot.querySelector("path");
  const forgotLink = root().querySelector('a[data-view="forgot-password"]');
  check(
    "the selected login method, its icon and form links inherit the current theme colors",
    getComputedStyle(selectedMethod).backgroundColor === primaryColor &&
      getComputedStyle(selectedMethod).color === contrastColor &&
      getComputedStyle(selectedGlyph).stroke === contrastColor &&
      getComputedStyle(forgotLink).color === primaryColor,
  );
  for (const field of [usernameField(), passwordField()]) {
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
  boundary.style.removeProperty("--l-login-method-text-color");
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
    [...new FormData(form()).keys()].join(",") === "username,password",
  );

  requestSubmit();
  await settle();
  check(
    "accepting the agreements permits login and does not add data to the authentication payload",
    submitted.length === 1 &&
      submitted[0].username === credentials.username &&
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

async function verifyLoginModes() {
  const shadow = root();
  const phone = shadow.querySelector("#login-phone").shadowRoot.querySelector("input");
  const code = shadow.querySelector("#login-code").shadowRoot.querySelector("input");
  const confirmationField = shadow.querySelector("#login-confirmation");
  const confirmation = confirmationField.shadowRoot.querySelector("input");
  const switcher = shadow.querySelector(".method-switch");
  const send = shadow.querySelector(".send-code");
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
    username().type === "email" && !switcher.hidden && visibleFields() === "username,password",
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
  check("sending a code requires a valid phone number", codeEvents.length === startCodes);
  enter(phone, phoneNumber);
  send.click();
  const phoneEvent = codeEvents.at(-1);
  check(
    "send-code crosses Shadow DOM and contains only the phone params",
    codeEvents.length === startCodes + 1 &&
      phoneEvent.bubbles &&
      phoneEvent.composed &&
      matchesDetail(phoneEvent, { params: { phone: phoneNumber } }) &&
      !login.loading,
  );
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
  enter(code, "001234");
  requestSubmit();
  await settle();
  check(
    "phone login emits the phone and code with leading zeros and preserves the code",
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
      visibleFields() === "username,code,password,confirmation" &&
      password().placeholder === "请输入新密码" &&
      confirmation.placeholder === "请再次输入新密码" &&
      submit().textContent === "重置密码",
  );
  enter(username(), "invalid-email");
  send.click();
  check("requesting an email code requires a valid email", codeEvents.length === startCodes + 1);
  enter(username(), credentials.username);
  send.click();
  await settle();
  check(
    "password reset can request an email code without filling passwords",
    codeEvents.length === startCodes + 2 &&
      matchesDetail(codeEvents.at(-1), {
        params: { email: credentials.username, purpose: "forgot-password" },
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
        params: { email: credentials.username, code: "001234", password: credentials.password },
      }) &&
      confirmation.value === credentials.password &&
      password().value === credentials.password &&
      code.value === "001234",
  );

  const backLink = shadow.querySelector('a[data-view="login"][href]');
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
      visibleFields() === "username,code,password,confirmation" &&
      password().placeholder === "请输入密码" &&
      confirmation.placeholder === "请再次输入密码" &&
      submit().textContent === "注册",
  );
  send.click();
  await settle();
  check(
    "registration and reset use distinct email code purposes",
    codeEvents.length === startCodes + 3 &&
      matchesDetail(codeEvents.at(-1), {
        params: { email: credentials.username, purpose: "register" },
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
        params: { email: credentials.username, code: "012345", password: credentials.password },
      }) &&
      password().value === credentials.password &&
      confirmation.value === credentials.password &&
      code.value === "012345",
  );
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
    fill({ username: "demo@example.com", password: "demo123" });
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

    fill({ username: "demo@example.com", password: "incorrect-password" });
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
  focusUsername: () => username().focus(),
  focusPassword: () => password().focus(),
  focusToggle: () => toggle().focus(),
  verifyMissingPassword,
  verifyKeyboardToggle,
  verifyKeyboardSubmit,
  verifyErrorsAndReset,
  verifyDisabled,
  verifyReconnect,
  verifyFrameUpdates,
  verifyAttributeUpdates,
  verifyImageLayout,
  verifyLogoSource,
  verifyFieldFocus,
  verifyAgreements,
  verifyAgreementUrls,
  verifyLoginModes,
  verifyExternalLoading,
  verifyDemoRequestOnFormSwitch,
  verifyHistorySync,
};