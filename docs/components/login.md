# Login 登录

`l-login` 提供邮箱密码登录、手机验证码登录、注册和找回密码表单。通过组件事件将表单数据交给应用的认证接口。

## 引入与注册

```js
import "litos-ui/styles/vars.css";
import "litos-ui/login";
```

SSR 应用在客户端导入。浏览器需支持 `ElementInternals`，iOS 和 iPadOS 需为 16.4 或更新版本。

## 基础用法

放入 `<l-login></l-login>` 即可显示登录表单。用 `logo-src` 设置 Logo，用 `image-src` 添加插图。

邮箱演示使用 `demo@example.com` 和密码 `demo1234`。手机演示请选择美国 `+1` 并输入 `2025550142`，验证码为 `123456`。点击「获取验证码」后可体验 60 秒倒计时。

<script setup>
import { nextTick, onMounted, onUnmounted, ref } from "vue";
import { withBase } from "vitepress";
import LoginDemoFullscreen from "../.vitepress/theme/LoginDemoFullscreen.vue";
import { bindLoginDemoAuth } from "../.vitepress/theme/login-demo-auth";
import { loginDemoCopy } from "../.vitepress/theme/login-demo-language";
import { bindLoginDemoLayout } from "../.vitepress/theme/login-demo-layout";

const example = ref(null);
const languageExample = ref(null);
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
  const languageDemo = languageExample.value?.querySelector("l-login");
  languageDemo?.querySelector('select[slot="language"]')?.addEventListener("change", (event) => {
    languageDemo.setAttribute("locale", event.currentTarget.value);
  }, { signal: events.signal });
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
  demo.addEventListener("locale-change", ({ detail }) => {
    locale.value = detail.locale;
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
  <l-login logo-alt="LitosUI" allow-register="false" allow-forgot-password="false"></l-login>
</textarea>
<div class="source"><textarea lang="html">
  <l-login
    id="account-login"
    logo-src="/images/logo.svg"
    logo-alt="品牌名称"
    image-src="/images/login.jpg"
    allow-register="false"
    allow-forgot-password="false"
  ></l-login>
</textarea>
<textarea lang="js">
const login = document.querySelector("#account-login");
let currentMethod = login.loginMethod;
let activeRequest;
const methodObserver = new MutationObserver(() => {
  const nextMethod = login.loginMethod;
  if (nextMethod === currentMethod) return;
  currentMethod = nextMethod;
  activeRequest?.abort();
  login.removeAttribute("error-text");
});
methodObserver.observe(login, { attributeFilter: ["login-method"] });
async function request(path, params, resetOnSuccess = false) {
  if (login.loading) return;
  const controller = new AbortController();
  const requestedMethod = login.loginMethod;
  const isCurrentMethod = () => requestedMethod === login.loginMethod && !controller.signal.aborted;
  currentMethod = requestedMethod;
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
    if (resetOnSuccess && isCurrentMethod()) login.reset();
  } catch {
    if (isCurrentMethod()) {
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
};
login.addEventListener("submit", ({ detail: { action, params } }) => {
  const path = submitPaths[action];
  if (path) request(path, params, true);
});
login.addEventListener("send-code", ({ detail: { params } }) => {
  request("/api/login/send-code", params);
});
</textarea></div>
</l-code-preview>
<p role="status" :lang="locale">{{ demoStatus ? loginDemoCopy[locale][demoStatus] : "" }}</p>
</div>
</LoginDemoFullscreen>
</ClientOnly>

在演示的「查看源码」中切换 HTML 和 JavaScript。监听 `submit` 提交表单，监听 `send-code` 发送验证码，将示例中的 `/api/` 路径替换为你的接口。认证请求使用 HTTPS。[查看事件参数](#事件)

## 手机号登录与区号

用 `login-method="phone"` 默认显示手机验证码登录，配合 `show-method-switch="false"` 可只显示这一种登录方式。

通过 `login.dialCodeOptions` 替换区号列表，也可用 `default-dial-code` 和 `allow-dial-code-select="false"` 固定区号。

<ClientOnly>
<div ref="dialCodeExample">
<l-code-preview>
<textarea lang="html">
  <l-login
    id="login-dial-codes"
    login-method="phone"
    show-method-switch="false"
    default-dial-code="+852"
  ></l-login>
</textarea>
<div class="source"><textarea lang="html">
  <l-login id="login-dial-codes" login-method="phone" show-method-switch="false" default-dial-code="+852"></l-login>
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

## 插图布局

用 `image-src` 添加插图，配合 `reverse` 将插图移到左侧。用 `show-image="false"` 隐藏插图并让表单居中。

<ClientOnly>
<LoginDemoFullscreen label="插图布局演示" enter-label="全屏" exit-label="退出全屏">
<div ref="layoutExample">
<l-code-preview>
<textarea lang="html">
  <l-radio-group gap="16" value="left" aria-label="图片布局" style="flex-wrap: wrap; margin-block-end: .75rem">
    <l-radio value="left">左侧</l-radio>
    <l-radio value="right">右侧</l-radio>
    <l-radio value="hidden">隐藏</l-radio>
  </l-radio-group>
  <l-login reverse></l-login>
</textarea>
<div class="source"><textarea lang="html">
  <l-login reverse image-src="/images/login.jpg"></l-login>
</textarea></div>
</l-code-preview>
</div>
</LoginDemoFullscreen>
</ClientOnly>

## 语言切换

用 `locale="en"` 设置初始语言。通过 `language` 插槽替换内置切换器，并在自定义控件变化时更新 `locale`。

<ClientOnly>
<div ref="languageExample">
<l-code-preview>
<textarea lang="html">
  <l-login id="custom-language-login">
    <select slot="language" aria-label="登录语言 / Sign-in language">
      <option value="zh-CN" lang="zh-CN">中文</option>
      <option value="en" lang="en">English</option>
    </select>
  </l-login>
</textarea>
</l-code-preview>
</div>
</ClientOnly>

```js
const login = document.querySelector("#custom-language-login");
login.querySelector('select[slot="language"]').addEventListener("change", (event) => {
  login.setAttribute("locale", event.currentTarget.value);
});
```

## 浏览器历史

通过 `sync-history` 将表单同步到 URL 的 `view` 参数，支持浏览器前进和后退。已有应用路由时，可由路由设置 `login.view`。

<ClientOnly>
<l-code-preview>
<textarea lang="html">
  <l-login sync-history></l-login>
</textarea>
</l-code-preview>
</ClientOnly>

## 加载状态

用 `loading` 显示加载状态，可通过 `loading-text` 设置加载文案。

<ClientOnly>
<l-code-preview>
<textarea lang="html">
  <l-login loading loading-text="正在验证…"></l-login>
</textarea>
</l-code-preview>
</ClientOnly>

## 禁用状态

用 `disabled` 禁用操作，设置 `login.disabled = false` 恢复。

<ClientOnly>
<l-code-preview>
<textarea lang="html">
  <l-login heading="暂停登录" disabled></l-login>
</textarea>
</l-code-preview>
</ClientOnly>

## 自定义错误提示

通过 `error-text` 显示服务端请求失败后的提示，并用 `error-duration="5"` 设置 5 秒后自动清除。输入 `demo@example.com` 和任意 8～30 个字符的密码，再提交体验。

<ClientOnly>
<div ref="errorExample">
<l-code-preview>
<textarea lang="html">
  <l-login id="login-with-error" show-method-switch="false" error-duration="5"></l-login>
</textarea>
<div class="source"><textarea lang="html">
  <l-login id="login-with-error" show-method-switch="false" error-duration="5"></l-login>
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

### HTML 属性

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
| `show-image` | `"true" \| "false"` | `"true"` | 控制插图显示。组件宽度达到 `38em` 时才显示，断点按 Login 的字号计算。 |
| `reverse` | `boolean` | `false` | 属性存在时插图在左侧，省略时在右侧。 |
| `heading` | `string` | 随表单和语言变化 | 表单标题；空值或移除时使用默认文案。 |
| `description` | `string` | 未设置 | 标题下方的纯文字说明。不传、传空白或移除该属性时隐藏。 |
| `locale` | `string` | `zh-CN` | `en`（含 `en-US` 等英文语言标记）使用英文；其余使用中文。内置按钮会更新该属性。 |
| `disabled` | `boolean` | `false` | 属性存在时禁用输入、提交和获取验证码。 |
| `loading` | `boolean` | `false` | 由调用方设置。加载期间输入框只读，提交和获取验证码均不可用。 |
| `loading-text` | `string` | 当前提交按钮文字 | 加载图标旁的文字，支持动态修改。 |
| `error-text` | `string` | 空字符串 | 显示调用方设置的错误文案。设为空白或移除属性可隐藏提示。 |
| `error-duration` | `number` | `0` | 错误提示显示的秒数。正数启用自动清除，到期移除 `error-text`。`0` 表示持续显示。更换文案或时长会重新计时。 |
| `logo-src` | `string` | 未设置 | 顶部 Logo 地址。可用 `setAttribute()` 换图。未设置、清空或加载失败时隐藏 Logo。 |
| `logo-alt` | `string` | 空字符串 | Logo 的替代文本。 |
| `image-src` | `string` | 未设置 | 插图地址，支持 PNG、JPG 和 GIF。地址为空或图片加载失败时，表单居中。 |
| `image-alt` | `string` | 空字符串 | 插图替代文本；装饰性图片可留空。 |
| `show-terms` | `boolean` | `false` | 属性存在时显示服务协议入口。 |
| `show-privacy` | `boolean` | `false` | 属性存在时显示隐私协议入口。 |
| `terms-url` | `string` | 空 | 服务协议地址，支持 HTTP(S) 和可解析为 HTTP(S) 的相对地址。留空或无效时触发 `agreement-click`。 |
| `privacy-url` | `string` | 空 | 隐私协议地址，支持 HTTP(S) 和可解析为 HTTP(S) 的相对地址。留空或无效时触发 `agreement-click`。 |

显示的协议改变后，用户需重新勾选。

登录字段会请求关闭自动填充，实际行为取决于浏览器和密码管理器。

### JavaScript 属性

<!-- prettier-ignore -->
| 名称 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `view` | `LoginView` | `"login"` | 读取或设置当前表单，同步到 `view`。 |
| `syncHistory` | `boolean` | `false` | 读写浏览器历史同步状态，并反映到 `sync-history`。 |
| `loginMethod` | `LoginMethod` | `"email"` | 读取或设置当前登录方式，同步到 `login-method`。 |
| `defaultDialCode` | `string` | `"+86"` | 读写默认区号，同步到 `default-dial-code`。写入 `null` 或 `undefined` 可移除该属性。 |
| `allowDialCodeSelect` | `boolean` | `true` | 读写是否允许选择区号，同步到 `allow-dial-code-select`。 |
| `dialCodeOptions` | `readonly LoginDialCodeOption[]` | 中国大陆 `+86`、中国香港 `+852`、马来西亚 `+60`、新加坡 `+65`、美国 `+1` | 赋值替换列表，读取时返回副本。写入 `null`、`undefined` 或没有有效选项的数组可恢复内置列表。允许切换且新列表包含当前区号时，保留当前选项。 |
| `disabled` | `boolean` | `false` | 读写并同步同名 HTML 属性。 |
| `loading` | `boolean` | `false` | 读写主动加载状态并同步同名 HTML 属性。 |

`LoginDialCodeOption` 接受 `{ dialCode: string, label?: string }`。区号可带 `+`，首位为 1–9，共 1–3 位数字。重复区号保留首项，`label` 省略时仅显示区号。

### 事件

<!-- prettier-ignore -->
| 名称 | 说明 |
| --- | --- |
| `submit` | 表单校验通过后触发，`detail` 为 `LoginSubmitDetail`，从 `action` 和 `params` 获取业务参数。 |
| `send-code` | 点击获取验证码且联系方式有效时触发，并开始 60 秒倒计时。`detail` 为 `LoginSendCodeDetail`，`params` 为 `{ phone, dialCode? }` 或 `{ email, purpose }`。 |
| `agreement-click` | 点击未配置有效地址的协议入口时触发。`detail` 为 `LoginAgreementClickDetail`，其中 `type` 是 `terms` 或 `privacy`。 |
| `locale-change` | 用户通过内置切换器更改语言时触发。`detail` 为 `LoginLocaleChangeDetail`，其中 `locale` 是 `zh-CN` 或 `en`。 |

事件可冒泡并穿过 Shadow DOM。事件类型可从 `litos-ui/login` 或总入口导入。

#### 提交参数

<!-- prettier-ignore -->
| `action` | 操作 | `params` |
| --- | --- | --- |
| `login` | 邮箱登录 | `{ username, password }`，其中 `username` 是邮箱。 |
| `phone-login` | 手机登录 | `{ phone, dialCode?, code }` |
| `register` | 注册 | `{ email, code, password }` |
| `reset-password` | 重置密码 | `{ email, code, password }`，其中 `password` 是新密码。 |

密码要求 8～30 个字符，确认密码只校验两次输入是否一致。验证码为 6 位数字，以字符串提交并保留前导零。

#### 发码参数

- 邮箱验证码通过 `purpose` 区分 `forgot-password` 和 `register`。
- 手机本地号码通过 `phone` 发送，区号通过 `dialCode` 单独发送。直接输入带 `+` 的完整号码时，仅发送 `phone`。马来西亚本地号码会去掉开头的 `0`。手机登录也使用此号码格式。

倒计时期间可以填入并提交验证码。切换表单或重置输入时，倒计时继续计时。

### 方法

<!-- prettier-ignore -->
| 名称 | 说明 |
| --- | --- |
| `reset()` | 清空输入值和校验提示，恢复默认区号，取消协议勾选并隐藏密码。 |

### 插槽

<!-- prettier-ignore -->
| 名称 | 说明 |
| --- | --- |
| `brand` | 自定义品牌内容，优先于 `logo-src` 显示。 |
| `language` | 替换顶栏右侧内置的中英文切换器。自定义控件可设置 `locale` 更新文案，移除插槽内容后恢复内置切换器。 |
| `footer` | 表单底部内容，可放置忘记密码或注册链接。 |

### CSS 变量

<!-- prettier-ignore -->
| 名称 | 默认值 | 说明 |
| --- | --- | --- |
| `--l-login-max-width` | `26em` | 表单最大宽度。 |
| `--l-login-padding` | `clamp(1em, 4cqi, 2em)` | 表单内边距。 |
| `--l-login-min-height` | 双栏 `30em`，单栏随内容 | 登录区域最小高度，整页布局可设为 `100dvh`。 |
| `--l-login-background` | `var(--l-fill-secondary-color, #f5f5f5)` | 整个登录区域的背景，支持颜色和渐变。 |
| `--l-form-control-height` | `40px` | 控制输入框和表单按钮高度，最小为 `3em`。登录方式切换按钮使用独立的 `2.5em` 最小高度。 |
| `--l-login-method-text-color` | `#fff` | 覆盖选中项的文字和图标颜色。 |

### CSS Parts

`form`、`header`、`heading`、`description`、`logo`、`language-switch`（内置语言切换器）、`method-switch`、`username`（邮箱）、`password`、`phone`、`dial-code`（电话区号）、`code`、`confirmation`、`send-code`、`reveal`、`agreements`、`terms-link`、`privacy-link`、`submit`、`error`、`visual`、`image`。插图默认以 `object-fit: cover` 填满图片区域，可通过 `::part(image)` 调整裁剪方式。