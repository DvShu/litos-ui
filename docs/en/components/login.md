# Login

`l-login` 提供邮箱密码登录、手机验证码登录、找回密码和注册表单。认证、验证码发送、密码重置和注册由应用处理。

## 引入与注册

```js
import "litos-ui/styles/vars.css";
import {
  Button,
  Checkbox,
  EyeOffOutlineIcon,
  EyeOutlineIcon,
  Form,
  FormItem,
  Input,
  LoadingIcon,
  Login,
  MailOutlineIcon,
  MobileOutlineIcon,
  regist,
} from "litos-ui";

regist([
  FormItem,
  Form,
  Input,
  Button,
  Checkbox,
  EyeOutlineIcon,
  EyeOffOutlineIcon,
  LoadingIcon,
  MailOutlineIcon,
  MobileOutlineIcon,
  Login,
]);
```

也可用 `import "litos-ui/login"` 按需注册 Login 及其表单和图标组件。SSR 应用请在客户端加载。浏览器需支持 `ElementInternals`，iOS 和 iPadOS 需为 16.4 或更新版本。

## 基础用法

用 `logo-src` 设置顶部 Logo，用 `image-src` 设置右侧图片。右图支持 PNG、JPG 和 GIF，组件宽度达到 `38rem` 时显示。

传入 `description="Sign in with your work account."` 可在标题下显示说明。

演示邮箱为 `demo@example.com`，密码为 `demo123`。手机登录使用 `+12025550142`。手机和邮箱演示的验证码均为 `123456`，发码、重置密码和注册均为模拟操作。

<script setup>
import { nextTick, onMounted, onUnmounted, ref } from "vue";
import { withBase } from "vitepress";
import LoginDemoFullscreen from "../../.vitepress/theme/LoginDemoFullscreen.vue";
import { bindLoginDemoAuth } from "../../.vitepress/theme/login-demo-auth";
import { bindLoginDemoLanguage, loginDemoCopy } from "../../.vitepress/theme/login-demo-language";
import { bindLoginDemoLayout } from "../../.vitepress/theme/login-demo-layout";

const example = ref(null);
const layoutExample = ref(null);
const errorExample = ref(null);
const locale = ref("en");
const demoStatus = ref(null);
const events = new AbortController();
let demo;

onMounted(async () => {
  await nextTick();
  if (events.signal.aborted) return;
  bindLoginDemoLayout(layoutExample.value, withBase("/login-illustration.jpg"), events.signal);
  const errorDemo = errorExample.value?.querySelector("l-login");
  errorDemo?.addEventListener("submit", () => {
    errorDemo.setAttribute("error-text", "This account is temporarily unavailable. Contact your administrator.");
  }, { signal: events.signal });
  demo = example.value?.querySelector("l-login");
  if (!demo) return;
  demo.setAttribute("image-src", withBase("/login-illustration.jpg"));
  demo.setAttribute("logo-src", withBase("/logo.svg"));
  bindLoginDemoLanguage(demo, (value) => { locale.value = value; }, events.signal);
  demo.addEventListener("agreement-click", ({ detail }) => {
    if (detail?.type === "privacy") {
      window.open("https://hwgai.tech/privacy?returnTo=/login", "_blank", "noopener,noreferrer");
    }
  }, { signal: events.signal });
  bindLoginDemoAuth(demo, (status) => { demoStatus.value = status; }, events.signal);
});

onUnmounted(() => {
  events.abort();
  demo?.reset();
});
</script>

<ClientOnly>
<LoginDemoFullscreen label="Login demo" enter-label="Fullscreen" exit-label="Exit fullscreen">
<div ref="example">
<l-code-preview>
<textarea lang="html">
  <l-login locale="en" logo-alt="LitosUI" show-terms show-privacy terms-url="https://hwgai.tech/terms?returnTo=/login">
    <div slot="language" class="login-demo-language" role="group" aria-label="Sign-in language">
      <button type="button" value="en" lang="en" aria-pressed="true">EN</button>
      <button type="button" value="zh-CN" lang="zh-CN" aria-pressed="false">中文</button>
    </div>
  </l-login>
</textarea>
<div class="source"><textarea lang="html">
  <l-login locale="en" logo-src="/images/logo.svg" logo-alt="Your brand" image-src="/images/login.jpg" show-terms show-privacy terms-url="/terms?returnTo=/login">
    <div slot="language" role="group" aria-label="Sign-in language">
      <button type="button" value="en" lang="en" aria-pressed="true">EN</button>
      <button type="button" value="zh-CN" lang="zh-CN" aria-pressed="false">中文</button>
    </div>
  </l-login>
</textarea><textarea lang="js">
const login = document.querySelector("l-login");
login.addEventListener("agreement-click", ({ detail }) => {
  if (detail.type === "privacy") {
    window.open("/privacy?returnTo=/login", "_blank", "noopener,noreferrer");
  }
});
const languages = login.querySelectorAll('[slot="language"] button');
for (const button of languages) {
  button.addEventListener("click", () => {
    login.setAttribute("locale", button.value);
    for (const option of languages) option.setAttribute("aria-pressed", String(option === button));
  });
}
const getForm = () => (login.view === "login" ? login.loginMethod : login.view);
let currentForm = getForm();
let activeRequest;
const formObserver = new MutationObserver(() => {
  const nextForm = getForm();
  if (nextForm === currentForm) return;
  currentForm = nextForm;
  activeRequest?.abort();
  login.removeAttribute("error-text");
});
formObserver.observe(login, { attributeFilter: ["view", "login-method"] });
async function request(path, params, resetOnSuccess = false) {
  if (login.loading) return;
  const controller = new AbortController();
  const requestedForm = getForm();
  const isCurrentForm = () => requestedForm === getForm() && !controller.signal.aborted;
  currentForm = requestedForm;
  activeRequest = controller;
  login.loading = true;
  login.removeAttribute("error-text");
  try {
    const response = await fetch(path, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(params),
      signal: controller.signal,
    });
    if (!response.ok) throw new Error("Request failed");
    if (resetOnSuccess && isCurrentForm()) login.reset();
  } catch {
    if (isCurrentForm()) {
      login.setAttribute("error-text", "The request failed. Try again later.");
    }
  } finally {
    activeRequest = undefined;
    login.loading = false;
  }
}
const submitPaths = {
  login: "/api/login/email",
  "phone-login": "/api/login/phone",
  register: "/api/register",
  "reset-password": "/api/password-reset",
};
login.addEventListener("submit", ({ detail: { action, params } }) => {
  request(submitPaths[action], params, true);
});
login.addEventListener("send-code", ({ detail: { params } }) => {
  const path = "phone" in params ? "/api/login/send-code" : "/api/email/send-code";
  request(path, params);
});
</textarea></div>
</l-code-preview>
<p role="status" :lang="locale">{{ demoStatus ? loginDemoCopy[locale][demoStatus] : "" }}</p>
</div>
</LoginDemoFullscreen>
</ClientOnly>

Use `show-terms` and `show-privacy` to show the agreements. Set `terms-url` or `privacy-url` to open the corresponding link in a new tab. For links without a valid URL, listen for `agreement-click` and use `detail.type` to open the agreement. Signing in requires consent when agreements are shown. Changing the visible agreements requires fresh consent.

生产环境请使用 HTTPS，由服务端校验账号密码。不要记录或持久化密码，也不要将服务器原始错误消息直接展示给用户。浏览器和密码管理器是否自动填充由其自身决定。

## Browser history

Add `sync-history` to restore the form from the URL’s `view` query parameter. Open Sign up or Forgot password, then use the browser’s Back and Forward buttons. On pages with an application router, set `login.view` from the route.

<ClientOnly>
<l-code-preview>
<textarea lang="html">
  <l-login locale="en" sync-history show-method-switch="false" show-image="false"></l-login>
</textarea>
</l-code-preview>
</ClientOnly>

## 顺序调整

使用 `view` 选择表单，`login-method` 选择登录方式，`show-method-switch="false"` 隐藏方式切换入口。找回密码和注册都需要邮箱、验证码、密码和确认密码。

添加 `reverse` 将插图移到左侧，省略时插图在右侧。使用 `show-image="false"` 或省略 `image-src` 时，表单在登录区域居中。用 `--l-login-background` 设置整个区域的背景，可传入颜色或渐变。

原来的 `direction="left"` 改写为 `reverse`。动态切换时用 `login.toggleAttribute("reverse", enabled)` 传入布尔值。

在演示中切换图片位置，或隐藏图片查看表单居中效果。组件宽度不足 `38rem` 时会自动隐藏图片。

<ClientOnly>
<LoginDemoFullscreen label="Form and image layout demo" enter-label="Fullscreen" exit-label="Exit fullscreen">
<div ref="layoutExample">
<l-code-preview>
<textarea lang="html">
  <l-radio-group gap="16" value="left" aria-label="Image layout" style="flex-wrap: wrap; margin-block-end: .75rem">
    <l-radio value="left">Left</l-radio>
    <l-radio value="right">Right</l-radio>
    <l-radio value="hidden">Hidden</l-radio>
  </l-radio-group>
  <l-login locale="en" reverse show-method-switch="false"></l-login>
</textarea>
<div class="source"><textarea lang="html">
  <l-login locale="en" reverse image-src="/images/login.jpg" show-method-switch="false"></l-login>
  <l-login locale="en" view="register" show-image="false" style="--l-login-background: #f3f6fc"></l-login>
</textarea></div>
</l-code-preview>
</div>
</LoginDemoFullscreen>
</ClientOnly>

## 加载状态

设置 `loading` 后，提交按钮显示加载图标，并保留当前按钮文字。可通过 `loading-text` 自定义加载时的文字，例如 `loading-text="正在验证…"`。

<ClientOnly>
<l-code-preview>
<textarea lang="html">
  <l-login locale="en" show-method-switch="false" loading></l-login>
</textarea>
</l-code-preview>
</ClientOnly>

## 禁用状态

设置 `disabled` 可禁用输入和提交。运行时设置 `login.disabled = false` 可恢复操作。

<ClientOnly>
<l-code-preview>
<textarea lang="html">
  <l-login locale="en" disabled></l-login>
</textarea>
</l-code-preview>
</ClientOnly>

## 自定义错误提示

用 `error-text` 设置提交失败时显示的文案。输入 `demo@example.com` 和任意非空密码，再点击登录查看提示。

<ClientOnly>
<div ref="errorExample">
<l-code-preview>
<textarea lang="html">
  <l-login id="login-with-error" locale="en" show-method-switch="false"></l-login>
</textarea>
<div class="source"><textarea lang="html">
  <l-login id="login-with-error" locale="en" show-method-switch="false"></l-login>
</textarea><textarea lang="js">
  const login = document.querySelector("#login-with-error");
  login.addEventListener("submit", () => {
    login.setAttribute("error-text", "This account is temporarily unavailable. Contact your administrator.");
  });
</textarea></div>
</l-code-preview>
</div>
</ClientOnly>

## API

### Login Attributes

<!-- prettier-ignore -->
| 名称 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `view` | `"login" \| "forgot-password" \| "register"` | `"login"` | 当前显示的表单。 |
| `sync-history` | `boolean` | `false` | Synchronizes the form and browser history through the URL’s `view` query parameter. The component shows sign-in when the parameter is missing or invalid. |
| `login-method` | `"email" \| "phone"` | `"email"` | 登录表单的当前方式。 |
| `show-method-switch` | `"true" \| "false"` | `"true"` | 在登录表单显示邮箱和手机切换入口。 |
| `show-image` | `"true" \| "false"` | `"true"` | 是否允许显示插图层。窄屏仍隐藏插图。 |
| `reverse` | `boolean` | `false` | 属性存在时插图在左侧，省略时在右侧。 |
| `heading` | `string` | 随表单和语言变化 | 表单标题；空值或移除时使用默认文案。 |
| `description` | `string` | 未设置 | 标题下方的纯文字说明。不传、传空白或移除该属性时隐藏。 |
| `locale` | `string` | `zh-CN` | `en`（含 `en-US` 等英文语言标记）使用英文；其余使用中文。 |
| `disabled` | `boolean` | `false` | 属性存在时禁用输入、提交和获取验证码。 |
| `loading` | `boolean` | `false` | 由调用方设置。加载期间输入框只读，提交和获取验证码均不可用。 |
| `loading-text` | `string` | 当前提交按钮文字 | 加载图标旁的文字，支持动态修改。 |
| `error-text` | `string` | 空字符串 | 显示调用方设置的错误文案。设为空白或移除属性可隐藏提示。 |
| `logo-src` | `string` | 未设置 | 顶部 Logo 地址。可用 `setAttribute()` 换图。未设置、清空或加载失败时隐藏 Logo。 |
| `logo-alt` | `string` | 空字符串 | Logo 的替代文本。 |
| `image-src` | `string` | 未设置 | 插图地址，支持 PNG、JPG 和 GIF。可用 `setAttribute()` 换图；未设置、清空或加载失败时仅显示表单。 |
| `image-alt` | `string` | 空字符串 | 插图替代文本；装饰性图片可留空。 |
| `show-terms` | `boolean` | `false` | 属性存在时显示服务协议入口。 |
| `show-privacy` | `boolean` | `false` | 属性存在时显示隐私协议入口。 |
| `terms-url` | `string` | Unset | Terms of Service URL. Accepts HTTP(S) URLs and relative URLs that resolve to HTTP(S). An empty or invalid URL triggers `agreement-click`. |
| `privacy-url` | `string` | Unset | Privacy Policy URL. Accepts HTTP(S) URLs and relative URLs that resolve to HTTP(S). An empty or invalid URL triggers `agreement-click`. |

### Login Properties

<!-- prettier-ignore -->
| 名称 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `view` | `LoginView` | `"login"` | 读取或设置当前表单，同步到 `view`。 |
| `syncHistory` | `boolean` | `false` | Gets or sets browser history synchronization. Reflects to `sync-history`. |
| `loginMethod` | `LoginMethod` | `"email"` | 读取或设置当前登录方式，同步到 `login-method`。 |
| `disabled` | `boolean` | `false` | 读写并同步同名 HTML 属性。 |
| `loading` | `boolean` | `false` | 读写主动加载状态并同步同名 HTML 属性。 |

### Login Events

<!-- prettier-ignore -->
| 名称 | 说明 |
| --- | --- |
| `submit` | 表单校验通过后触发，`detail` 为 `LoginSubmitDetail`，从 `action` 和 `params` 获取业务参数。 |
| `send-code` | 点击获取验证码且联系方式有效时触发，`detail` 为 `LoginSendCodeDetail`，`params` 为 `{ phone }` 或 `{ email, purpose }`。 |
| `agreement-click` | Fires when an agreement link has no valid URL. The event bubbles and crosses Shadow DOM boundaries. `event.detail` is a `LoginAgreementClickDetail` with `type` set to `terms` or `privacy`. |

提交事件的 `action` 与参数如下。验证码是字符串，确认密码仅用于组件内校验。

<!-- prettier-ignore -->
| `action` | 操作 | `params` |
| --- | --- | --- |
| `login` | 邮箱登录 | `{ username, password }`，其中 `username` 是邮箱。 |
| `phone-login` | 手机登录 | `{ phone, code }` |
| `register` | 注册 | `{ email, code, password }` |
| `reset-password` | 重置密码 | `{ email, code, password }`，其中 `password` 是新密码。 |

发送邮箱验证码时，`purpose` 为 `forgot-password` 或 `register`。

两种事件均可冒泡并穿过 Shadow DOM。调用方负责发起请求、处理结果，可通过 `login.loading`、`error-text` 和 `login.reset()` 更新界面。

原来的认证和发码回调改用这两个事件，业务成功后的跳转等操作在应用处理请求结果时执行。事件类型可从总入口或 `litos-ui/login` 导入。

### Login Methods

<!-- prettier-ignore -->
| 名称 | 说明 |
| --- | --- |
| `reset()` | 清空输入值和校验提示，取消协议勾选并隐藏密码。 |

### Login Slots

<!-- prettier-ignore -->
| 名称 | 说明 |
| --- | --- |
| `brand` | 自定义品牌内容，优先于 `logo-src` 显示。 |
| `language` | 顶栏右侧的语言切换控件。由应用通过 `locale` 更新组件语言。 |
| `footer` | 表单底部内容，可放置忘记密码或注册链接。 |

### CSS Variables

<!-- prettier-ignore -->
| 名称 | 默认值 | 说明 |
| --- | --- | --- |
| `--l-login-max-width` | `26rem` | 表单最大宽度。 |
| `--l-login-padding` | `clamp(1rem, 4cqi, 2rem)` | 表单内边距。 |
| `--l-login-min-height` | 双栏 `30rem`，单栏随内容 | 登录区域最小高度，整页布局可设为 `100dvh`。 |
| `--l-login-background` | `var(--l-fill-secondary-color, #f5f5f5)` | 整个登录区域的背景，支持颜色和渐变。 |
| `--l-form-control-height` | `40px` | Controls the input and form button height, with a minimum of `3rem`. Login method buttons have a separate `2.5rem` minimum height. |
| `--l-login-method-text-color` | Automatic contrast | Overrides the selected method’s text and icon color. |

### CSS Parts

`form`、`header`、`heading`、`description`、`logo`、`method-switch`、`username`（邮箱）、`password`、`phone`、`code`、`confirmation`、`send-code`、`reveal`、`agreements`、`terms-link`、`privacy-link`、`submit`、`error`、`visual`、`image`。插图默认以 `object-fit: cover` 填满图片区域，可通过 `::part(image)` 调整裁剪方式。