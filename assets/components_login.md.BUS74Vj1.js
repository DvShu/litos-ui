import{v as f,x as y,C as v,o as q,c as w,a2 as p,E as a,w as s,j as e,t as x,k as S,a as o,p as c,P as L,g as u}from"./chunks/framework.DBq8O7k4.js";import{L as E,l as P,b as _,a as T,c as C}from"./chunks/login-demo-layout.OttkC6Y1.js";const F=["lang"],D=JSON.parse('{"title":"Login 登录","description":"","frontmatter":{},"headers":[],"relativePath":"components/login.md","filePath":"components/login.md","lastUpdated":1796482497000}'),A={name:"components/login.md"},M=Object.assign(A,{setup(I){const b=c(null),m=c(null),k=c(null),h=c("zh-CN"),g=c(null),l=new AbortController;let d;return f(async()=>{var t,n;if(await L(),l.signal.aborted)return;_(m.value,u("/login-illustration.jpg"),l.signal);const r=(t=k.value)==null?void 0:t.querySelector("l-login");r==null||r.addEventListener("submit",()=>{r.setAttribute("error-text","此账号暂时无法登录，请联系管理员。")},{signal:l.signal}),d=(n=b.value)==null?void 0:n.querySelector("l-login"),d&&(d.setAttribute("image-src",u("/login-illustration.jpg")),d.setAttribute("logo-src",u("/logo.svg")),T(d,i=>{h.value=i},l.signal),d.addEventListener("agreement-click",({detail:i})=>{(i==null?void 0:i.type)==="privacy"&&window.open("https://hwgai.tech/privacy?returnTo=/login","_blank","noopener,noreferrer")},{signal:l.signal}),C(d,i=>{g.value=i},l.signal))}),y(()=>{l.abort(),d==null||d.reset()}),(r,t)=>{const n=v("ClientOnly");return q(),w("div",null,[t[6]||(t[6]=p(`<h1 id="login-登录" tabindex="-1">Login 登录 <a class="header-anchor" href="#login-登录" aria-label="Permalink to &quot;Login 登录&quot;">​</a></h1><p><code>l-login</code> 提供邮箱密码登录、手机验证码登录、找回密码和注册表单。认证、验证码发送、密码重置和注册由应用处理。</p><h2 id="引入与注册" tabindex="-1">引入与注册 <a class="header-anchor" href="#引入与注册" aria-label="Permalink to &quot;引入与注册&quot;">​</a></h2><div class="language-js vp-adaptive-theme line-numbers-mode"><button title="Copy Code" class="copy"></button><span class="lang">js</span><pre class="shiki shiki-themes github-light github-dark vp-code" tabindex="0"><code><span class="line"><span style="--shiki-light:#D73A49;--shiki-dark:#F97583;">import</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF;"> &quot;litos-ui/styles/vars.css&quot;</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8;">;</span></span>
<span class="line"><span style="--shiki-light:#D73A49;--shiki-dark:#F97583;">import</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8;"> {</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8;">  Button,</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8;">  Checkbox,</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8;">  EyeOffOutlineIcon,</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8;">  EyeOutlineIcon,</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8;">  Form,</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8;">  FormItem,</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8;">  Input,</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8;">  LoadingIcon,</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8;">  Login,</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8;">  MailOutlineIcon,</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8;">  MobileOutlineIcon,</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8;">  regist,</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8;">} </span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583;">from</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF;"> &quot;litos-ui&quot;</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8;">;</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0;">regist</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8;">([</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8;">  FormItem,</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8;">  Form,</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8;">  Input,</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8;">  Button,</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8;">  Checkbox,</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8;">  EyeOutlineIcon,</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8;">  EyeOffOutlineIcon,</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8;">  LoadingIcon,</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8;">  MailOutlineIcon,</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8;">  MobileOutlineIcon,</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8;">  Login,</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8;">]);</span></span></code></pre><div class="line-numbers-wrapper" aria-hidden="true"><span class="line-number">1</span><br><span class="line-number">2</span><br><span class="line-number">3</span><br><span class="line-number">4</span><br><span class="line-number">5</span><br><span class="line-number">6</span><br><span class="line-number">7</span><br><span class="line-number">8</span><br><span class="line-number">9</span><br><span class="line-number">10</span><br><span class="line-number">11</span><br><span class="line-number">12</span><br><span class="line-number">13</span><br><span class="line-number">14</span><br><span class="line-number">15</span><br><span class="line-number">16</span><br><span class="line-number">17</span><br><span class="line-number">18</span><br><span class="line-number">19</span><br><span class="line-number">20</span><br><span class="line-number">21</span><br><span class="line-number">22</span><br><span class="line-number">23</span><br><span class="line-number">24</span><br><span class="line-number">25</span><br><span class="line-number">26</span><br><span class="line-number">27</span><br><span class="line-number">28</span><br><span class="line-number">29</span><br></div></div><p>也可用 <code>import &quot;litos-ui/login&quot;</code> 按需注册 Login 及其表单和图标组件。SSR 应用请在客户端加载。浏览器需支持 <code>ElementInternals</code>，iOS 和 iPadOS 需为 16.4 或更新版本。</p><h2 id="基础用法" tabindex="-1">基础用法 <a class="header-anchor" href="#基础用法" aria-label="Permalink to &quot;基础用法&quot;">​</a></h2><p>用 <code>logo-src</code> 设置顶部 Logo，用 <code>image-src</code> 设置右侧图片。右图支持 PNG、JPG 和 GIF，组件宽度达到 <code>38rem</code> 时显示。</p><p>传入 <code>description=&quot;请使用企业账号登录。&quot;</code> 可在标题下显示说明。</p><p>演示邮箱为 <code>demo@example.com</code>，密码为 <code>demo123</code>。手机登录使用 <code>+12025550142</code>。手机和邮箱演示的验证码均为 <code>123456</code>，发码、重置密码和注册均为模拟操作。</p>`,9)),a(n,null,{default:s(()=>[a(E,{label:"登录演示","enter-label":"全屏","exit-label":"退出全屏"},{default:s(()=>[e("div",{ref_key:"example",ref:b},[t[0]||(t[0]=e("l-code-preview",null,[e("textarea",{lang:"html"},`  <l-login logo-alt="LitosUI" show-terms show-privacy terms-url="https://hwgai.tech/terms?returnTo=/login">
    <div slot="language" class="login-demo-language" role="group" aria-label="登录语言">
      <button type="button" value="en" lang="en" aria-pressed="false">EN</button>
      <button type="button" value="zh-CN" lang="zh-CN" aria-pressed="true">中文</button>
    </div>
  </l-login>
`),e("div",{class:"source"},[e("textarea",{lang:"html"},`  <l-login logo-src="/images/logo.svg" logo-alt="品牌名称" image-src="/images/login.jpg" show-terms show-privacy terms-url="/terms?returnTo=/login">
    <div slot="language" role="group" aria-label="登录语言">
      <button type="button" value="en" lang="en" aria-pressed="false">EN</button>
      <button type="button" value="zh-CN" lang="zh-CN" aria-pressed="true">中文</button>
    </div>
  </l-login>
`),e("textarea",{lang:"js"},`const login = document.querySelector("l-login");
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
`)])],-1)),e("p",{role:"status",lang:h.value},x(g.value?S(P)[h.value][g.value]:""),9,F)],512)]),_:1})]),_:1}),t[7]||(t[7]=p('<p>用 <code>show-terms</code> 和 <code>show-privacy</code> 控制协议是否显示。设置 <code>terms-url</code> 或 <code>privacy-url</code> 后，对应链接会在新标签页打开。没有有效地址时，应用可监听 <code>agreement-click</code> 并根据 <code>detail.type</code> 打开对应协议。显示协议时需勾选同意才能登录，切换显示项后需重新勾选。</p><p>登录表单通过 <code>autocomplete=&quot;off&quot;</code> 请求关闭自动填充，部分浏览器或密码管理器仍可能填入已保存的凭据。</p><p>生产环境请使用 HTTPS，由服务端校验账号密码。不要记录或持久化密码，也不要将服务器原始错误消息直接展示给用户。</p><h2 id="浏览器历史" tabindex="-1">浏览器历史 <a class="header-anchor" href="#浏览器历史" aria-label="Permalink to &quot;浏览器历史&quot;">​</a></h2><p>添加 <code>sync-history</code>，组件会根据 URL 的 <code>view</code> 参数显示表单。点击「前往注册」或「忘记密码」后，可以用浏览器前进和后退切换。独立登录页可开启此属性，已有应用路由的页面可直接用路由更新 <code>login.view</code>。</p>',5)),a(n,null,{default:s(()=>[...t[1]||(t[1]=[e("l-code-preview",null,[e("textarea",{lang:"html"},`  <l-login sync-history show-method-switch="false" show-image="false"></l-login>
`)],-1)])]),_:1}),t[8]||(t[8]=p('<h2 id="顺序调整" tabindex="-1">顺序调整 <a class="header-anchor" href="#顺序调整" aria-label="Permalink to &quot;顺序调整&quot;">​</a></h2><p>使用 <code>view</code> 选择表单，<code>login-method</code> 选择登录方式，<code>show-method-switch=&quot;false&quot;</code> 隐藏方式切换入口。找回密码和注册都需要邮箱、验证码、密码和确认密码。</p><p>添加 <code>reverse</code> 将插图移到左侧，省略时插图在右侧。使用 <code>show-image=&quot;false&quot;</code> 或省略 <code>image-src</code> 时，表单在登录区域居中。用 <code>--l-login-background</code> 设置整个区域的背景，可传入颜色或渐变。</p><p>原来的 <code>direction=&quot;left&quot;</code> 改写为 <code>reverse</code>。动态切换时用 <code>login.toggleAttribute(&quot;reverse&quot;, enabled)</code> 传入布尔值。</p><p>在演示中切换图片位置，或隐藏图片查看表单居中效果。组件宽度不足 <code>38rem</code> 时会自动隐藏图片。</p>',5)),a(n,null,{default:s(()=>[a(E,{label:"表单与图片布局演示","enter-label":"全屏","exit-label":"退出全屏"},{default:s(()=>[e("div",{ref_key:"layoutExample",ref:m},[...t[2]||(t[2]=[e("l-code-preview",null,[e("textarea",{lang:"html"},`  <l-radio-group gap="16" value="left" aria-label="图片布局" style="flex-wrap: wrap; margin-block-end: .75rem">
    <l-radio value="left">左侧</l-radio>
    <l-radio value="right">右侧</l-radio>
    <l-radio value="hidden">隐藏</l-radio>
  </l-radio-group>
  <l-login reverse show-method-switch="false"></l-login>
`),e("div",{class:"source"},[e("textarea",{lang:"html"},`  <l-login reverse image-src="/images/login.jpg" show-method-switch="false"></l-login>
  <l-login view="register" show-image="false" style="--l-login-background: #f3f6fc"></l-login>
`)])],-1)])],512)]),_:1})]),_:1}),t[9]||(t[9]=e("h2",{id:"加载状态",tabindex:"-1"},[o("加载状态 "),e("a",{class:"header-anchor",href:"#加载状态","aria-label":'Permalink to "加载状态"'},"​")],-1)),t[10]||(t[10]=e("p",null,[o("设置 "),e("code",null,"loading"),o(" 后，提交按钮显示加载图标，并保留当前按钮文字。可通过 "),e("code",null,"loading-text"),o(" 自定义加载时的文字，例如 "),e("code",null,'loading-text="正在验证…"'),o("。")],-1)),a(n,null,{default:s(()=>[...t[3]||(t[3]=[e("l-code-preview",null,[e("textarea",{lang:"html"},`  <l-login show-method-switch="false" loading></l-login>
`)],-1)])]),_:1}),t[11]||(t[11]=e("h2",{id:"禁用状态",tabindex:"-1"},[o("禁用状态 "),e("a",{class:"header-anchor",href:"#禁用状态","aria-label":'Permalink to "禁用状态"'},"​")],-1)),t[12]||(t[12]=e("p",null,[o("设置 "),e("code",null,"disabled"),o(" 可禁用输入和提交。运行时设置 "),e("code",null,"login.disabled = false"),o(" 可恢复操作。")],-1)),a(n,null,{default:s(()=>[...t[4]||(t[4]=[e("l-code-preview",null,[e("textarea",{lang:"html"},`  <l-login heading="暂停登录" disabled></l-login>
`)],-1)])]),_:1}),t[13]||(t[13]=e("h2",{id:"自定义错误提示",tabindex:"-1"},[o("自定义错误提示 "),e("a",{class:"header-anchor",href:"#自定义错误提示","aria-label":'Permalink to "自定义错误提示"'},"​")],-1)),t[14]||(t[14]=e("p",null,[o("用 "),e("code",null,"error-text"),o(" 设置提交失败时显示的文案。输入 "),e("code",null,"demo@example.com"),o(" 和任意非空密码，再点击登录查看提示。")],-1)),a(n,null,{default:s(()=>[e("div",{ref_key:"errorExample",ref:k},[...t[5]||(t[5]=[e("l-code-preview",null,[e("textarea",{lang:"html"},`  <l-login id="login-with-error" show-method-switch="false"></l-login>
`),e("div",{class:"source"},[e("textarea",{lang:"html"},`  <l-login id="login-with-error" show-method-switch="false"></l-login>
`),e("textarea",{lang:"js"},`  const login = document.querySelector("#login-with-error");
  login.addEventListener("submit", () => {
    login.setAttribute("error-text", "此账号暂时无法登录，请联系管理员。");
  });
`)])],-1)])],512)]),_:1}),t[15]||(t[15]=p('<h2 id="api" tabindex="-1">API <a class="header-anchor" href="#api" aria-label="Permalink to &quot;API&quot;">​</a></h2><h3 id="login-attributes" tabindex="-1">Login Attributes <a class="header-anchor" href="#login-attributes" aria-label="Permalink to &quot;Login Attributes&quot;">​</a></h3><table tabindex="0"><thead><tr><th>名称</th><th>类型</th><th>默认值</th><th>说明</th></tr></thead><tbody><tr><td><code>view</code></td><td><code>&quot;login&quot; | &quot;forgot-password&quot; | &quot;register&quot;</code></td><td><code>&quot;login&quot;</code></td><td>当前显示的表单。</td></tr><tr><td><code>sync-history</code></td><td><code>boolean</code></td><td><code>false</code></td><td>属性存在时，通过 URL 的 <code>view</code> 参数同步表单和浏览器历史。没有有效的 <code>view</code> 参数时显示登录表单。</td></tr><tr><td><code>login-method</code></td><td><code>&quot;email&quot; | &quot;phone&quot;</code></td><td><code>&quot;email&quot;</code></td><td>登录表单的当前方式。</td></tr><tr><td><code>show-method-switch</code></td><td><code>&quot;true&quot; | &quot;false&quot;</code></td><td><code>&quot;true&quot;</code></td><td>在登录表单显示邮箱和手机切换入口。</td></tr><tr><td><code>show-image</code></td><td><code>&quot;true&quot; | &quot;false&quot;</code></td><td><code>&quot;true&quot;</code></td><td>是否允许显示插图层。窄屏仍隐藏插图。</td></tr><tr><td><code>reverse</code></td><td><code>boolean</code></td><td><code>false</code></td><td>属性存在时插图在左侧，省略时在右侧。</td></tr><tr><td><code>heading</code></td><td><code>string</code></td><td>随表单和语言变化</td><td>表单标题；空值或移除时使用默认文案。</td></tr><tr><td><code>description</code></td><td><code>string</code></td><td>未设置</td><td>标题下方的纯文字说明。不传、传空白或移除该属性时隐藏。</td></tr><tr><td><code>locale</code></td><td><code>string</code></td><td><code>zh-CN</code></td><td><code>en</code>（含 <code>en-US</code> 等英文语言标记）使用英文；其余使用中文。</td></tr><tr><td><code>disabled</code></td><td><code>boolean</code></td><td><code>false</code></td><td>属性存在时禁用输入、提交和获取验证码。</td></tr><tr><td><code>loading</code></td><td><code>boolean</code></td><td><code>false</code></td><td>由调用方设置。加载期间输入框只读，提交和获取验证码均不可用。</td></tr><tr><td><code>loading-text</code></td><td><code>string</code></td><td>当前提交按钮文字</td><td>加载图标旁的文字，支持动态修改。</td></tr><tr><td><code>error-text</code></td><td><code>string</code></td><td>空字符串</td><td>显示调用方设置的错误文案。设为空白或移除属性可隐藏提示。</td></tr><tr><td><code>logo-src</code></td><td><code>string</code></td><td>未设置</td><td>顶部 Logo 地址。可用 <code>setAttribute()</code> 换图。未设置、清空或加载失败时隐藏 Logo。</td></tr><tr><td><code>logo-alt</code></td><td><code>string</code></td><td>空字符串</td><td>Logo 的替代文本。</td></tr><tr><td><code>image-src</code></td><td><code>string</code></td><td>未设置</td><td>插图地址，支持 PNG、JPG 和 GIF。可用 <code>setAttribute()</code> 换图；未设置、清空或加载失败时仅显示表单。</td></tr><tr><td><code>image-alt</code></td><td><code>string</code></td><td>空字符串</td><td>插图替代文本；装饰性图片可留空。</td></tr><tr><td><code>show-terms</code></td><td><code>boolean</code></td><td><code>false</code></td><td>属性存在时显示服务协议入口。</td></tr><tr><td><code>show-privacy</code></td><td><code>boolean</code></td><td><code>false</code></td><td>属性存在时显示隐私协议入口。</td></tr><tr><td><code>terms-url</code></td><td><code>string</code></td><td>空</td><td>服务协议地址，支持 HTTP(S) 和可解析为 HTTP(S) 的相对地址。留空或无效时触发 <code>agreement-click</code>。</td></tr><tr><td><code>privacy-url</code></td><td><code>string</code></td><td>空</td><td>隐私协议地址，支持 HTTP(S) 和可解析为 HTTP(S) 的相对地址。留空或无效时触发 <code>agreement-click</code>。</td></tr></tbody></table><h3 id="login-properties" tabindex="-1">Login Properties <a class="header-anchor" href="#login-properties" aria-label="Permalink to &quot;Login Properties&quot;">​</a></h3><table tabindex="0"><thead><tr><th>名称</th><th>类型</th><th>默认值</th><th>说明</th></tr></thead><tbody><tr><td><code>view</code></td><td><code>LoginView</code></td><td><code>&quot;login&quot;</code></td><td>读取或设置当前表单，同步到 <code>view</code>。</td></tr><tr><td><code>syncHistory</code></td><td><code>boolean</code></td><td><code>false</code></td><td>读写浏览器历史同步状态，并反映到 <code>sync-history</code>。</td></tr><tr><td><code>loginMethod</code></td><td><code>LoginMethod</code></td><td><code>&quot;email&quot;</code></td><td>读取或设置当前登录方式，同步到 <code>login-method</code>。</td></tr><tr><td><code>disabled</code></td><td><code>boolean</code></td><td><code>false</code></td><td>读写并同步同名 HTML 属性。</td></tr><tr><td><code>loading</code></td><td><code>boolean</code></td><td><code>false</code></td><td>读写主动加载状态并同步同名 HTML 属性。</td></tr></tbody></table><h3 id="login-events" tabindex="-1">Login Events <a class="header-anchor" href="#login-events" aria-label="Permalink to &quot;Login Events&quot;">​</a></h3><table tabindex="0"><thead><tr><th>名称</th><th>说明</th></tr></thead><tbody><tr><td><code>submit</code></td><td>表单校验通过后触发，<code>detail</code> 为 <code>LoginSubmitDetail</code>，从 <code>action</code> 和 <code>params</code> 获取业务参数。</td></tr><tr><td><code>send-code</code></td><td>点击获取验证码且联系方式有效时触发，<code>detail</code> 为 <code>LoginSendCodeDetail</code>，<code>params</code> 为 <code>{ phone }</code> 或 <code>{ email, purpose }</code>。</td></tr><tr><td><code>agreement-click</code></td><td>点击未配置有效地址的协议入口时触发，可冒泡并穿过 Shadow DOM。<code>event.detail</code> 为 <code>LoginAgreementClickDetail</code>，其中 <code>type</code> 是 <code>terms</code> 或 <code>privacy</code>。</td></tr></tbody></table><p>提交事件的 <code>action</code> 与参数如下。验证码是字符串，确认密码仅用于组件内校验。</p><table tabindex="0"><thead><tr><th><code>action</code></th><th>操作</th><th><code>params</code></th></tr></thead><tbody><tr><td><code>login</code></td><td>邮箱登录</td><td><code>{ username, password }</code>，其中 <code>username</code> 是邮箱。</td></tr><tr><td><code>phone-login</code></td><td>手机登录</td><td><code>{ phone, code }</code></td></tr><tr><td><code>register</code></td><td>注册</td><td><code>{ email, code, password }</code></td></tr><tr><td><code>reset-password</code></td><td>重置密码</td><td><code>{ email, code, password }</code>，其中 <code>password</code> 是新密码。</td></tr></tbody></table><p>发送邮箱验证码时，<code>purpose</code> 为 <code>forgot-password</code> 或 <code>register</code>。</p><p>两种事件均可冒泡并穿过 Shadow DOM。调用方负责发起请求、处理结果，可通过 <code>login.loading</code>、<code>error-text</code> 和 <code>login.reset()</code> 更新界面。</p><p>原来的认证和发码回调改用这两个事件，业务成功后的跳转等操作在应用处理请求结果时执行。事件类型可从总入口或 <code>litos-ui/login</code> 导入。</p><h3 id="login-methods" tabindex="-1">Login Methods <a class="header-anchor" href="#login-methods" aria-label="Permalink to &quot;Login Methods&quot;">​</a></h3><table tabindex="0"><thead><tr><th>名称</th><th>说明</th></tr></thead><tbody><tr><td><code>reset()</code></td><td>清空输入值和校验提示，取消协议勾选并隐藏密码。</td></tr></tbody></table><h3 id="login-slots" tabindex="-1">Login Slots <a class="header-anchor" href="#login-slots" aria-label="Permalink to &quot;Login Slots&quot;">​</a></h3><table tabindex="0"><thead><tr><th>名称</th><th>说明</th></tr></thead><tbody><tr><td><code>brand</code></td><td>自定义品牌内容，优先于 <code>logo-src</code> 显示。</td></tr><tr><td><code>language</code></td><td>顶栏右侧的语言切换控件。由应用通过 <code>locale</code> 更新组件语言。</td></tr><tr><td><code>footer</code></td><td>表单底部内容，可放置忘记密码或注册链接。</td></tr></tbody></table><h3 id="css-variables" tabindex="-1">CSS Variables <a class="header-anchor" href="#css-variables" aria-label="Permalink to &quot;CSS Variables&quot;">​</a></h3><table tabindex="0"><thead><tr><th>名称</th><th>默认值</th><th>说明</th></tr></thead><tbody><tr><td><code>--l-login-max-width</code></td><td><code>26rem</code></td><td>表单最大宽度。</td></tr><tr><td><code>--l-login-padding</code></td><td><code>clamp(1rem, 4cqi, 2rem)</code></td><td>表单内边距。</td></tr><tr><td><code>--l-login-min-height</code></td><td>双栏 <code>30rem</code>，单栏随内容</td><td>登录区域最小高度，整页布局可设为 <code>100dvh</code>。</td></tr><tr><td><code>--l-login-background</code></td><td><code>var(--l-fill-secondary-color, #f5f5f5)</code></td><td>整个登录区域的背景，支持颜色和渐变。</td></tr><tr><td><code>--l-form-control-height</code></td><td><code>40px</code></td><td>控制输入框和表单按钮高度，最小为 <code>3rem</code>。登录方式切换按钮使用独立的 <code>2.5rem</code> 最小高度。</td></tr><tr><td><code>--l-login-method-text-color</code></td><td>自动选择对比色</td><td>覆盖选中项的文字和图标颜色。</td></tr></tbody></table><h3 id="css-parts" tabindex="-1">CSS Parts <a class="header-anchor" href="#css-parts" aria-label="Permalink to &quot;CSS Parts&quot;">​</a></h3><p><code>form</code>、<code>header</code>、<code>heading</code>、<code>description</code>、<code>logo</code>、<code>method-switch</code>、<code>username</code>（邮箱）、<code>password</code>、<code>phone</code>、<code>code</code>、<code>confirmation</code>、<code>send-code</code>、<code>reveal</code>、<code>agreements</code>、<code>terms-link</code>、<code>privacy-link</code>、<code>submit</code>、<code>error</code>、<code>visual</code>、<code>image</code>。插图默认以 <code>object-fit: cover</code> 填满图片区域，可通过 <code>::part(image)</code> 调整裁剪方式。</p>',20))])}}});export{D as __pageData,M as default};
