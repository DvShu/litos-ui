import BaseComponent from "../base";
import css from "./index.less?inline";

export interface LoginCredentials {
  username: string;
  password: string;
}

export type LoginAuthenticate = (
  credentials: LoginCredentials,
  signal: AbortSignal,
) => void | Promise<void>;

const messages = {
  zh: {
    heading: "登录",
    username: "账号",
    password: "密码",
    reveal: "显示密码",
    submit: "登录",
    pending: "登录中…",
    error: "登录失败，请检查账号和密码后重试。",
  },
  en: {
    heading: "Sign in",
    username: "Username",
    password: "Password",
    reveal: "Show password",
    submit: "Sign in",
    pending: "Signing in…",
    error: "Sign-in failed. Check your username and password and try again.",
  },
};

interface LoginState {
  reveal: boolean;
  failed: boolean;
}

export default class Login extends BaseComponent<LoginState> {
  static baseName = "login";
  protected version = 2;
  protected _state: LoginState = { reveal: false, failed: false };

  private handler?: LoginAuthenticate;
  private attempt?: AbortController;
  private controls?: {
    form: HTMLFormElement;
    username: HTMLInputElement;
    password: HTMLInputElement;
    reveal: HTMLButtonElement;
    submit: HTMLButtonElement;
    heading: HTMLElement;
    usernameLabel: HTMLElement;
    passwordLabel: HTMLElement;
    error: HTMLElement;
  };

  static get observedAttributes() {
    return ["heading", "locale", "disabled", "error-text"];
  }

  get disabled(): boolean {
    return this.hasAttribute("disabled");
  }

  set disabled(value: boolean) {
    this.toggleAttribute("disabled", Boolean(value));
  }

  get authenticate(): LoginAuthenticate | undefined {
    return this.handler;
  }

  set authenticate(value: LoginAuthenticate | undefined) {
    this.handler = typeof value === "function" ? value : undefined;
    this.sync();
  }

  render_v2() {
    return {
      style: css,
      template: `
        <form part="form" method="post" aria-labelledby="login-heading">
          <header part="header">
            <h2 id="login-heading" part="heading"></h2>
          </header>
          <div class="field">
            <label for="login-username"></label>
            <input id="login-username" part="username" name="username" type="text"
              autocomplete="username" autocorrect="off" autocapitalize="none" spellcheck="false"
              enterkeyhint="next" required>
          </div>
          <div class="field">
            <label for="login-password"></label>
            <input id="login-password" part="password" name="password" type="password"
              autocomplete="current-password" autocorrect="off" autocapitalize="none"
              spellcheck="false" enterkeyhint="go" required>
            <button class="reveal" part="reveal" type="button" aria-controls="login-password" aria-pressed="false"></button>
          </div>
          <button class="submit" part="submit" type="submit" disabled></button>
          <div class="error" part="error" role="alert"></div>
          <slot name="footer"></slot>
        </form>`,
    };
  }

  afterInit() {
    const root = this.root;
    this.controls = {
      form: root.querySelector("form")!,
      username: root.querySelector<HTMLInputElement>("#login-username")!,
      password: root.querySelector<HTMLInputElement>("#login-password")!,
      reveal: root.querySelector<HTMLButtonElement>(".reveal")!,
      submit: root.querySelector<HTMLButtonElement>(".submit")!,
      heading: root.querySelector<HTMLElement>("#login-heading")!,
      usernameLabel: root.querySelector<HTMLElement>('[for="login-username"]')!,
      passwordLabel: root.querySelector<HTMLElement>('[for="login-password"]')!,
      error: root.querySelector<HTMLElement>(".error")!,
    };
    this.controls.form.addEventListener("submit", this.onSubmit);
    this.controls.form.addEventListener("input", this.clearError);
    this.controls.reveal.addEventListener("click", this.togglePassword);
    if (Object.hasOwn(this, "authenticate")) {
      const handler = this.authenticate;
      Reflect.deleteProperty(this, "authenticate");
      this.authenticate = handler;
    }
    this.sync();
  }

  protected updateDOM() {
    this.sync();
  }

  beforeDestroy() {
    const controls = this.controls;
    controls?.form.removeEventListener("submit", this.onSubmit);
    controls?.form.removeEventListener("input", this.clearError);
    controls?.reveal.removeEventListener("click", this.togglePassword);
    this.reset();
    this.controls = undefined;
  }

  /** Clear both fields and cancel the current authentication attempt. */
  reset(): void {
    const attempt = this.attempt;
    this.attempt = undefined;
    this._state = { reveal: false, failed: false };
    if (this.controls) {
      this.controls.username.value = "";
      this.controls.password.value = "";
      this.sync();
    }
    attempt?.abort();
  }

  private sync() {
    const controls = this.controls;
    if (!controls) return;
    const lang = this.getAttribute("locale")?.toLowerCase().startsWith("en") ? "en" : "zh";
    const text = messages[lang];
    const pending = Boolean(this.attempt);
    const locked = this.disabled || pending;
    const setText = (node: HTMLElement, value: string) => {
      if (node.textContent !== value) node.textContent = value;
    };
    controls.form.lang = lang === "en" ? "en" : "zh-CN";
    setText(controls.heading, this.getAttribute("heading")?.trim() || text.heading);
    setText(controls.usernameLabel, text.username);
    setText(controls.passwordLabel, text.password);
    setText(controls.reveal, text.reveal);
    setText(controls.submit, pending ? text.pending : text.submit);
    controls.form.setAttribute("aria-busy", String(pending));
    controls.username.disabled = this.disabled;
    controls.password.disabled = this.disabled;
    controls.username.readOnly = pending;
    controls.password.readOnly = pending;
    controls.reveal.disabled = locked;
    controls.submit.disabled = this.disabled || !this.handler;
    if (pending) controls.submit.setAttribute("aria-disabled", "true");
    else controls.submit.removeAttribute("aria-disabled");
    controls.reveal.setAttribute("aria-pressed", String(this._state.reveal));
    const type = this._state.reveal ? "text" : "password";
    if (controls.password.type !== type) controls.password.type = type;
    setText(
      controls.error,
      this._state.failed ? this.getAttribute("error-text")?.trim() || text.error : "",
    );
  }

  private clearError = () => {
    if (!this._state.failed) return;
    this._state.failed = false;
    this.sync();
  };

  private togglePassword = () => {
    if (this.disabled || this.attempt) return;
    this._state.reveal = !this._state.reveal;
    this.sync();
  };

  private onSubmit = async (event: SubmitEvent) => {
    event.preventDefault();
    const { controls, handler } = this;
    if (!controls || !handler || !this.isConnected || this.disabled || this.attempt) return;
    if (!controls.form.reportValidity()) return;

    const attempt = new AbortController();
    this.attempt = attempt;
    this._state.failed = false;
    this.sync();
    let succeeded = false;
    try {
      await handler(
        { username: controls.username.value, password: controls.password.value },
        attempt.signal,
      );
      succeeded = true;
    } catch {
      // Authentication errors may contain sensitive data. Display only application-configured text.
    }
    if (this.attempt !== attempt) return;
    this.attempt = undefined;
    if (succeeded) {
      controls.password.value = "";
      this._state.reveal = false;
    } else {
      this._state.failed = true;
    }
    this.sync();
    if (succeeded) this.emit("login-success");
  };
}

declare global {
  interface HTMLElementTagNameMap {
    "l-login": Login;
  }
}