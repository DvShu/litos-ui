# Login

`l-login` 提供账号密码登录表单，支持显示密码、提交中的状态和失败提示。认证、会话和登录后的跳转由业务应用处理。

## 引入与注册

```js
import "litos-ui/styles/vars.css";
import { Login, regist } from "litos-ui";

regist(Login);
```

也可用 `import "litos-ui/login"` 按需导入并注册。SSR 应用请在客户端加载。

## 基础用法

使用演示账号 `demo` 和密码 `demo123` 登录，或输入其他值查看失败提示。请勿在演示中输入真实密码。

<script setup>
import { nextTick, onMounted, onUnmounted, ref } from "vue";

const example = ref(null);
const result = ref("");
const events = new AbortController();
let demo;

onMounted(async () => {
  await nextTick();
  if (events.signal.aborted) return;
  demo = example.value?.querySelector("l-login");
  if (!demo) return;
  demo.authenticate = async ({ username, password }, signal) => {
    result.value = "";
    signal.throwIfAborted();
    await new Promise((resolve, reject) => {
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
    if (username !== "demo" || password !== "demo123") throw new Error();
  };
  demo.addEventListener("login-success", () => { result.value = "Demo sign-in succeeded."; }, {
    signal: events.signal,
  });
});

onUnmounted(() => {
  events.abort();
  demo?.reset();
});
</script>

<ClientOnly>
<div ref="example">
<l-code-preview>
<textarea lang="html">
  <l-login locale="en"></l-login>
</textarea>
<div class="source"><textarea lang="html">
  <l-login locale="en"></l-login>
</textarea><textarea lang="js">
const login = document.querySelector("l-login");
login.authenticate = async (credentials, signal) => {
  const response = await fetch("/api/login", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(credentials),
    signal,
  });
  if (!response.ok) throw new Error("Sign-in failed");
};
login.addEventListener("login-success", () => {
  // 继续业务流程，例如跳转到个人主页。
});
</textarea></div>
</l-code-preview>
<p role="status">{{ result }}</p>
</div>
</ClientOnly>

生产环境请使用 HTTPS，由服务端校验账号密码。不要记录或持久化密码，也不要将服务器原始错误消息直接展示给用户。浏览器和密码管理器是否自动填充由其自身决定。

## 禁用状态

设置 `disabled` 可禁用输入和提交；运行时设置 `login.disabled = false` 可恢复操作。没有设置 `authenticate` 时，表单不可提交。

<ClientOnly>
<l-code-preview>
<textarea lang="html">
  <l-login locale="en" disabled></l-login>
</textarea>
</l-code-preview>
</ClientOnly>

## API

### Login Attributes

<!-- prettier-ignore -->
| 名称 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `heading` | `string` | 随语言变化 | 表单标题；空值或移除时使用默认文案。 |
| `locale` | `string` | `zh-CN` | `en`（含 `en-US` 等英文语言标记）使用英文；其余使用中文。 |
| `disabled` | `boolean` | `false` | 按属性是否存在判断；禁用输入与提交。不会取消已经开始的认证。 |
| `error-text` | `string` | 随语言变化 | 认证失败时展示的纯文本；空值或移除时使用默认提示。 |

### Login Properties

<!-- prettier-ignore -->
| 名称 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `authenticate` | `LoginAuthenticate` | `undefined` | 认证回调。正常返回表示成功；抛错或拒绝表示失败。异步提交期间不能重复提交。 |
| `disabled` | `boolean` | `false` | 读写并同步同名 HTML 属性。 |

`LoginAuthenticate` 接收 `{ username: string, password: string }` 和 `AbortSignal`，返回 `void` 或 `Promise<void>`。将 `signal` 传给请求，以便重置或组件移除时取消认证。两种类型 `LoginAuthenticate` 和 `LoginCredentials` 均可从总入口或 `litos-ui/login` 导入。

### Login Events

<!-- prettier-ignore -->
| 名称 | 说明 |
| --- | --- |
| `login-success` | 认证成功并清除密码后触发；可冒泡并穿过 Shadow DOM。`event.detail` 为 `null`，不含凭据。 |

### Login Methods

<!-- prettier-ignore -->
| 名称 | 说明 |
| --- | --- |
| `reset()` | 清空账号、密码和错误提示，将密码恢复为隐藏，并取消待处理的认证。 |

### Login Slots

<!-- prettier-ignore -->
| 名称 | 说明 |
| --- | --- |
| `footer` | 表单底部内容，可放置忘记密码或注册链接。 |

### CSS Variables

<!-- prettier-ignore -->
| 名称 | 默认值 | 说明 |
| --- | --- | --- |
| `--l-login-max-width` | `26rem` | 表单最大宽度。 |
| `--l-login-padding` | `clamp(0.875rem, 4vw, 1.5rem)` | 表单内边距。 |
| `--l-login-background` | `var(--l-fill-secondary-color, #f5f5f5)` | 表单背景。 |
| `--l-login-submit-background` | `var(--l-primary-color-dark2, #004c99)` | 登录按钮背景。 |

### CSS Parts

`form`、`header`、`heading`、`username`、`password`、`reveal`、`submit`、`error`。