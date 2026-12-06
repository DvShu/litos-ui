---
url: https://dvshu.github.io/litos-ui/usage.md
---
# 快速开始

组件库使用工具库 [utilane](https://github.com/DvShu/utilane#readme)

## 使用

### 安装

```shell
npm install litos-ui
```

### 引入

```js
import "litos-ui/styles/vars.css";
import { Button, regist } from "litos-ui";

// 注册为 Web Components, 注册后, 可以通过 `<l-button></l-button>` 使用
regist(Button);
```

推荐在客户端入口文件中引入样式并注册组件，再在页面中使用：

```html
<l-button type="primary">按钮</l-button>
```

### 注册组件

`regist()` 支持传入一个组件或组件数组。组件统一使用 `l-` 前缀，标签名由 `l-` 和组件的 `baseName` 组成，例如 `Button` 对应 `l-button`。

当前暂不支持自定义组件前缀或标签名，请使用默认的 `l-` 标签体系。组件库不提供 `config()` 全局前缀配置 API。

```js
import { Button, Input, regist } from "litos-ui";

regist([Button, Input]);
```

重复注册已有标签名时，`regist()` 会跳过该名称。

### 服务组件与可选自动导入

服务组件需要对应的全局样式。例如手动使用 Message：

```js
import "litos-ui/styles/message.css";
import { Message } from "litos-ui";

Message.success("操作成功");
```

如需自动导入服务 API 与对应样式，可以按需使用自动导入插件：

```shell
npm install -D unplugin-auto-import litosui-unplugin-resolver
```

在 Vite 配置中添加插件，保留项目已有配置：

```js
import { defineConfig } from "vite";
import AutoImport from "unplugin-auto-import/vite";
import LitosuiResolver from "litosui-unplugin-resolver";

export default defineConfig({
  plugins: [
    AutoImport({
      resolvers: [LitosuiResolver()],
      dts: "src/auto-imports.d.ts",
    }),
  ],
});
```

Web Components 的注册仍通过 `regist()` 完成。

### 全局变量

组件库的样式全部使用 `CSS` 变量控制，为了让样式可控变得简单化，所以需要手动引入全局变量文件；在入口文件，如 `main.ts` 中引入:

```js
import "litos-ui/styles/vars.css";
```

内容如下：

```css
/* 显式选择时补回基础值：优先于其他主题的 :root，低于已选主题的属性选择器。 */
:root,
html:root:where([data-theme]) {
  /* button、input 元素高度 */
  --l-form-control-height: 40px;
  /** 禁用状态颜色 */
  --l-disabled-color: #e6e6e6;
  /* 主题(primary)颜色 - 明亮蓝系列 */
  --l-primary-contrast-color: #ffffff;
  --l-login-method-fallback-color: #000000;
  --l-primary-color: #007bff; /* 主色调：明亮蓝 */
  --l-primary-color-light1: #3399ff; /* 浅 1 */
  --l-primary-color-light2: #66b3ff; /* 浅 2 */
  --l-primary-color-light3: #99ccff; /* 浅 3 */
  --l-primary-color-light4: #cce6ff; /* 浅 4 */
  --l-primary-color-light5: #e6f2ff; /* 浅 5 (极浅) */
  --l-primary-color-dark1: #0066cc; /* 深 1 */
  --l-primary-color-dark2: #004c99; /* 深 2 */
  /* 表示错误(error)的颜色 */
  --l-error-color: #f5222d;
  --l-error-color-light3: #ffa39e;
  --l-error-color-light5: #fff1f0;
  /* 表示成功(success)的颜色 */
  --l-success-color: #52c41a;
  --l-success-color-light1: #73d13d;
  --l-success-color-light2: #95de64;
  --l-success-color-light3: #b7eb8f;
  --l-success-color-light4: #d9f7be;
  --l-success-color-light5: #f6ffed;
  --l-success-color-dark1: #389e0d;
  /* 表示警告(warning)的颜色 */
  --l-warning-color: #f90;
  --l-warning-color-light5: #fff5e6;
  /* 文字颜色 */
  --l-text-color: rgba(0, 0, 0, 0.88);
  --l-text-secondary-color: rgba(0, 0, 0, 0.65);
  /* 浅色填充背景，与文字颜色分开使用 */
  --l-fill-secondary-color: #f5f5f5;
  /* 边框颜色 */
  --l-border-color: #dedede;
  --l-border-radius: 5px;
}
```

### 暗黑模式

暗黑模式变量独立放在 `dark.css` 中，需在 `vars.css` 之后显式引入。在根元素上添加 `dark` 类即可启用，移除该类即可恢复浅色模式。仅引入 `vars.css` 不包含暗黑配色。

```javascript
import "litos-ui/styles/dark.css";

document.documentElement.classList.add("dark");
```

## 按需导入

```js
import "litos-ui/styles/vars.css";
import "litos-ui/button";
import "litos-ui/input-number";
```

在客户端入口加载后即可使用，元素入口会注册自身及已配置的依赖。条件功能所需的额外依赖需显式引入，例如 Button 的 loading 状态需要 `import "litos-ui/icon/loading"`。原有总入口加手动 `regist()` 用法继续支持。服务子路径（如默认导入 `litos-ui/message`）不自动引入全局样式（入口仅保留 CSS 引入注释，后续由 Vite 插件配置），仍需显式调用 API。完整入口、类型及 SSR 限制见[按需导入指南](https://dvshu.github.io/litos-ui/on_demand.md)。
