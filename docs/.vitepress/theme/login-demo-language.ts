export const loginDemoCopy = {
  "zh-CN": {
    language: "登录语言",
    success: "演示登录成功。",
    codeSent: "演示验证码已发送。",
    registered: "演示注册成功。",
    resetDone: "演示密码已重置。",
    submitFailed: "请检查演示账号、密码或验证码。",
    codeFailed: "请检查演示手机号。",
  },
  en: {
    language: "Sign-in language",
    success: "Demo sign-in succeeded.",
    codeSent: "Demo verification code sent.",
    registered: "Demo registration succeeded.",
    resetDone: "Demo password reset succeeded.",
    submitFailed: "Check the demo account, password, or verification code.",
    codeFailed: "Check the demo phone number.",
  },
};

export function bindLoginDemoLanguage(
  demo: HTMLElement,
  onChange: (locale: keyof typeof loginDemoCopy) => void,
  signal: AbortSignal,
) {
  const group = demo.querySelector('[slot="language"]');
  if (!group) return;

  const buttons = group.querySelectorAll("button");
  for (const button of buttons) {
    const locale = button.value;
    if (locale !== "en" && locale !== "zh-CN") continue;
    button.addEventListener(
      "click",
      () => {
        const copy = loginDemoCopy[locale];
        demo.setAttribute("locale", locale);
        group.setAttribute("aria-label", copy.language);
        group.setAttribute("lang", locale);
        for (const option of buttons)
          option.setAttribute("aria-pressed", String(option === button));
        onChange(locale);
      },
      { signal },
    );
  }
}