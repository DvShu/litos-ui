# 文档翻译与术语约定

适用于 litos-ui 的英文 README、`docs/en/` 文档、英文导航及文档演示界面。此文件是仓库维护约定，不作为文档站页面发布。

## 内容与维护原则

- 中文文档位于 `docs/` 根目录和 `docs/components/`；英文对应页面位于 `docs/en/`，保持文件名和页面层级一致。
- 先根据实际代码确认 API、默认值与限制，再翻译。保留已知实现限制，不把计划中的功能写为已经支持。
- 未翻译的英文站页面可以暂时保留中文副本。页面一旦开始翻译，不得再用整份中文文件覆盖；后续在统一翻译时按中文变更逐段同步。
- 完成页面翻译需同时处理 frontmatter、标题、正文、表格说明、示例中的可见文字与说明性注释。原有中文页面保留。
- 英文页面内的站内文档链接使用 `/en/` 或正确的相对路径，公共静态资源复用。引用工程源码时修正相对路径。
- `litos-ui/Button` 等计划中的入口，只有实际实现并验证后才能作为可用示例；当前用法以 package.json 的 exports 为准。

## 中文更新与统一翻译流程

- 中文文档是英文文档的统一内容依据。先完成组件实现和中文文档核对；若中文说明与实际代码不符，先修正中文，再对照翻译，不在英文页单独维护另一套功能说明。
- 新增主题是默认同步中英文的专项流程，遵循 `AGENTS.md` 的“新增主题的默认交付约定”，同次更新两份 `theme.md`、导入示例和主题卡片；此专项不改变普通组件的分步翻译约定。
- 组件开发与统一翻译分步进行。日常开发先更新中文文档，并在下方登记英文待同步内容；用户会在组件开发完成后要求一次统一翻译，届时处理本次范围内的全部相关页面。用户当次明确要求同步翻译时，直接执行。
- 新组件仍需按 AGENTS.md 接入英文页面和导航，未翻译时可保留中文副本并登记“新增”；已有英文译文保留，不用中文整页覆盖。未执行统一翻译时，不将英文翻译任务标记为完成。
- 中文新增页面登记“新增”；对应英文页缺失段落、API、示例或限制时登记“遗漏”；中文修改或删除后英文仍保留旧说明时登记“过期”。每条记录写明中文路径、英文路径、类别及待同步段落或变更点；同一页面合并维护，中文再次变化时更新记录。
- 统一翻译时逐页对照当前中文全文，兼顾未登记的遗漏和过期内容，覆盖标题、正文、API 表格、示例文案、注释及链接；保留 API 的精确拼写，并遵循本指南的术语和验收要求。
- 对照和验证完成后移除已解决的待同步记录，未解决项保留并说明原因。交付时列明已翻译页面、验证结果与剩余记录；已有页面翻译任务仅在对应页面重新同步并检查通过后恢复完成状态，发现遗漏或过期时应重新打开该页任务。

### 翻译待同步记录

- 中文：docs/components/login.md；英文：docs/en/components/login.md；类别：新增；待同步：英文站暂用中文正文，待翻译注册方式、邮箱与手机登录（含默认区号、禁用切换、通过 `dialCodeOptions` 赋数组的 API 和演示、发码与登录分开传递 `phone` 和 `dialCode`、重置及 `dial-code` part）、找回密码与注册的邮箱验证码及确认密码、6 位数字验证码约束、注册和找回密码入口的显示属性及演示、表单切换与图片布局演示说明、可选标题说明、协议显示与点击事件、品牌与语言插槽、自动填充说明、提交与发码事件、加载和禁用状态、字段校验提示和自定义业务错误演示、API 与接入限制。
- 中文：docs/components/dropdown.md；英文：docs/en/components/dropdown.md；类别：新增；待同步：当前英文站保留中文正文，待翻译 createDropdown 函数、reference／items 配置、回调、显式样式导入、销毁及演示。
- 中文：docs/components/radio.md；英文：docs/en/components/radio.md；类别：过期；待同步：空值选择和清空方式、同值选项互斥、独立同名项按表单互斥、组 value 控制选中、无匹配时的业务值及原生提交、分别引入组和选项。
- 中文：docs/components/checkbox.md；英文：docs/en/components/checkbox.md；类别：过期；待同步：仅选中空值项的编码、截断字符和旧百分号转义的处理、组 value 控制选中、无匹配时的业务值及原生提交、分别引入组和选项。
- 中文：docs/components/form.md；英文：docs/en/components/form.md；类别：遗漏；待同步：原生表单演示的反馈脚本、独立 Radio／Checkbox 与分组的业务值和原生提交数据对照、显式导入 FormItem 及用到的其他组件、提交失败时的整表错误及动态切换 `emit-error` 的行为、`invalid-message` 的原生约束提示用法。
- 中文：docs/components/select.md；英文：docs/en/components/select.md；类别：遗漏；待同步：单选显式 `null`／`undefined` 与空字符串的表单区别、单选空字符串选项的标签与校验、对象选项的业务值和原生校验限制、选项值类型、多选空字符串选项的默认值、远程更新选项时保留搜索关键词。
- 中文：docs/components/select_ori.md；英文：docs/en/components/select_ori.md；类别：遗漏；待同步：默认选项、未匹配值的业务值和必填校验、补齐选项后的恢复行为。
- 中文：docs/components/md_input.md；英文：docs/en/components/md_input.md；类别：遗漏；待同步：数字类型下无效赋值按空字符串处理。
- 中文：docs/components/switch.md；英文：docs/en/components/switch.md；类别：遗漏；待同步：字符串 `"false"` 的兼容行为和布尔读取结果。
- 中文：docs/components/date_picker_ori.md；英文：docs/en/components/date_picker_ori.md；类别：过期；待同步：半填区间格式、`delay=0` 的派发时序、`change` 的事件标志、`time`／`week` 的日期转换及 iOS 原生 `week` 支持范围。
- 中文：docs/on_demand.md；英文：docs/en/on_demand.md；类别：过期；待同步：显式导入用到的组件与配套元素，Button loading 图标导入，以及 Notification 显式注册的入口说明。

此处只记录已识别的待同步内容；无记录不代表全站译文已经校验或全部保持最新。本次仅建立维护流程，未开展全站翻译差异盘点。

后续按以下格式逐页登记，解决后移除对应记录：

```text
- 中文：docs/components/<name>.md；英文：docs/en/components/<name>.md；类别：新增／遗漏／过期；待同步：具体段落、API、示例或删除内容；未解决原因（如有）：……
```

## 品牌、组件和代码标识符

- npm 包名始终写作 `litos-ui`；产品名称使用 `LitosUI`。使用 `Web Components` 表示标准技术体系。
- 类名、导出名、类型名、属性名、事件名、方法名、标签名、CSS 变量与 part 名称保持源码中的精确拼写和大小写。
- 保留 `regist` 的实际 API 名称，不能自行改为 `register`。
- 保留 `DatePickerOri`、`SelectOri` 等公开名称；需要解释时添加描述，不重命名为不存在的 API。
- 保留完整代码路径、包名与 ID 的对应关系；可以翻译示例展示文字，但若修改示例 ID、字符串键或数据结构，必须同步所有引用。
- 新组件英文标题优先使用公开组件名，例如 `# Button`、`# DatePickerOri`；同名组件需要区分时补充描述。
- 英文侧边栏中带页面链接的菜单名称与对应英文页面的一级标题保持一致，指南页也遵循此规则；组件说明放在正文，不单独给菜单添加 Material Input、Native Select 或 Legacy Date Picker 等后缀。导航栏 Home／Guide／Components 与侧边栏分组名表示入口或分类，不要求等于目标页标题。统一翻译后核对菜单、标题及链接，保持中英文侧边栏路由的顺序和层级一致。

## 导航与指南术语

- 首页：Home。
- 指南：Guide。
- 组件：Components。
- 快速开始：Getting Started。
- 安装：Installation。
- 使用：Usage。
- 引用／引入：Import and Registration（同时涉及导入与注册时）；只有导入时使用 Imports。
- 基础用法：Basic Usage。
- 示例／演示：Examples。
- 主题定制／主题指南：Theming。
- 暗黑模式：Dark Mode；浅色模式：Light Mode；跟随系统：System 或 Auto，按上下文选择，API 值仍为 auto。
- 样式重置：Style Reset。
- 工具样式：Utility Styles。
- 开发与构建：Development and Build。
- 浏览器与 SSR：Browser and SSR Usage。
- 可选自动导入：Optional Auto-imports。
- 通用：General；表单：Form；数据展示：Data Display；反馈：Feedback；导航：Navigation；业务组件：Business Components。
- 主题组件的公开名称保留 Theme，不能因指南叫 Theming 就将组件名也改为 Theming。

## API 标题与数据概念

- HTML 属性：Attributes，例如 `<l-button disabled>` 中的 disabled。标题使用 `### Button Attributes`。
- JavaScript 实例属性：Properties，例如 `element.value`。复杂数组、对象和函数不能描述成可直接传入 HTML 的属性。
- Props 仅用于真实的框架 Props 类型或封装层，不作为 Web Components 的 Attributes 与 Properties 的混称。
- 插槽：Slots；默认插槽：default slot；具名插槽：named slot。
- 事件：Events；事件名保持原样；说明中的“触发”使用 fires 或 emitted，按实际行为描述。
- 方法：Methods；方法参数：Parameters；返回值：Returns。
- CSS 变量：CSS Variables；对外暴露的 Shadow DOM 部件：CSS Parts。
- 默认值：Default；说明：Description；类型：Type；名称：Name；必填：Required。
- 控件禁用状态：disabled state；只读状态：read-only state；选中状态：selected 或 checked，按控件实际语义区分。
- 占位文本：placeholder；空状态：empty state；加载状态：loading state；清除：clear；重置：reset。
- 本地化与组件语言支持：Localization；整个多语言机制：Internationalization（i18n）；文档正文翻译：Translation。三者不能混为已完成的同一项能力。

## API 表达与示例

- 事件回调参数使用真实 Event 类型。CustomEvent 的数据写为 `event.detail`，不要将 detail 对象直接写成整个回调参数。
- 区分原生事件、组件自定义事件、HTML attribute 与实例 property。不要将所有 input 事件统一写成 `event.detail.value`。
- 明确默认值是源码初始化值、CSS 回退值还是 vars.css 引入后的全局值；不要把未配置、空字符串、false 和 0 混为一谈。
- 没有默认值可写 `Not set`；不适用写 `N/A`。真正的 null、undefined、false、0 等代码值保持原样。
- 类型联合使用真实 TypeScript 写法，Markdown 表格内的竖线按需要转义。类型签名展示使用 text，不能将不可执行的签名误标为可运行 JS 示例。
- 新增或编辑英文组件文档时，Markdown 表格使用紧凑写法 `| Content | Content |`，分隔行使用 `| --- | --- |`，保留原有冒号对齐标记；每个实际表格前单独放置 `<!-- prettier-ignore -->` 并紧接表头，不插入空行。中文对应页采用相同策略，代码围栏与示例字符串不自动添加指令。遵循 [AGENTS.md 的文档维护约定](./AGENTS.md)，仅格式化相关文件并确认未回填空格；不忽略整份 Markdown，不将此规范更新视为历史表格治理已全部完成。
- 保持示例可以运行。服务端渲染环境的浏览器 API 导入放在客户端；演示绑定事件时补充必要的清理。
- 文案说明中的“支持”“自动”“兼容”“全部”必须有实现依据；没有浏览器兼容性测试时，不新增未经验证的最低浏览器版本。

## 预置主题的统一名称

- 翡翠绿：Jade；标识符 jade；主色 `#00AA7E`；文件 `styles/themes/jade.css`。
- 珊瑚红：Coral；标识符 coral；主色 `#FF6448`；文件 `styles/themes/coral.css`。
- 活力橙：Tangerine；标识符 tangerine；主色 `#FF7802`；文件 `styles/themes/tangerine.css`。
- 苹果：Apple；标识符 apple；主色 `#9E8D51`；文件 `styles/themes/apple.css`。
- 深海蓝：Deep Sea Blue；标识符 deep-sea-blue；主色 `#1D3D79`；文件 `styles/themes/deep-sea-blue.css`。
- 藤黄：Gamboge；标识符 gamboge；主色 `#FED110`；文件 `styles/themes/gamboge.css`。
- 莲子：Lotus Seed；标识符 lotus-seed；主色 `#E515AA`；文件 `styles/themes/lotus-seed.css`。
- 颜色标识符、文件名和实际颜色值不随翻译改变。

## 页面翻译验收

- 对照源码与中文页面，检查没有增删或虚构功能，没有遗漏限制和迁移说明。
- 英文标题、菜单、术语和示例一致；代码标识符、默认值和事件数据与实现一致。
- 核对正文、frontmatter、表格说明、图像替代文字、示例展示文字及注释；保留中文的内容有明确理由。
- 检查站内链接、源码引用与公共资源路径，验证对应语言页面能切换。
- 执行相关格式检查与文档构建；涉及演示逻辑修改时，实际验证交互或明确未验证项。
- 仅在相应页面完成翻译和检查后，勾选它自己的翻译任务；术语约定完成不代表页面翻译已完成。