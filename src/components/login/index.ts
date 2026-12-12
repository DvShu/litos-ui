import { $$ } from "utilane/browser";
import BaseComponent from "../base";
import type Button from "../button";
import type Checkbox from "../check/checkbox";
import type Form from "../form";
import { readFormBooleanAttribute } from "../form/context";
import EyeOffOutlineIcon from "../icon/eye_off_outline";
import EyeOutlineIcon from "../icon/eye_outline";
import MailOutlineIcon from "../icon/mail_outline";
import MobileOutlineIcon from "../icon/mobile_outline";
import type Input from "../input";
import css from "./index.less?inline";

export interface LoginCredentials {
  email: string;
  password: string;
}

export interface LoginAgreementClickDetail {
  type: "terms" | "privacy";
}

export interface LoginLocaleChangeDetail {
  locale: "zh-CN" | "en";
}

export type LoginView = "login" | "forgot-password" | "register";
export type LoginMethod = "email" | "phone";

export interface LoginDialCodeOption {
  dialCode: string;
  label?: string;
}

export interface LoginPhoneCodeRequest {
  phone: string;
  dialCode?: string;
}

export interface LoginPhoneCredentials extends LoginPhoneCodeRequest {
  code: string;
}

export interface LoginEmailCredentials {
  email: string;
  code: string;
  password: string;
}

export type LoginRegistration = LoginEmailCredentials;
type LoginEmailCodePurpose = Exclude<LoginView, "login">;
export interface LoginEmailCodeRequest {
  email: string;
  purpose: LoginEmailCodePurpose;
}

export type LoginSubmitDetail =
  | { action: "login"; params: LoginCredentials }
  | { action: "phone-login"; params: LoginPhoneCredentials }
  | { action: "register"; params: LoginRegistration }
  | { action: "reset-password"; params: LoginEmailCredentials };

export type LoginSendCodeDetail = { params: LoginPhoneCodeRequest | LoginEmailCodeRequest };

export interface LoginEventMap {
  submit: CustomEvent<LoginSubmitDetail>;
  "send-code": CustomEvent<LoginSendCodeDetail>;
  "agreement-click": CustomEvent<LoginAgreementClickDetail>;
  "locale-change": CustomEvent<LoginLocaleChangeDetail>;
}

type LoginMode = LoginMethod | LoginEmailCodePurpose;

const phoneRegions = [
  { dialCode: "+86", zh: "中国大陆", en: "CN" },
  { dialCode: "+852", zh: "香港", en: "HK" },
  { dialCode: "+60", zh: "大马", en: "MY" },
  { dialCode: "+65", zh: "新加坡", en: "SG" },
  { dialCode: "+1", zh: "美国", en: "US" },
] as const;

function readDialCode(value: unknown) {
  if (typeof value !== "string") return undefined;
  const digits = /^\+?([1-9][0-9]{0,2})$/.exec(value.trim())?.[1];
  return digits ? `+${digits}` : undefined;
}

function normalizeDialCodeOptions(value: unknown): LoginDialCodeOption[] {
  if (!Array.isArray(value)) return [];
  const options = new Map<string, LoginDialCodeOption>();
  for (const item of value) {
    if (!item || typeof item !== "object") continue;
    const dialCode = readDialCode(item.dialCode);
    if (!dialCode || options.has(dialCode)) continue;
    const label = typeof item.label === "string" ? item.label.trim() : "";
    options.set(dialCode, label ? { dialCode, label } : { dialCode });
  }
  return [...options.values()];
}

function phonePattern(dialCode: string) {
  // 国际号码最多 15 位数字，马来西亚本地号码可以带国内冠码 0。
  const trunkPrefix = dialCode === "+60" ? "0?" : "";
  return `^(?:\\+[1-9][0-9]{5,14}|${trunkPrefix}[1-9][0-9]{5,${15 - dialCode.length}})$`;
}

function phoneRequestParams(value: string, dialCode: string): LoginPhoneCodeRequest {
  if (value.startsWith("+")) return { phone: value };
  const phone = dialCode === "+60" ? value.replace(/^0/, "") : value;
  return { phone, dialCode };
}

const passwordMinLength = 8;
const passwordMaxLength = 30;

const fieldOptions = {
  email: { type: "text", inputmode: "email", enterkeyhint: "next" },
  phone: { type: "tel", inputmode: "tel", enterkeyhint: "next" },
  code: { type: "text", inputmode: "numeric", enterkeyhint: "go" },
  password: { type: "password", enterkeyhint: "go" },
  confirmation: { type: "password", enterkeyhint: "go" },
};
type FieldName = keyof typeof fieldOptions;
const fieldNames = Object.keys(fieldOptions) as FieldName[];
const fieldRules = {
  // 保留 type=email 原有的格式限制和对首尾 ASCII 空白的处理。
  email: {
    pattern:
      /^[\t\f ]*[a-zA-Z0-9.!#$%&'*+/=?^_`{|}~-]+@[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(?:\.[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?)*[\t\f ]*$/
        .source,
  },
  phone: { pattern: phonePattern(phoneRegions[0].dialCode) },
  code: { pattern: "^[0-9]{6}$" },
  password: { pattern: `^[\\s\\S]{${passwordMinLength},${passwordMaxLength}}$` },
  confirmation: { verify: "same:password" },
};

const messages = {
  zh: {
    heading: "登录",
    email: "邮箱",
    password: "密码",
    confirmation: "确认密码",
    newPassword: "新密码",
    newConfirmation: "确认新密码",
    phone: "手机号",
    language: "登录语言",
    dialCode: "国家或地区电话区号",
    code: "验证码",
    emailPlaceholder: "请输入邮箱",
    passwordPlaceholder: "请输入密码",
    confirmationPlaceholder: "请再次输入密码",
    newPasswordPlaceholder: "请输入新密码",
    newConfirmationPlaceholder: "请再次输入新密码",
    phonePlaceholder: "请输入手机号",
    codePlaceholder: "请输入 6 位验证码",
    emailInvalid: "请输入正确的邮箱地址",
    phoneInvalid: "请输入正确的手机号",
    codeInvalid: "请输入正确的验证码",
    passwordInvalid: `请输入 ${passwordMinLength}～${passwordMaxLength} 个字符的密码`,
    reveal: "显示密码",
    submit: "登录",
    methodLabel: "登录方式",
    emailMethod: "邮箱",
    phoneMethod: "手机号",
    forgot: "忘记密码？",
    registerLink: "没有账号？前往注册",
    back: "返回登录",
    forgotHeading: "找回密码",
    registerHeading: "注册",
    resetSubmit: "重置密码",
    registerSubmit: "注册",
    sendCode: "获取验证码",
    resendCodeAfter: (seconds: number) => `${seconds}s 后可重新获取验证码`,
    passwordMismatch: "两次输入的密码不一致。",
    agree: "我已阅读并同意 ",
    terms: "服务协议",
    privacy: "隐私协议",
    and: " 和 ",
    agreementRequired: "请先勾选同意协议。",
  },
  en: {
    heading: "Sign in",
    email: "Email",
    password: "Password",
    confirmation: "Confirm password",
    newPassword: "New password",
    newConfirmation: "Confirm new password",
    phone: "Phone number",
    language: "Sign-in language",
    dialCode: "Country or region calling code",
    code: "Verification code",
    emailPlaceholder: "Enter your email",
    passwordPlaceholder: "Enter your password",
    confirmationPlaceholder: "Enter your password again",
    newPasswordPlaceholder: "Enter your new password",
    newConfirmationPlaceholder: "Enter your new password again",
    phonePlaceholder: "Enter your phone number",
    codePlaceholder: "Enter the 6-digit code",
    emailInvalid: "Enter a valid email address.",
    phoneInvalid: "Enter a valid phone number.",
    codeInvalid: "Enter a valid verification code.",
    passwordInvalid: `Enter a password with ${passwordMinLength}–${passwordMaxLength} characters.`,
    reveal: "Show password",
    submit: "Sign in",
    methodLabel: "Sign-in method",
    emailMethod: "Email",
    phoneMethod: "Phone",
    forgot: "Forgot password?",
    registerLink: "No account? Sign up",
    back: "Back to sign in",
    forgotHeading: "Reset password",
    registerHeading: "Sign up",
    resetSubmit: "Reset password",
    registerSubmit: "Sign up",
    sendCode: "Get code",
    resendCodeAfter: (seconds: number) => `Get another code in ${seconds}s`,
    passwordMismatch: "The passwords do not match.",
    agree: "I have read and agree to the ",
    terms: "Terms of Service",
    privacy: "Privacy Policy",
    and: " and ",
    agreementRequired: "Please agree to the policies before signing in.",
  },
};

interface LoginState {
  view: LoginView;
  syncHistory: boolean;
  loginMethod: LoginMethod;
  defaultDialCode: string;
  allowDialCodeSelect: boolean;
  dialCodeOptions: LoginDialCodeOption[];
  showMethodSwitch: boolean;
  showRegisterLink: boolean;
  showForgotPasswordLink: boolean;
  showImage: boolean;
  heading: string;
  description: string;
  locale: keyof typeof messages;
  disabled: boolean;
  loading: boolean;
  loadingText: string;
  errorText: string;
  logoSrc: string | null;
  logoAlt: string;
  imageSrc: string | null;
  imageAlt: string;
  showTerms: boolean;
  showPrivacy: boolean;
  termsUrl: string;
  privacyUrl: string;
  agreementInvalid: boolean;
  reveal: boolean;
}

interface AgreementControls {
  row: HTMLElement;
  checkbox: Checkbox;
  label: HTMLElement;
  terms: HTMLAnchorElement;
  separator: HTMLElement;
  privacy: HTMLAnchorElement;
  error: HTMLElement;
}

interface LoginControls {
  form: Form;
  nativeForm: HTMLFormElement;
  fields: Record<FieldName, { item: HTMLElement; input: Input; label: HTMLElement }>;
  languageSwitch: HTMLElement;
  english: HTMLButtonElement;
  chinese: HTMLButtonElement;
  dialCode: HTMLSelectElement;
  reveal: HTMLButtonElement;
  sendCode: Button;
  submit: Button;
  methodSwitch: HTMLElement;
  emailMethod: HTMLButtonElement;
  phoneMethod: HTMLButtonElement;
  emailMethodLabel: HTMLElement;
  phoneMethodLabel: HTMLElement;
  actions: HTMLElement;
  forgot: HTMLAnchorElement;
  register: HTMLAnchorElement;
  back: HTMLAnchorElement;
  heading: HTMLElement;
  description: HTMLElement | null;
  error: HTMLElement;
  logo: HTMLImageElement;
  visual: HTMLElement;
  image: HTMLImageElement;
  agreements: AgreementControls;
}

function readLoginView(value: string | null): LoginView {
  return value === "register" || value === "forgot-password" ? value : "login";
}

function setText(node: HTMLElement, value: string) {
  if (node.textContent !== value) node.textContent = value;
}

function renderLoginIcon({ baseName, paths }: { baseName: string; paths: string }) {
  const tag = `l-${baseName}`;
  const icon = $$(tag, { "aria-hidden": "true" });
  // 手动注册 Login 的旧用法可以先显示相同的 SVG，注册图标后由其 Shadow DOM 接管。
  if (!customElements.get(tag)) {
    const svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
    svg.setAttribute("viewBox", "0 0 24 24");
    svg.innerHTML = paths;
    icon.append(svg);
  }
  return icon;
}

function setImageSource(
  image: HTMLImageElement,
  source: string | null,
  container: HTMLElement = image,
) {
  if (image.getAttribute("src") === source) return;
  container.hidden = source === null;
  if (source) image.setAttribute("src", source);
  else image.removeAttribute("src");
}

export default class Login extends BaseComponent<LoginState> {
  declare addEventListener: (<K extends keyof LoginEventMap>(
    type: K,
    listener: (this: Login, event: LoginEventMap[K]) => void,
    options?: boolean | AddEventListenerOptions,
  ) => void) &
    HTMLElement["addEventListener"];

  declare removeEventListener: (<K extends keyof LoginEventMap>(
    type: K,
    listener: (this: Login, event: LoginEventMap[K]) => void,
    options?: boolean | EventListenerOptions,
  ) => void) &
    HTMLElement["removeEventListener"];

  static baseName = "login";
  protected version = 2;
  protected _state: LoginState = {
    view: "login",
    syncHistory: false,
    loginMethod: "email",
    defaultDialCode: phoneRegions[0].dialCode,
    allowDialCodeSelect: true,
    dialCodeOptions: [],
    showMethodSwitch: true,
    showRegisterLink: true,
    showForgotPasswordLink: true,
    showImage: true,
    heading: "",
    description: "",
    locale: "zh",
    disabled: false,
    loading: false,
    loadingText: "",
    errorText: "",
    logoSrc: null,
    logoAlt: "",
    imageSrc: null,
    imageAlt: "",
    showTerms: false,
    showPrivacy: false,
    termsUrl: "",
    privacyUrl: "",
    agreementInvalid: false,
    reveal: false,
  };

  private focusHeading = false;
  private controls?: LoginControls;
  private cancelErrorDismissal?: () => void;
  private sendCodeDeadline = 0;
  private sendCodeTimer?: ReturnType<typeof setTimeout>;
  private historyWindow?: Window;
  private historyBackPending = false;

  static get observedAttributes() {
    return [
      "view",
      "sync-history",
      "login-method",
      "default-dial-code",
      "allow-dial-code-select",
      "show-method-switch",
      "allow-register",
      "allow-forgot-password",
      "show-image",
      "heading",
      "description",
      "locale",
      "disabled",
      "loading",
      "loading-text",
      "error-text",
      "error-duration",
      "logo-src",
      "logo-alt",
      "image-src",
      "image-alt",
      "show-terms",
      "show-privacy",
      "terms-url",
      "privacy-url",
    ];
  }

  protected attributeChanged(name: string, _old: string | null, value: string | null): void {
    const previousMode = this.mode;
    switch (name) {
      case "view":
        this._state.view = readLoginView(value);
        break;
      case "sync-history":
        this._state.syncHistory = value !== null;
        break;
      case "login-method":
        this._state.loginMethod = value === "phone" ? "phone" : "email";
        break;
      case "default-dial-code":
        this._state.defaultDialCode = readDialCode(value) ?? phoneRegions[0].dialCode;
        if (this.controls) this.updateDialCodeOptions(this.controls, false);
        break;
      case "allow-dial-code-select":
        this._state.allowDialCodeSelect = readFormBooleanAttribute(value) ?? true;
        if (this.controls) this.updateDialCodeOptions(this.controls);
        break;
      case "show-method-switch":
        this._state.showMethodSwitch = readFormBooleanAttribute(value) ?? true;
        break;
      case "allow-register":
        this._state.showRegisterLink = readFormBooleanAttribute(value) ?? true;
        break;
      case "allow-forgot-password":
        this._state.showForgotPasswordLink = readFormBooleanAttribute(value) ?? true;
        break;
      case "show-image":
        this._state.showImage = readFormBooleanAttribute(value) ?? true;
        break;
      case "heading":
        this._state.heading = value?.trim() ?? "";
        break;
      case "description":
        this._state.description = value?.trim() ?? "";
        break;
      case "locale":
        this._state.locale = value?.toLowerCase().startsWith("en") ? "en" : "zh";
        break;
      case "disabled":
        this._state.disabled = value !== null;
        break;
      case "loading":
        this._state.loading = readFormBooleanAttribute(value) ?? false;
        break;
      case "loading-text":
        this._state.loadingText = value?.trim() ?? "";
        break;
      case "error-text":
        this._state.errorText = value?.trim() ?? "";
        this.scheduleErrorDismissal();
        break;
      case "error-duration":
        this.scheduleErrorDismissal();
        break;
      case "logo-src":
        this._state.logoSrc = value?.trim() || null;
        break;
      case "logo-alt":
        this._state.logoAlt = value ?? "";
        break;
      case "image-src":
        this._state.imageSrc = value?.trim() || null;
        break;
      case "image-alt":
        this._state.imageAlt = value ?? "";
        break;
      case "show-terms":
        this._state.showTerms = value !== null;
        break;
      case "show-privacy":
        this._state.showPrivacy = value !== null;
        break;
      case "terms-url":
        this._state.termsUrl = value?.trim() ?? "";
        break;
      case "privacy-url":
        this._state.privacyUrl = value?.trim() ?? "";
        break;
    }
    if (previousMode !== this.mode) {
      this._state.reveal = false;
      this._state.agreementInvalid = false;
    }
    if (name === "view") this.writeHistoryView();
    else if (name === "sync-history" && this.rendered && this.isConnected)
      this.updateHistoryListener();
  }

  private get mode(): LoginMode {
    return this.view === "login" ? this.loginMethod : this.view;
  }

  get view(): LoginView {
    return this._state.view;
  }

  set view(value: LoginView) {
    this.setAttribute("view", value);
  }

  get syncHistory(): boolean {
    return this._state.syncHistory;
  }

  set syncHistory(value: boolean) {
    this.toggleAttribute("sync-history", Boolean(value));
  }

  get loginMethod(): LoginMethod {
    return this._state.loginMethod;
  }

  set loginMethod(value: LoginMethod) {
    this.setAttribute("login-method", value);
  }

  get defaultDialCode(): string {
    return this.resolveDefaultDialCode(this.dialCodeOptions);
  }

  set defaultDialCode(value: string | null | undefined) {
    const dialCode = readDialCode(value);
    if (dialCode) this.setAttribute("default-dial-code", dialCode);
    else this.removeAttribute("default-dial-code");
  }

  get allowDialCodeSelect(): boolean {
    return this._state.allowDialCodeSelect;
  }

  set allowDialCodeSelect(value: boolean) {
    this.setAttribute("allow-dial-code-select", String(value));
  }

  get dialCodeOptions(): readonly LoginDialCodeOption[] {
    const { locale, dialCodeOptions } = this._state;
    if (dialCodeOptions.length) return dialCodeOptions.map((option) => ({ ...option }));
    return phoneRegions.map((region) => ({ dialCode: region.dialCode, label: region[locale] }));
  }

  set dialCodeOptions(value: readonly LoginDialCodeOption[] | null | undefined) {
    this._state.dialCodeOptions = normalizeDialCodeOptions(value);
    if (this.controls) this.updateDialCodeOptions(this.controls);
  }

  get disabled(): boolean {
    return this._state.disabled;
  }

  set disabled(value: boolean) {
    this.toggleAttribute("disabled", Boolean(value));
  }

  get loading(): boolean {
    return this._state.loading;
  }

  set loading(value: boolean) {
    if (value) this.setAttribute("loading", "");
    else this.removeAttribute("loading");
  }

  render_v2() {
    // 重放升级前的实例属性，让 setter 在首次渲染前同步初始状态。
    for (const name of [
      "view",
      "syncHistory",
      "loginMethod",
      "defaultDialCode",
      "allowDialCodeSelect",
      "dialCodeOptions",
      "disabled",
      "loading",
    ] as const) {
      if (!Object.hasOwn(this, name)) continue;
      const value = this[name];
      Reflect.deleteProperty(this, name);
      Reflect.set(this, name, value);
    }
    const win = this.ownerDocument.defaultView;
    if (this.syncHistory && win) this.readHistoryView(win);
    // 首次渲染会应用完整状态，清空这些变更可避免挂载后重复更新。
    this._changedProperties.clear();
    return { style: css, template: this.render() };
  }

  render() {
    const reveal = $$(
      "button",
      {
        class: "reveal",
        part: "reveal",
        type: "button",
        "aria-controls": "login-password",
      },
      [renderLoginIcon(EyeOutlineIcon), renderLoginIcon(EyeOffOutlineIcon)],
    );
    const sendCode = $$("l-button", {
      class: "send-code",
      exportparts: "default: send-code",
      "html-type": "button",
      type: "primary",
      text: true,
      shape: "round",
    });
    // Login 按交互时机调用 Form 规则，提交时只校验当前方式显示的字段。
    const fields = $$(
      "l-form",
      { "label-position": "top", "inner-block": true, novalidate: true },
      [
        $$(
          "header",
          { part: "header" },
          $$("h2", { id: "login-heading", part: "heading", tabindex: "-1" }),
        ),
        $$("div", { class: "method-switch", part: "method-switch", role: "group", hidden: true }, [
          $$("button", { type: "button", "data-method": "email" }, [
            renderLoginIcon(MailOutlineIcon),
            $$("span"),
          ]),
          $$("button", { type: "button", "data-method": "phone" }, [
            renderLoginIcon(MobileOutlineIcon),
            $$("span"),
          ]),
        ]),
        this.renderField("email"),
        this.renderField("phone"),
        this.renderField("code", sendCode),
        this.renderField("password", reveal),
        this.renderField("confirmation"),
        this.renderAgreements(),
        $$("div", { class: "submit-area" }, [
          $$("l-button", {
            exportparts: "default: submit",
            class: "submit",
            type: "primary",
            shape: "round",
            "html-type": "submit",
            block: true,
          }),
          $$("div", { class: "view-actions", hidden: true }, [
            $$("a", { href: "#", "data-view": "forgot-password" }),
            $$("a", { href: "#", "data-view": "register" }),
            $$("a", { href: "#", "data-view": "login" }),
          ]),
        ]),
        $$("div", { class: "error", part: "error", role: "alert" }),
        $$("slot", { name: "footer" }),
      ],
    );
    const template = document.createDocumentFragment();
    template.append(
      $$("div", { class: "form-panel" }, [
        $$("div", { class: "brand" }, [
          $$(
            "slot",
            { name: "brand" },
            $$("img", { class: "logo", part: "logo", alt: "", hidden: true }),
          ),
          $$(
            "div",
            { class: "language" },
            $$(
              "slot",
              { name: "language" },
              $$("div", { class: "language-switch", part: "language-switch", role: "group" }, [
                $$("button", { type: "button", lang: "en" }, $$("span", { textContent: "EN" })),
                $$(
                  "button",
                  { type: "button", lang: "zh-CN" },
                  $$("span", { textContent: "中文" }),
                ),
              ]),
            ),
          ),
        ]),
        $$(
          "form",
          {
            part: "form",
            method: "post",
            autocomplete: "off",
            novalidate: true,
            "aria-labelledby": "login-heading",
          },
          fields,
        ),
      ]),
      $$(
        "div",
        { class: "visual", part: "visual", hidden: true },
        $$("img", { part: "image", alt: "" }),
      ),
    );
    // 挂载前写入初始文案、表单状态和图片属性。
    const controls = this.findControls(template);
    this.updateAttributes(controls, new Set(Login.observedAttributes));
    return template;
  }

  private renderField(name: FieldName, suffix?: HTMLElement) {
    const id = `login-${name}`;
    if (suffix) suffix.slot = "suffix";
    const prefix =
      name === "phone"
        ? $$("select", { class: "dial-code", name: "dial-code", slot: "prefix", part: "dial-code" })
        : undefined;
    return $$(
      "l-form-item",
      { prop: name, ...fieldRules[name] },
      $$("div", { class: "field" }, [
        $$("label", { for: id }),
        $$(
          "l-input",
          {
            id,
            exportparts: `default: ${name}`,
            ...fieldOptions[name],
            autocomplete: "off",
            autocorrect: "off",
            autocapitalize: "none",
            spellcheck: "false",
            ...(name !== "confirmation" && { "aria-required": "true" }),
          },
          prefix ?? suffix,
        ),
      ]),
    );
  }

  private renderAgreements() {
    return $$("div", { class: "agreements", part: "agreements", hidden: true }, [
      $$("l-checkbox", { id: "login-agreement-consent", autocomplete: "off" }, [
        $$("span", { class: "agreement-label" }),
        $$("a", { part: "terms-link", href: "#", hidden: true }),
        $$("span", { class: "agreement-separator", hidden: true }),
        $$("a", { part: "privacy-link", href: "#", hidden: true }),
      ]),
      $$("p", { id: "login-agreement-error", class: "agreement-error", role: "alert" }),
    ]);
  }

  private findControls(root: ParentNode): LoginControls {
    const visual = root.querySelector<HTMLElement>(".visual")!;
    const fields = {} as LoginControls["fields"];
    for (const name of fieldNames) {
      const input = root.querySelector<Input>(`#login-${name}`)!;
      fields[name] = {
        input,
        item: input.closest<HTMLElement>("l-form-item")!,
        label: root.querySelector<HTMLElement>(`[for="login-${name}"]`)!,
      };
    }
    return {
      form: root.querySelector<Form>("l-form")!,
      nativeForm: root.querySelector("form")!,
      fields,
      languageSwitch: root.querySelector<HTMLElement>(".language-switch")!,
      english: root.querySelector<HTMLButtonElement>('.language-switch button[lang="en"]')!,
      chinese: root.querySelector<HTMLButtonElement>('.language-switch button[lang="zh-CN"]')!,
      dialCode: root.querySelector<HTMLSelectElement>(".dial-code")!,
      reveal: root.querySelector<HTMLButtonElement>(".reveal")!,
      sendCode: root.querySelector<Button>(".send-code")!,
      submit: root.querySelector<Button>(".submit")!,
      methodSwitch: root.querySelector<HTMLElement>(".method-switch")!,
      emailMethod: root.querySelector<HTMLButtonElement>('[data-method="email"]')!,
      phoneMethod: root.querySelector<HTMLButtonElement>('[data-method="phone"]')!,
      emailMethodLabel: root.querySelector<HTMLElement>('[data-method="email"] > span')!,
      phoneMethodLabel: root.querySelector<HTMLElement>('[data-method="phone"] > span')!,
      actions: root.querySelector<HTMLElement>(".view-actions")!,
      forgot: root.querySelector<HTMLAnchorElement>('[data-view="forgot-password"]')!,
      register: root.querySelector<HTMLAnchorElement>('[data-view="register"]')!,
      back: root.querySelector<HTMLAnchorElement>('[data-view="login"]')!,
      heading: root.querySelector<HTMLElement>("#login-heading")!,
      description: root.querySelector<HTMLElement>('[part="description"]'),
      error: root.querySelector<HTMLElement>(".error")!,
      logo: root.querySelector<HTMLImageElement>('[part="logo"]')!,
      visual,
      image: root.querySelector<HTMLImageElement>('[part="image"]')!,
      agreements: {
        row: root.querySelector<HTMLElement>(".agreements")!,
        checkbox: root.querySelector<Checkbox>("#login-agreement-consent")!,
        label: root.querySelector<HTMLElement>(".agreement-label")!,
        terms: root.querySelector<HTMLAnchorElement>('[part="terms-link"]')!,
        separator: root.querySelector<HTMLElement>(".agreement-separator")!,
        privacy: root.querySelector<HTMLAnchorElement>('[part="privacy-link"]')!,
        error: root.querySelector<HTMLElement>("#login-agreement-error")!,
      },
    };
  }

  afterInit() {
    // 基类会序列化布局并重新生成 Shadow DOM，事件监听要绑定到实际挂载的节点。
    this.controls = this.findControls(this.root);
    this.updateHistoryListener();
    for (const { input } of Object.values(this.controls.fields)) this.keepChangeLocal(input);
    this.controls.dialCode.addEventListener("change", this.onDialCodeChange);
    const { checkbox, terms, privacy } = this.controls.agreements;
    this.keepChangeLocal(checkbox);
    checkbox.addEventListener("invalid", this.onAgreementInvalid);
    checkbox.addEventListener("change", this.onAgreementChange);
    // 协议链接需要在点击冒泡到复选框前拦截，避免改变勾选状态。
    for (const link of [terms, privacy]) {
      link.addEventListener("click", this.onAgreementClick);
      link.addEventListener("auxclick", this.onAgreementClick);
    }
    // Cancel before Form's bridge can publish its usual submit event with the field values.
    this.controls.nativeForm.addEventListener("submit", this.onSubmit, true);
    this.controls.form.addEventListener("input", this.onFieldInteraction);
    this.controls.form.addEventListener("focusout", this.onFieldInteraction);
    this.root.addEventListener("click", this.onControlClick);
    this.root.addEventListener("auxclick", this.onControlClick);
    for (const image of [this.controls.logo, this.controls.image]) {
      image.addEventListener("load", this.updateImageVisibility);
      image.addEventListener("error", this.updateImageVisibility);
    }
    this.scheduleErrorDismissal();
    this.tickSendCodeCountdown();
  }

  protected updateDOM(changed: Set<string>) {
    if (this.controls) this.updateAttributes(this.controls, changed);
  }

  beforeDestroy() {
    this.removeHistoryListener();
    this.cancelErrorDismissal?.();
    this.cancelErrorDismissal = undefined;
    clearTimeout(this.sendCodeTimer);
    this.sendCodeTimer = undefined;
    const controls = this.controls;
    controls?.nativeForm.removeEventListener("submit", this.onSubmit, true);
    this.root.removeEventListener("click", this.onControlClick);
    this.root.removeEventListener("auxclick", this.onControlClick);
    if (controls) {
      controls.form.removeEventListener("input", this.onFieldInteraction);
      controls.form.removeEventListener("focusout", this.onFieldInteraction);
      controls.dialCode.removeEventListener("change", this.onDialCodeChange);
      const { checkbox, terms, privacy } = controls.agreements;
      checkbox.removeEventListener("invalid", this.onAgreementInvalid);
      checkbox.removeEventListener("change", this.onAgreementChange);
      for (const link of [terms, privacy]) {
        link.removeEventListener("click", this.onAgreementClick);
        link.removeEventListener("auxclick", this.onAgreementClick);
      }
      for (const image of [controls.logo, controls.image]) {
        image.removeEventListener("load", this.updateImageVisibility);
        image.removeEventListener("error", this.updateImageVisibility);
      }
    }
    this.reset();
    this.focusHeading = false;
    this.controls = undefined;
  }

  private scheduleErrorDismissal(): void {
    this.cancelErrorDismissal?.();
    this.cancelErrorDismissal = undefined;
    const duration = Number(this.getAttribute("error-duration")) * 1000;
    const view = this.ownerDocument.defaultView;
    if (
      !this.controls ||
      !view ||
      !this._state.errorText ||
      !Number.isFinite(duration) ||
      duration <= 0
    )
      return;

    // 按实际经过时间计算，跳帧或恢复后台标签页时仍按同一个截止时间清除。
    const deadline = view.performance.now() + duration;
    const tick = (timestamp: number) => {
      if (timestamp < deadline) {
        frame = view.requestAnimationFrame(tick);
        return;
      }
      this.cancelErrorDismissal = undefined;
      this.removeAttribute("error-text");
    };
    let frame = view.requestAnimationFrame(tick);
    this.cancelErrorDismissal = () => view.cancelAnimationFrame(frame);
  }

  private updateHistoryListener() {
    this.removeHistoryListener();
    const win = this.ownerDocument.defaultView;
    if (!this.syncHistory || !win) return;
    this.historyWindow = win;
    win.addEventListener("popstate", this.onHistoryPopState);
    this.readHistoryView(win);
  }

  private removeHistoryListener() {
    this.historyWindow?.removeEventListener("popstate", this.onHistoryPopState);
    this.historyWindow = undefined;
    this.historyBackPending = false;
  }

  private readHistoryView(win: Window, focus = false) {
    const view = readLoginView(new URLSearchParams(win.location.search).get("view"));
    if (view === this.view) return;
    if (focus) this.focusHeading = true;
    this.view = view;
  }

  private onHistoryPopState = () => {
    this.historyBackPending = false;
    if (this.historyWindow) this.readHistoryView(this.historyWindow, true);
  };

  private writeHistoryView() {
    const win = this.historyWindow;
    if (!win) return;
    const url = new URL(win.location.href);
    const previousView = readLoginView(url.searchParams.get("view"));
    const view = this.view;
    // popstate 先更新 URL，因此回写 view 时无需新增历史记录。
    if (previousView === view) return;

    const state = { ...win.history.state };
    url.searchParams.delete("view");
    if (view === "login") {
      delete state.litosLoginBackUrl;
      win.history.replaceState(state, "", url);
      return;
    }
    state.litosLoginBackUrl = previousView === "login" ? url.href : undefined;
    url.searchParams.set("view", view);
    win.history.pushState(state, "", url);
  }

  private returnToLoginFromHistory(): boolean {
    const win = this.historyWindow;
    if (!win || this.view === "login") return false;
    const url = new URL(win.location.href);
    url.searchParams.delete("view");
    // 只有从同一个登录地址进入时，才实际回退一条记录。
    if (win.history.state?.litosLoginBackUrl !== url.href) return false;
    if (!this.historyBackPending) {
      this.historyBackPending = true;
      win.history.back();
    }
    return true;
  }

  /** Reset fields and validation. */
  reset(): void {
    const { controls } = this;
    this._state.reveal = false;
    this._state.agreementInvalid = false;
    controls?.form.reset();
    if (controls) {
      controls.dialCode.value = this.defaultDialCode;
      this.updatePhoneForDialCode(controls, false);
      this.updatePasswordVisibility(controls);
      this.updateAgreementError(controls.agreements);
    }
  }

  private updateAttributes(controls: LoginControls, changed: ReadonlySet<string>) {
    const { locale, heading, description, logoSrc, logoAlt, imageSrc, imageAlt, showImage } =
      this._state;
    const text = messages[locale];
    // 语言变化会影响默认文案，其余属性只刷新各自对应的节点。
    const localeChanged = changed.has("locale");
    const viewChanged = changed.has("view") || changed.has("login-method");
    if (localeChanged) {
      const lang = locale === "en" ? "en" : "zh-CN";
      if (controls.nativeForm.lang !== lang) controls.nativeForm.lang = lang;
      controls.languageSwitch.lang = lang;
      controls.languageSwitch.setAttribute("aria-label", text.language);
      controls.english.setAttribute("aria-pressed", String(locale === "en"));
      controls.chinese.setAttribute("aria-pressed", String(locale === "zh"));
      for (const name of ["email", "phone", "code"] as const) {
        const { item, label, input } = controls.fields[name];
        setText(label, text[name]);
        input.setAttribute("placeholder", text[`${name}Placeholder`]);
        item.setAttribute("validity", text[`${name}Invalid`]);
      }
      controls.reveal.setAttribute("aria-label", text.reveal);
      controls.methodSwitch.setAttribute("aria-label", text.methodLabel);
      controls.dialCode.setAttribute("aria-label", text.dialCode);
      this.updateDialCodeOptions(controls);
      setText(controls.emailMethodLabel, text.emailMethod);
      setText(controls.phoneMethodLabel, text.phoneMethod);
      setText(controls.forgot, text.forgot);
      setText(controls.register, text.registerLink);
      setText(controls.back, text.back);
    }
    if (localeChanged || changed.has("view")) {
      const recovering = this.view === "forgot-password";
      const { password, confirmation } = controls.fields;
      const passwordPlaceholder = recovering
        ? text.newPasswordPlaceholder
        : text.passwordPlaceholder;
      const confirmationPlaceholder = recovering
        ? text.newConfirmationPlaceholder
        : text.confirmationPlaceholder;
      setText(password.label, recovering ? text.newPassword : text.password);
      password.input.setAttribute("placeholder", passwordPlaceholder);
      setText(confirmation.label, recovering ? text.newConfirmation : text.confirmation);
      confirmation.input.setAttribute("placeholder", confirmationPlaceholder);
      if (localeChanged) {
        password.item.setAttribute("validity", text.passwordInvalid);
        confirmation.item.setAttribute("validity", text.passwordMismatch);
      }
    }
    if (viewChanged) this.updateView(controls);
    else if (changed.has("loading")) this.updateLoading(controls);
    else if (localeChanged || changed.has("loading-text")) {
      this.updateSubmitText(controls);
      if (localeChanged) this.updateSendCode(controls);
    }
    if (changed.has("view") || changed.has("show-method-switch"))
      controls.methodSwitch.hidden = this.view !== "login" || !this._state.showMethodSwitch;
    if (!viewChanged && (changed.has("allow-register") || changed.has("allow-forgot-password")))
      this.updateViewActions(controls);
    if (localeChanged || viewChanged || changed.has("heading")) {
      const defaultHeading =
        this.view === "register"
          ? text.registerHeading
          : this.view === "forgot-password"
            ? text.forgotHeading
            : text.heading;
      setText(controls.heading, heading || defaultHeading);
    }
    if (changed.has("description")) {
      if (!description) {
        controls.description?.remove();
        controls.description = null;
      } else if (controls.description) {
        setText(controls.description, description);
      } else {
        const paragraph = $$("p", { part: "description" });
        paragraph.textContent = description;
        controls.heading.after(paragraph);
        controls.description = paragraph;
      }
    }
    if (changed.has("error-text")) setText(controls.error, this._state.errorText);
    if (changed.has("disabled")) {
      if (controls.form.disabled !== this.disabled) controls.form.disabled = this.disabled;
      this.updateDisabledControls(controls);
    }
    if (changed.has("logo-src")) setImageSource(controls.logo, logoSrc);
    if (changed.has("logo-alt") && controls.logo.alt !== logoAlt) controls.logo.alt = logoAlt;
    if (changed.has("image-src")) setImageSource(controls.image, imageSrc, controls.visual);
    if (changed.has("image-alt") && controls.image.alt !== imageAlt) controls.image.alt = imageAlt;
    if (changed.has("show-image")) controls.visual.toggleAttribute("data-hide-image", !showImage);
    if (localeChanged || viewChanged || changed.has("show-terms") || changed.has("show-privacy"))
      this.updateAgreements(controls.agreements);
    if (changed.has("terms-url"))
      this.updateAgreementLink(controls.agreements.terms, this._state.termsUrl);
    if (changed.has("privacy-url"))
      this.updateAgreementLink(controls.agreements.privacy, this._state.privacyUrl);
    if (this.focusHeading) {
      this.focusHeading = false;
      controls.heading.focus();
    }
  }

  private updateView(controls: LoginControls) {
    const mode = this.mode;
    const phoneLogin = mode === "phone";
    const confirmPassword = this.view !== "login";
    const previousMode = controls.nativeForm.dataset.mode;
    if (previousMode && previousMode !== mode) {
      // 切换表单时保留联系方式，清除密码、验证码及上一表单的勾选。
      controls.fields.password.input.value = "";
      controls.fields.confirmation.input.value = "";
      controls.fields.code.input.value = "";
      if (controls.agreements.checkbox.checked) controls.agreements.checkbox.checked = false;
      controls.form.clearValidate();
    }
    controls.nativeForm.dataset.mode = mode;
    const visible = {
      email: !phoneLogin,
      password: !phoneLogin,
      phone: phoneLogin,
      code: phoneLogin || confirmPassword,
      confirmation: confirmPassword,
    };
    for (const name of fieldNames) {
      const { item, input } = controls.fields[name];
      const inactive = !visible[name];
      item.hidden = inactive;
      if (input.disabled !== inactive) input.disabled = inactive;
    }
    controls.fields.code.input.setAttribute("enterkeyhint", confirmPassword ? "next" : "go");
    controls.fields.password.input.setAttribute("enterkeyhint", confirmPassword ? "next" : "go");
    controls.emailMethod.setAttribute("aria-pressed", String(this.loginMethod === "email"));
    controls.phoneMethod.setAttribute("aria-pressed", String(this.loginMethod === "phone"));
    this.updateViewActions(controls);
    this.updatePasswordVisibility(controls);
    this.updateLoading(controls);
  }

  private isViewLinkVisible(view: LoginView): boolean {
    if (view === "login") return this.view !== "login";
    const { showRegisterLink, showForgotPasswordLink } = this._state;
    return (
      this.mode === "email" && (view === "register" ? showRegisterLink : showForgotPasswordLink)
    );
  }

  private updateViewActions({ actions, forgot, register, back }: LoginControls) {
    forgot.hidden = !this.isViewLinkVisible("forgot-password");
    register.hidden = !this.isViewLinkVisible("register");
    back.hidden = !this.isViewLinkVisible("login");
    actions.hidden = forgot.hidden && register.hidden && back.hidden;
  }

  private updateAgreements(controls: AgreementControls) {
    const locale = this._state.locale;
    const showTerms = this.view !== "forgot-password" && this._state.showTerms;
    const showPrivacy = this.view !== "forgot-password" && this._state.showPrivacy;
    if (controls.terms.hidden !== !showTerms || controls.privacy.hidden !== !showPrivacy) {
      // 展示的协议发生变化后，需要重新确认。
      if (controls.checkbox.checked) controls.checkbox.checked = false;
      this._state.agreementInvalid = false;
    }
    const hasAgreements = showTerms || showPrivacy;
    controls.terms.hidden = !showTerms;
    controls.privacy.hidden = !showPrivacy;
    controls.row.hidden = !hasAgreements;
    controls.checkbox.toggleAttribute("required", hasAgreements);
    controls.separator.hidden = !(showTerms && showPrivacy);
    const text = messages[locale];
    setText(controls.label, text.agree);
    setText(controls.terms, text.terms);
    setText(controls.separator, text.and);
    setText(controls.privacy, text.privacy);
    this.updateAgreementError(controls);
  }

  private updateAgreementError({ checkbox, error }: AgreementControls) {
    const { agreementInvalid, locale } = this._state;
    setText(error, agreementInvalid ? messages[locale].agreementRequired : "");
    if (agreementInvalid) checkbox.setAttribute("aria-describedby", error.id);
    else checkbox.removeAttribute("aria-describedby");
  }

  private onAgreementInvalid = () => {
    const agreements = this.controls?.agreements;
    if (!agreements || agreements.row.hidden) return;
    this._state.agreementInvalid = true;
    this.updateAgreementError(agreements);
  };

  private onAgreementChange = () => {
    const agreements = this.controls?.agreements;
    if (!agreements?.checkbox.checked || !this._state.agreementInvalid) return;
    this._state.agreementInvalid = false;
    this.updateAgreementError(agreements);
  };

  private updateAgreementLink(link: HTMLAnchorElement, value: string): boolean {
    let url: URL | undefined;
    if (value) {
      try {
        const candidate = new URL(value, this.ownerDocument.baseURI);
        if (
          (candidate.protocol === "https:" || candidate.protocol === "http:") &&
          !candidate.username &&
          !candidate.password
        )
          url = candidate;
      } catch {
        // 无法解析的地址沿用 agreement-click。
      }
    }
    const href = url?.href ?? "#";
    if (link.getAttribute("href") !== href) link.setAttribute("href", href);
    if (url) {
      if (link.target !== "_blank") link.target = "_blank";
      if (link.rel !== "noopener noreferrer") link.rel = "noopener noreferrer";
    } else {
      link.removeAttribute("target");
      link.removeAttribute("rel");
    }
    return Boolean(url);
  }

  private onAgreementClick = (event: MouseEvent) => {
    if (event.type === "auxclick" && event.button !== 1) return;
    // 协议链接在复选框插槽内，阻止冒泡以保留当前勾选状态。
    event.stopPropagation();
    const agreements = this.controls?.agreements;
    if (!agreements || this.view === "forgot-password") {
      event.preventDefault();
      return;
    }
    const terms = event.currentTarget === agreements.terms;
    const enabled = terms ? this._state.showTerms : this._state.showPrivacy;
    const link = terms ? agreements.terms : agreements.privacy;
    const url = terms ? this._state.termsUrl : this._state.privacyUrl;
    // 同一帧配置了地址并点击时，也应使用最新地址。
    if (enabled && this.updateAgreementLink(link, url)) return;
    event.preventDefault();
    if (enabled) {
      const detail: LoginAgreementClickDetail = { type: terms ? "terms" : "privacy" };
      this.emit("agreement-click", { detail });
    }
  };

  private updateSubmitText({ submit }: LoginControls) {
    const text = messages[this._state.locale];
    const action =
      this.view === "register"
        ? text.registerSubmit
        : this.view === "forgot-password"
          ? text.resetSubmit
          : text.submit;
    setText(submit, action);
    const loadingText = this._state.loadingText || action;
    if (submit.getAttribute("loading-text") !== loadingText)
      submit.setAttribute("loading-text", loadingText);
  }

  private get sendCodeRemaining(): number {
    return Math.max(0, this.sendCodeDeadline - Date.now());
  }

  private updateSendCode({ sendCode }: LoginControls, remaining = this.sendCodeRemaining) {
    const seconds = Math.ceil(remaining / 1000);
    const text = messages[this._state.locale];
    setText(sendCode, seconds ? `${seconds}s` : text.sendCode);
    sendCode.classList.toggle("is-counting-down", seconds > 0);
    if (seconds) {
      const label = text.resendCodeAfter(seconds);
      if (sendCode.getAttribute("aria-label") !== label) sendCode.setAttribute("aria-label", label);
    } else {
      sendCode.removeAttribute("aria-label");
    }
    const disabled = this.disabled || this.loading || this.mode === "email" || seconds > 0;
    if (sendCode.disabled !== disabled) sendCode.disabled = disabled;
  }

  private tickSendCodeCountdown = () => {
    this.sendCodeTimer = undefined;
    const { controls } = this;
    if (!controls) return;
    // 从截止时间计算余量，后台页面延迟执行时也能恢复到正确读数。
    const remaining = this.sendCodeRemaining;
    this.updateSendCode(controls, remaining);
    if (remaining > 0 && this.controls === controls)
      this.sendCodeTimer = setTimeout(this.tickSendCodeCountdown, remaining % 1000 || 1000);
  };

  private updateDisabledControls(controls: LoginControls) {
    const { reveal, submit } = controls;
    const locked = this.disabled || this.loading;
    controls.dialCode.disabled = this.dialCodeDisabled;
    if (reveal.disabled !== locked) reveal.disabled = locked;
    if (submit.disabled !== locked) submit.disabled = locked;
    this.updateSendCode(controls);
    for (const button of [
      controls.english,
      controls.chinese,
      controls.emailMethod,
      controls.phoneMethod,
    ])
      button.disabled = this.disabled;
    for (const link of [controls.forgot, controls.register, controls.back]) {
      if (this.disabled) {
        link.setAttribute("aria-disabled", "true");
        link.tabIndex = -1;
      } else {
        link.removeAttribute("aria-disabled");
        link.removeAttribute("tabindex");
      }
    }
  }

  private updateLoading(controls: LoginControls) {
    const loading = this.loading;
    controls.nativeForm.setAttribute("aria-busy", String(loading));
    for (const { input } of Object.values(controls.fields)) {
      if (input.readOnly !== loading) input.readOnly = loading;
    }
    controls.agreements.checkbox.toggleAttribute("disabled", loading);
    this.updateSubmitText(controls);
    controls.submit.toggleAttribute("loading", loading);
    this.updateDisabledControls(controls);
  }

  private updatePasswordVisibility({ reveal, fields }: LoginControls) {
    const visible = this._state.reveal;
    reveal.setAttribute("aria-pressed", String(visible));
    fields.password.input.setAttribute("type", visible ? "text" : "password");
  }

  private updateImageVisibility = ({ currentTarget }: Event) => {
    if (!this.controls) return;
    const { logo, image, visual } = this.controls;
    const target = currentTarget === logo ? logo : image;
    if (currentTarget !== target) return;
    const container = target === logo ? logo : visual;
    container.hidden = !target.hasAttribute("src") || target.naturalWidth === 0;
  };

  private onControlClick = (event: Event) => {
    const controls = this.controls;
    const middleClick = event.type === "auxclick";
    if (!controls || (middleClick && (!("button" in event) || event.button !== 1))) return;

    const { reveal, sendCode, emailMethod, phoneMethod, forgot, register, back, english, chinese } =
      controls;
    // 通过事件路径识别内部控件，兼容图标和嵌套 Shadow DOM，也避免误处理插槽内容。
    const control = event
      .composedPath()
      .find(
        (target) =>
          target === reveal ||
          target === sendCode ||
          target === emailMethod ||
          target === phoneMethod ||
          target === english ||
          target === chinese ||
          target === forgot ||
          target === register ||
          target === back,
      );
    if (!control) return;

    const isViewLink = control === forgot || control === register || control === back;
    if (isViewLink) {
      // 链接只切换组件内的表单，禁用时也要拦截默认跳转。
      event.preventDefault();
      event.stopPropagation();
    }
    if (this.disabled || (middleClick && !isViewLink)) return;

    if (isViewLink) {
      const view =
        control === forgot ? "forgot-password" : control === register ? "register" : "login";
      if (!this.isViewLinkVisible(view)) return;
      if (view === "login" && this.returnToLoginFromHistory()) return;
      this.focusHeading = this.view !== view;
      this.view = view;
    } else if (control === reveal) {
      this.togglePassword(controls);
    } else if (control === sendCode) {
      this.sendVerificationCode(controls);
    } else if (control === english || control === chinese) {
      const locale = control === english ? "en" : "zh";
      if (locale === this._state.locale) return;
      const detail: LoginLocaleChangeDetail = { locale: locale === "en" ? "en" : "zh-CN" };
      this.setAttribute("locale", detail.locale);
      this.emit("locale-change", { detail });
    } else {
      this.loginMethod = control === emailMethod ? "email" : "phone";
    }
  };

  private togglePassword(controls: LoginControls) {
    if (this.loading) return;
    this._state.reveal = !this._state.reveal;
    this.updatePasswordVisibility(controls);
  }

  private onDialCodeChange = () => {
    const { controls } = this;
    if (!controls || controls.dialCode.disabled) return;
    this.updatePhoneForDialCode(controls, true);
  };

  private get dialCodeDisabled() {
    return !this.allowDialCodeSelect || this.disabled || this.loading || this.mode !== "phone";
  }

  private resolveDefaultDialCode(options: readonly LoginDialCodeOption[]) {
    const { defaultDialCode } = this._state;
    return (
      options.find(({ dialCode }) => dialCode === defaultDialCode)?.dialCode ?? options[0].dialCode
    );
  }

  private updateDialCodeOptions(controls: LoginControls, preserveSelection = true) {
    const select = controls.dialCode;
    const previous = select.value;
    const options = this.dialCodeOptions;
    const defaultDialCode = this.resolveDefaultDialCode(options);
    const selected =
      preserveSelection &&
      this.allowDialCodeSelect &&
      options.some(({ dialCode }) => dialCode === previous)
        ? previous
        : defaultDialCode;
    select.replaceChildren(
      ...options.map(({ dialCode, label }) => {
        const option = this.ownerDocument.createElement("option");
        option.value = dialCode;
        option.defaultSelected = dialCode === defaultDialCode;
        option.textContent = label ? `${dialCode} ${label}` : dialCode;
        return option;
      }),
    );
    select.value = selected;
    select.disabled = this.dialCodeDisabled;
    this.updatePhoneForDialCode(controls, previous !== "" && previous !== selected);
  }

  private updatePhoneForDialCode(controls: LoginControls, clearCode: boolean) {
    const { phone, code } = controls.fields;
    const pattern = phonePattern(controls.dialCode.value);
    if (phone.item.getAttribute("pattern") !== pattern) phone.item.setAttribute("pattern", pattern);
    // 区号改变后，原验证码不再对应当前本地号码。
    if (clearCode && !String(phone.input.value).startsWith("+")) {
      code.input.value = "";
      controls.form.clearValidate();
    }
  }

  private onFieldInteraction = (event: Event) => {
    const { controls } = this;
    if (!controls || this.disabled || this.loading) return;
    const { fields, form } = controls;
    const name = fieldNames.find(
      (key) => fields[key].input === event.target && !fields[key].item.hidden,
    );
    if (!name) return;

    const errors = form.validationErrors;
    if (event.type === "focusout") {
      if (!errors[name]) form.validateFieldSync(name);
    } else {
      const names = errors[name] ? [name] : [];
      if (name === "password" && !fields.confirmation.item.hidden && errors.confirmation)
        names.push("confirmation");
      if (names.length) form.validateFieldSync(names);
    }
  };

  private sendVerificationCode(controls: LoginControls) {
    const { mode } = this;
    if (mode === "email" || this.loading || this.sendCodeRemaining > 0) return;
    const name = mode === "phone" ? "phone" : "email";
    const recipient = controls.fields[name].input;
    if (recipient.isDisabled()) return;
    if (!controls.form.validateFieldSync(name).result) {
      recipient.focus();
      return;
    }
    const address = String(recipient.value).trim();
    const detail: LoginSendCodeDetail = {
      params:
        mode === "phone"
          ? phoneRequestParams(address, controls.dialCode.value)
          : { email: address, purpose: mode },
    };
    this.sendCodeDeadline = Date.now() + 60_000;
    clearTimeout(this.sendCodeTimer);
    this.tickSendCodeCountdown();
    this.emit("send-code", { detail });
  }

  private getSubmitPayload(
    mode: LoginMode,
    data: Record<string, string>,
    dialCode: string,
  ): LoginSubmitDetail {
    const { email, password, phone, code } = data;
    switch (mode) {
      case "phone":
        return {
          action: "phone-login",
          params: { ...phoneRequestParams(phone, dialCode), code },
        };
      case "forgot-password":
        return { action: "reset-password", params: { email: email.trim(), code, password } };
      case "register":
        return { action: "register", params: { email: email.trim(), code, password } };
      default:
        return { action: "login", params: { email: email.trim(), password } };
    }
  }

  private onSubmit = (event: SubmitEvent) => {
    event.preventDefault();
    event.stopImmediatePropagation();
    const { controls, mode } = this;
    if (!controls || !this.isConnected || this.disabled || this.loading) return;
    // 程序在同一帧切换表单并提交时，需要校验实际生效的字段和协议。
    const modeChanged = controls.nativeForm.dataset.mode !== mode;
    if (modeChanged) this.updateView(controls);
    if (
      modeChanged ||
      this._changedProperties.has("show-terms") ||
      this._changedProperties.has("show-privacy")
    )
      this.updateAgreements(controls.agreements);
    const fields = fieldNames.filter((name) => !controls.fields[name].item.hidden);
    const { result, errors } = controls.form.validateFieldSync(fields);
    const { checkbox, row } = controls.agreements;
    const missingConsent = !row.hidden && !checkbox.checked;
    if (missingConsent) this.onAgreementInvalid();
    if (!result) {
      const firstInvalid = fields.find((name) => errors[name]);
      if (firstInvalid) controls.fields[firstInvalid].input.focus();
      return;
    }
    if (missingConsent) {
      checkbox.focus();
      return;
    }
    const data = controls.form.getData();
    this.emit("submit", { detail: this.getSubmitPayload(mode, data, controls.dialCode.value) });
  };
}

declare global {
  interface HTMLElementTagNameMap {
    "l-login": Login;
  }
}