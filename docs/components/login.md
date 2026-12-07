# Login 登录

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

传入 `description="请使用企业账号登录。"` 可在标题下显示说明。

演示邮箱为 `demo@example.com`，密码为 `demo123`。手机登录可选择美国 `+1` 后输入 `2025550142`。手机和邮箱演示的验证码均为 `123456`，发码、重置密码和注册均为模拟操作。

手机号区号可选中国大陆 `+86`（默认）、中国香港 `+852`、马来西亚 `+60`、新加坡 `+65` 和美国 `+1`。

<script setup>
import { nextTick, onMounted, onUnmounted, ref } from "vue";
import { withBase } from "vitepress";
import LoginDemoFullscreen from "../.vitepress/theme/LoginDemoFullscreen.vue";
import { bindLoginDemoAuth } from "../.vitepress/theme/login-demo-auth";
import { bindLoginDemoLanguage, loginDemoCopy } from "../.vitepress/theme/login-demo-language";
import { bindLoginDemoLayout } from "../.vitepress/theme/login-demo-layout";

const example = ref(null);
const layoutExample = ref(null);
const dialCodeExample = ref(null);
const errorExample = ref(null);
const locale = ref("zh-CN");
const demoStatus = ref(null);
const events = new AbortController();
let demo;

onMounted(async () => {
  await nextTick();
  if (events.signal.aborted) return;
  bindLoginDemoLayout(layoutExample.value, withBase("/login-illustration.jpg"), events.signal);
  const dialCodeDemo = dialCodeExample.value?.querySelector("l-login");
  if (dialCodeDemo) {
    dialCodeDemo.dialCodeOptions = [
      { dialCode: "+86", label: "中国大陆" },
      { dialCode: "+852", label: "香港" },
    ];
  }
  const errorDemo = errorExample.value?.querySelector("l-login");
  errorDemo?.addEventListener("submit", () => {
    errorDemo.setAttribute("error-text", "此账号暂时无法登录，请联系管理员。");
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
<LoginDemoFullscreen label="登录演示" enter-label="全屏" exit-label="退出全屏">
<div ref="example">
<l-code-preview>
<textarea lang="html">
  <l-login logo-alt="LitosUI" show-terms show-privacy terms-url="https://hwgai.tech/terms?returnTo=/login">
    <div slot="language" class="login-demo-language" role="group" aria-label="登录语言">
      <button type="button" value="en" lang="en" aria-pressed="false">EN</button>
      <button type="button" value="zh-CN" lang="zh-CN" aria-pressed="true">中文</button>
    </div>
  </l-login>
</textarea>
<div class="source"><textarea lang="html">
  <l-login logo-src="/images/logo.svg" logo-alt="品牌名称" image-src="/images/login.jpg" show-terms show-privacy terms-url="/terms?returnTo=/login">
    <div slot="language" role="group" aria-label="登录语言">
      <button type="button" value="en" lang="en" aria-pressed="false">EN</button>
      <button type="button" value="zh-CN" lang="zh-CN" aria-pressed="true">中文</button>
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
      login.setAttribute("error-text", "操作失败，请稍后重试。");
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

用 `show-terms` 和 `show-privacy` 控制协议是否显示。设置 `terms-url` 或 `privacy-url` 后，对应链接会在新标签页打开。没有有效地址时，应用可监听 `agreement-click` 并根据 `detail.type` 打开对应协议。显示协议时需勾选同意才能登录，切换显示项后需重新勾选。

登录表单通过 `autocomplete="off"` 请求关闭自动填充，部分浏览器或密码管理器仍可能填入已保存的凭据。

生产环境请使用 HTTPS，由服务端校验账号密码。不要记录或持久化密码，也不要将服务器原始错误消息直接展示给用户。

## 浏览器历史

添加 `sync-history`，组件会根据 URL 的 `view` 参数显示表单。点击「前往注册」或「忘记密码」后，可以用浏览器前进和后退切换。独立登录页可开启此属性，已有应用路由的页面可直接用路由更新 `login.view`。

<ClientOnly>
<l-code-preview>
<textarea lang="html">
  <l-login sync-history show-method-switch="false" show-image="false"></l-login>
</textarea>
</l-code-preview>
</ClientOnly>

## 顺序调整

使用 `view` 选择表单，`login-method` 选择登录方式，`show-method-switch="false"` 隐藏方式切换入口。找回密码和注册都需要邮箱、验证码、密码和确认密码。

添加 `reverse` 将插图移到左侧，省略时插图在右侧。使用 `show-image="false"` 或省略 `image-src` 时，表单在登录区域居中。用 `--l-login-background` 设置整个区域的背景，可传入颜色或渐变。

原来的 `direction="left"` 改写为 `reverse`。动态切换时用 `login.toggleAttribute("reverse", enabled)` 传入布尔值。

在演示中切换图片位置，或隐藏图片查看表单居中效果。组件宽度不足 `38rem` 时会自动隐藏图片。

<ClientOnly>
<LoginDemoFullscreen label="表单与图片布局演示" enter-label="全屏" exit-label="退出全屏">
<div ref="layoutExample">
<l-code-preview>
<textarea lang="html">
  <l-radio-group gap="16" value="left" aria-label="图片布局" style="flex-wrap: wrap; margin-block-end: .75rem">
    <l-radio value="left">左侧</l-radio>
    <l-radio value="right">右侧</l-radio>
    <l-radio value="hidden">隐藏</l-radio>
  </l-radio-group>
  <l-login reverse show-method-switch="false"></l-login>
</textarea>
<div class="source"><textarea lang="html">
  <l-login reverse image-src="/images/login.jpg" show-method-switch="false"></l-login>
  <l-login view="register" show-image="false" style="--l-login-background: #f3f6fc"></l-login>
</textarea></div>
</l-code-preview>
</div>
</LoginDemoFullscreen>
</ClientOnly>

## 隐藏注册和找回密码入口

用 `allow-register="false"` 隐藏「前往注册」，用 `allow-forgot-password="false"` 隐藏「忘记密码」。仍可通过 `view` 选择表单。

<ClientOnly>
<l-code-preview>
<textarea lang="html">
  <l-login
    allow-register="false"
    allow-forgot-password="false"
    show-image="false"
  ></l-login>
</textarea>
</l-code-preview>
</ClientOnly>

## 配置手机号区号

把区号数组赋给 `login.dialCodeOptions`。用 `default-dial-code` 设置默认区号，用 `allow-dial-code-select="false"` 将区号固定为默认值。

<ClientOnly>
<div ref="dialCodeExample">
<l-code-preview>
<textarea lang="html">
  <l-login
    id="login-dial-codes"
    login-method="phone"
    show-method-switch="false"
    show-image="false"
    default-dial-code="+852"
  ></l-login>
</textarea>
<div class="source"><textarea lang="html">
  <l-login id="login-dial-codes" login-method="phone" default-dial-code="+852"></l-login>
</textarea><textarea lang="js">
  const login = document.querySelector("#login-dial-codes");
  login.dialCodeOptions = [
    { dialCode: "+86", label: "中国大陆" },
    { dialCode: "+852", label: "香港" },
  ];
</textarea></div>
</l-code-preview>
</div>
</ClientOnly>

## 加载状态

设置 `loading` 后，提交按钮显示加载图标，并保留当前按钮文字。可通过 `loading-text` 自定义加载时的文字，例如 `loading-text="正在验证…"`。

<ClientOnly>
<l-code-preview>
<textarea lang="html">
  <l-login show-method-switch="false" loading></l-login>
</textarea>
</l-code-preview>
</ClientOnly>

## 禁用状态

设置 `disabled` 可禁用输入和提交。运行时设置 `login.disabled = false` 可恢复操作。

<ClientOnly>
<l-code-preview>
<textarea lang="html">
  <l-login heading="暂停登录" disabled></l-login>
</textarea>
</l-code-preview>
</ClientOnly>

## 自定义错误提示

邮箱、手机号和验证码格式有误时，会在对应字段显示提示。可用 `error-text` 显示业务失败提示，输入 `demo@example.com` 和任意非空密码，再点击登录体验。

<ClientOnly>
<div ref="errorExample">
<l-code-preview>
<textarea lang="html">
  <l-login id="login-with-error" show-method-switch="false"></l-login>
</textarea>
<div class="source"><textarea lang="html">
  <l-login id="login-with-error" show-method-switch="false"></l-login>
</textarea><textarea lang="js">
  const login = document.querySelector("#login-with-error");
  login.addEventListener("submit", () => {
    login.setAttribute("error-text", "此账号暂时无法登录，请联系管理员。");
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
| `sync-history` | `boolean` | `false` | 属性存在时，通过 URL 的 `view` 参数同步表单和浏览器历史。没有有效的 `view` 参数时显示登录表单。 |
| `login-method` | `"email" \| "phone"` | `"email"` | 登录表单的当前方式。 |
| `default-dial-code` | `string` | `"+86"` | 默认区号，列表中无匹配时使用首项。运行时修改会切换到新默认项。 |
| `allow-dial-code-select` | `"true" \| "false"` | `"true"` | 设为 `"false"` 时禁用区号下拉框，本地号码使用默认区号。 |
| `show-method-switch` | `"true" \| "false"` | `"true"` | 在登录表单显示邮箱和手机切换入口。 |
| `allow-register` | `"true" \| "false"` | `"true"` | 在邮箱登录表单显示「前往注册」。 |
| `allow-forgot-password` | `"true" \| "false"` | `"true"` | 在邮箱登录表单显示「忘记密码」。 |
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
| `terms-url` | `string` | 空 | 服务协议地址，支持 HTTP(S) 和可解析为 HTTP(S) 的相对地址。留空或无效时触发 `agreement-click`。 |
| `privacy-url` | `string` | 空 | 隐私协议地址，支持 HTTP(S) 和可解析为 HTTP(S) 的相对地址。留空或无效时触发 `agreement-click`。 |

### Login Properties

<!-- prettier-ignore -->
| 名称 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `view` | `LoginView` | `"login"` | 读取或设置当前表单，同步到 `view`。 |
| `syncHistory` | `boolean` | `false` | 读写浏览器历史同步状态，并反映到 `sync-history`。 |
| `loginMethod` | `LoginMethod` | `"email"` | 读取或设置当前登录方式，同步到 `login-method`。 |
| `defaultDialCode` | `string` | `"+86"` | 读写默认区号，同步到 `default-dial-code`。写入 `null` 或 `undefined` 可移除该属性。 |
| `allowDialCodeSelect` | `boolean` | `true` | 读写是否允许选择区号，同步到 `allow-dial-code-select`。 |
| `dialCodeOptions` | `readonly LoginDialCodeOption[]` | 内置五个区号 | 直接赋数组替换列表，读取时返回副本。写入 `null`、`undefined` 或没有有效选项的数组可恢复内置列表。若仍包含当前选项且允许切换，则保留当前区号。 |
| `disabled` | `boolean` | `false` | 读写并同步同名 HTML 属性。 |
| `loading` | `boolean` | `false` | 读写主动加载状态并同步同名 HTML 属性。 |

`LoginDialCodeOption` 接受 `{ dialCode: string, label?: string }`。区号可带 `+`，首位为 1–9，共 1–3 位数字。重复区号保留首项，`label` 省略时仅显示区号。

### Login Events

<!-- prettier-ignore -->
| 名称 | 说明 |
| --- | --- |
| `submit` | 表单校验通过后触发，`detail` 为 `LoginSubmitDetail`，从 `action` 和 `params` 获取业务参数。 |
| `send-code` | 点击获取验证码且联系方式有效时触发，`detail` 为 `LoginSendCodeDetail`，`params` 为 `{ phone, dialCode? }` 或 `{ email, purpose }`。 |
| `agreement-click` | 点击未配置有效地址的协议入口时触发，可冒泡并穿过 Shadow DOM。`event.detail` 为 `LoginAgreementClickDetail`，其中 `type` 是 `terms` 或 `privacy`。 |

提交事件的 `action` 与参数如下。验证码须为 6 位数字，以字符串提交并保留前导零。确认密码仅用于组件内校验。

<!-- prettier-ignore -->
| `action` | 操作 | `params` |
| --- | --- | --- |
| `login` | 邮箱登录 | `{ username, password }`，其中 `username` 是邮箱。 |
| `phone-login` | 手机登录 | `{ phone, dialCode?, code }` |
| `register` | 注册 | `{ email, code, password }` |
| `reset-password` | 重置密码 | `{ email, code, password }`，其中 `password` 是新密码。 |

发送邮箱验证码时，`purpose` 为 `forgot-password` 或 `register`。

手机发码和登录时，本地号码放在 `params.phone`，所选区号单独放在 `params.dialCode`。例如选择 `+1` 后输入 `2025550142`，会得到 `{ phone: "2025550142", dialCode: "+1" }`。马来西亚本地号码开头的 `0` 会去掉。直接输入带 `+` 的完整号码时，`phone` 保留完整号码，`dialCode` 省略。

两种事件均可冒泡并穿过 Shadow DOM。调用方负责发起请求、处理结果，可通过 `login.loading`、`error-text` 和 `login.reset()` 更新界面。

原来的认证和发码回调改用这两个事件，业务成功后的跳转等操作在应用处理请求结果时执行。事件类型可从总入口或 `litos-ui/login` 导入。

### Login Methods

<!-- prettier-ignore -->
| 名称 | 说明 |
| --- | --- |
| `reset()` | 清空输入值和校验提示，恢复默认区号，取消协议勾选并隐藏密码。 |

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
| `--l-form-control-height` | `40px` | 控制输入框和表单按钮高度，最小为 `3rem`。登录方式切换按钮使用独立的 `2.5rem` 最小高度。 |
| `--l-login-method-text-color` | `#fff` | 覆盖选中项的文字和图标颜色。 |

### CSS Parts

`form`、`header`、`heading`、`description`、`logo`、`method-switch`、`username`（邮箱）、`password`、`phone`、`dial-code`（电话区号）、`code`、`confirmation`、`send-code`、`reveal`、`agreements`、`terms-link`、`privacy-link`、`submit`、`error`、`visual`、`image`。插图默认以 `object-fit: cover` 填满图片区域，可通过 `::part(image)` 调整裁剪方式。