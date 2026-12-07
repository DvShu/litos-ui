import{v,x as w,C as x,o as C,c as S,a2 as c,E as a,w as l,j as e,t as L,k as P,a as o,p as r,P as T,g as h}from"./chunks/framework.DBq8O7k4.js";import{L as y,l as F,b as A,a as _,c as O}from"./chunks/login-demo-layout.ec3mK4UF.js";const I=["lang"],j=JSON.parse('{"title":"Login 登录","description":"","frontmatter":{},"headers":[],"relativePath":"components/login.md","filePath":"components/login.md","lastUpdated":1796619489000}'),D={name:"components/login.md"},R=Object.assign(D,{setup(N){const m=r(null),b=r(null),k=r(null),E=r(null),p=r("zh-CN"),u=r(null),s=new AbortController;let n;return v(async()=>{var d,f,q;if(await T(),s.signal.aborted)return;A(b.value,h("/login-illustration.jpg"),s.signal);const g=(d=k.value)==null?void 0:d.querySelector("l-login");g&&(g.dialCodeOptions=[{dialCode:"+86",label:"中国大陆"},{dialCode:"+852",label:"香港"}]);const t=(f=E.value)==null?void 0:f.querySelector("l-login");t==null||t.addEventListener("submit",()=>{t.setAttribute("error-text","此账号暂时无法登录，请联系管理员。")},{signal:s.signal}),n=(q=m.value)==null?void 0:q.querySelector("l-login"),n&&(n.setAttribute("image-src",h("/login-illustration.jpg")),n.setAttribute("logo-src",h("/logo.svg")),_(n,i=>{p.value=i},s.signal),n.addEventListener("agreement-click",({detail:i})=>{(i==null?void 0:i.type)==="privacy"&&window.open("https://hwgai.tech/privacy?returnTo=/login","_blank","noopener,noreferrer")},{signal:s.signal}),O(n,i=>{u.value=i},s.signal))}),w(()=>{s.abort(),n==null||n.reset()}),(g,t)=>{const d=x("ClientOnly");return C(),S("div",null,[t[8]||(t[8]=c(`<h1 id="login-登录" tabindex="-1">Login 登录 <a class="header-anchor" href="#login-登录" aria-label="Permalink to &quot;Login 登录&quot;">​</a></h1><p><code>l-login</code> 提供邮箱密码登录、手机验证码登录、找回密码和注册表单。认证、验证码发送、密码重置和注册由应用处理。</p><h2 id="引入与注册" tabindex="-1">引入与注册 <a class="header-anchor" href="#引入与注册" aria-label="Permalink to &quot;引入与注册&quot;">​</a></h2><div class="language-js vp-adaptive-theme line-numbers-mode"><button title="Copy Code" class="copy"></button><span class="lang">js</span><pre class="shiki shiki-themes github-light github-dark vp-code" tabindex="0"><code><span class="line"><span style="--shiki-light:#D73A49;--shiki-dark:#F97583;">import</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF;"> &quot;litos-ui/styles/vars.css&quot;</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8;">;</span></span>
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
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8;">]);</span></span></code></pre><div class="line-numbers-wrapper" aria-hidden="true"><span class="line-number">1</span><br><span class="line-number">2</span><br><span class="line-number">3</span><br><span class="line-number">4</span><br><span class="line-number">5</span><br><span class="line-number">6</span><br><span class="line-number">7</span><br><span class="line-number">8</span><br><span class="line-number">9</span><br><span class="line-number">10</span><br><span class="line-number">11</span><br><span class="line-number">12</span><br><span class="line-number">13</span><br><span class="line-number">14</span><br><span class="line-number">15</span><br><span class="line-number">16</span><br><span class="line-number">17</span><br><span class="line-number">18</span><br><span class="line-number">19</span><br><span class="line-number">20</span><br><span class="line-number">21</span><br><span class="line-number">22</span><br><span class="line-number">23</span><br><span class="line-number">24</span><br><span class="line-number">25</span><br><span class="line-number">26</span><br><span class="line-number">27</span><br><span class="line-number">28</span><br><span class="line-number">29</span><br></div></div><p>也可用 <code>import &quot;litos-ui/login&quot;</code> 按需注册 Login 及其表单和图标组件。SSR 应用请在客户端加载。浏览器需支持 <code>ElementInternals</code>，iOS 和 iPadOS 需为 16.4 或更新版本。</p><h2 id="基础用法" tabindex="-1">基础用法 <a class="header-anchor" href="#基础用法" aria-label="Permalink to &quot;基础用法&quot;">​</a></h2><p>用 <code>logo-src</code> 设置顶部 Logo，用 <code>image-src</code> 设置右侧图片。右图支持 PNG、JPG 和 GIF，组件宽度达到 <code>38rem</code> 时显示。</p><p>传入 <code>description=&quot;请使用企业账号登录。&quot;</code> 可在标题下显示说明。</p><p>演示邮箱为 <code>demo@example.com</code>，密码为 <code>demo123</code>。手机登录可选择美国 <code>+1</code> 后输入 <code>2025550142</code>。手机和邮箱演示的验证码均为 <code>123456</code>，发码、重置密码和注册均为模拟操作。</p><p>手机号区号可选中国大陆 <code>+86</code>（默认）、中国香港 <code>+852</code>、马来西亚 <code>+60</code>、新加坡 <code>+65</code> 和美国 <code>+1</code>。</p>`,10)),a(d,null,{default:l(()=>[a(y,{label:"登录演示","enter-label":"全屏","exit-label":"退出全屏"},{default:l(()=>[e("div",{ref_key:"example",ref:m},[t[0]||(t[0]=e("l-code-preview",null,[e("textarea",{lang:"html"},`  <l-login logo-alt="LitosUI" show-terms show-privacy terms-url="https://hwgai.tech/terms?returnTo=/login">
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
`)])],-1)),e("p",{role:"status",lang:p.value},L(u.value?P(F)[p.value][u.value]:""),9,I)],512)]),_:1})]),_:1}),t[9]||(t[9]=c('<p>用 <code>show-terms</code> 和 <code>show-privacy</code> 控制协议是否显示。设置 <code>terms-url</code> 或 <code>privacy-url</code> 后，对应链接会在新标签页打开。没有有效地址时，应用可监听 <code>agreement-click</code> 并根据 <code>detail.type</code> 打开对应协议。显示协议时需勾选同意才能登录，切换显示项后需重新勾选。</p><p>登录表单通过 <code>autocomplete=&quot;off&quot;</code> 请求关闭自动填充，部分浏览器或密码管理器仍可能填入已保存的凭据。</p><p>生产环境请使用 HTTPS，由服务端校验账号密码。不要记录或持久化密码，也不要将服务器原始错误消息直接展示给用户。</p><h2 id="浏览器历史" tabindex="-1">浏览器历史 <a class="header-anchor" href="#浏览器历史" aria-label="Permalink to &quot;浏览器历史&quot;">​</a></h2><p>添加 <code>sync-history</code>，组件会根据 URL 的 <code>view</code> 参数显示表单。点击「前往注册」或「忘记密码」后，可以用浏览器前进和后退切换。独立登录页可开启此属性，已有应用路由的页面可直接用路由更新 <code>login.view</code>。</p>',5)),a(d,null,{default:l(()=>[...t[1]||(t[1]=[e("l-code-preview",null,[e("textarea",{lang:"html"},`  <l-login sync-history show-method-switch="false" show-image="false"></l-login>
`)],-1)])]),_:1}),t[10]||(t[10]=c('<h2 id="顺序调整" tabindex="-1">顺序调整 <a class="header-anchor" href="#顺序调整" aria-label="Permalink to &quot;顺序调整&quot;">​</a></h2><p>使用 <code>view</code> 选择表单，<code>login-method</code> 选择登录方式，<code>show-method-switch=&quot;false&quot;</code> 隐藏方式切换入口。找回密码和注册都需要邮箱、验证码、密码和确认密码。</p><p>添加 <code>reverse</code> 将插图移到左侧，省略时插图在右侧。使用 <code>show-image=&quot;false&quot;</code> 或省略 <code>image-src</code> 时，表单在登录区域居中。用 <code>--l-login-background</code> 设置整个区域的背景，可传入颜色或渐变。</p><p>原来的 <code>direction=&quot;left&quot;</code> 改写为 <code>reverse</code>。动态切换时用 <code>login.toggleAttribute(&quot;reverse&quot;, enabled)</code> 传入布尔值。</p><p>在演示中切换图片位置，或隐藏图片查看表单居中效果。组件宽度不足 <code>38rem</code> 时会自动隐藏图片。</p>',5)),a(d,null,{default:l(()=>[a(y,{label:"表单与图片布局演示","enter-label":"全屏","exit-label":"退出全屏"},{default:l(()=>[e("div",{ref_key:"layoutExample",ref:b},[...t[2]||(t[2]=[e("l-code-preview",null,[e("textarea",{lang:"html"},`  <l-radio-group gap="16" value="left" aria-label="图片布局" style="flex-wrap: wrap; margin-block-end: .75rem">
    <l-radio value="left">左侧</l-radio>
    <l-radio value="right">右侧</l-radio>
    <l-radio value="hidden">隐藏</l-radio>
  </l-radio-group>
  <l-login reverse show-method-switch="false"></l-login>
`),e("div",{class:"source"},[e("textarea",{lang:"html"},`  <l-login reverse image-src="/images/login.jpg" show-method-switch="false"></l-login>
  <l-login view="register" show-image="false" style="--l-login-background: #f3f6fc"></l-login>
`)])],-1)])],512)]),_:1})]),_:1}),t[11]||(t[11]=e("h2",{id:"隐藏注册和找回密码入口",tabindex:"-1"},[o("隐藏注册和找回密码入口 "),e("a",{class:"header-anchor",href:"#隐藏注册和找回密码入口","aria-label":'Permalink to "隐藏注册和找回密码入口"'},"​")],-1)),t[12]||(t[12]=e("p",null,[o("用 "),e("code",null,'allow-register="false"'),o(" 隐藏「前往注册」，用 "),e("code",null,'allow-forgot-password="false"'),o(" 隐藏「忘记密码」。仍可通过 "),e("code",null,"view"),o(" 选择表单。")],-1)),a(d,null,{default:l(()=>[...t[3]||(t[3]=[e("l-code-preview",null,[e("textarea",{lang:"html"},`  <l-login
    allow-register="false"
    allow-forgot-password="false"
    show-image="false"
  ></l-login>
`)],-1)])]),_:1}),t[13]||(t[13]=e("h2",{id:"配置手机号区号",tabindex:"-1"},[o("配置手机号区号 "),e("a",{class:"header-anchor",href:"#配置手机号区号","aria-label":'Permalink to "配置手机号区号"'},"​")],-1)),t[14]||(t[14]=e("p",null,[o("把区号数组赋给 "),e("code",null,"login.dialCodeOptions"),o("。用 "),e("code",null,"default-dial-code"),o(" 设置默认区号，用 "),e("code",null,'allow-dial-code-select="false"'),o(" 将区号固定为默认值。")],-1)),a(d,null,{default:l(()=>[e("div",{ref_key:"dialCodeExample",ref:k},[...t[4]||(t[4]=[e("l-code-preview",null,[e("textarea",{lang:"html"},`  <l-login
    id="login-dial-codes"
    login-method="phone"
    show-method-switch="false"
    show-image="false"
    default-dial-code="+852"
  ></l-login>
`),e("div",{class:"source"},[e("textarea",{lang:"html"},`  <l-login id="login-dial-codes" login-method="phone" default-dial-code="+852"></l-login>
`),e("textarea",{lang:"js"},`  const login = document.querySelector("#login-dial-codes");
  login.dialCodeOptions = [
    { dialCode: "+86", label: "中国大陆" },
    { dialCode: "+852", label: "香港" },
  ];
`)])],-1)])],512)]),_:1}),t[15]||(t[15]=e("h2",{id:"加载状态",tabindex:"-1"},[o("加载状态 "),e("a",{class:"header-anchor",href:"#加载状态","aria-label":'Permalink to "加载状态"'},"​")],-1)),t[16]||(t[16]=e("p",null,[o("设置 "),e("code",null,"loading"),o(" 后，提交按钮显示加载图标，并保留当前按钮文字。可通过 "),e("code",null,"loading-text"),o(" 自定义加载时的文字，例如 "),e("code",null,'loading-text="正在验证…"'),o("。")],-1)),a(d,null,{default:l(()=>[...t[5]||(t[5]=[e("l-code-preview",null,[e("textarea",{lang:"html"},`  <l-login show-method-switch="false" loading></l-login>
`)],-1)])]),_:1}),t[17]||(t[17]=e("h2",{id:"禁用状态",tabindex:"-1"},[o("禁用状态 "),e("a",{class:"header-anchor",href:"#禁用状态","aria-label":'Permalink to "禁用状态"'},"​")],-1)),t[18]||(t[18]=e("p",null,[o("设置 "),e("code",null,"disabled"),o(" 可禁用输入和提交。运行时设置 "),e("code",null,"login.disabled = false"),o(" 可恢复操作。")],-1)),a(d,null,{default:l(()=>[...t[6]||(t[6]=[e("l-code-preview",null,[e("textarea",{lang:"html"},`  <l-login heading="暂停登录" disabled></l-login>
`)],-1)])]),_:1}),t[19]||(t[19]=e("h2",{id:"自定义错误提示",tabindex:"-1"},[o("自定义错误提示 "),e("a",{class:"header-anchor",href:"#自定义错误提示","aria-label":'Permalink to "自定义错误提示"'},"​")],-1)),t[20]||(t[20]=e("p",null,[o("邮箱、手机号和验证码格式有误时，会在对应字段显示提示。可用 "),e("code",null,"error-text"),o(" 显示业务失败提示，输入 "),e("code",null,"demo@example.com"),o(" 和任意非空密码，再点击登录体验。")],-1)),a(d,null,{default:l(()=>[e("div",{ref_key:"errorExample",ref:E},[...t[7]||(t[7]=[e("l-code-preview",null,[e("textarea",{lang:"html"},`  <l-login id="login-with-error" show-method-switch="false"></l-login>
`),e("div",{class:"source"},[e("textarea",{lang:"html"},`  <l-login id="login-with-error" show-method-switch="false"></l-login>
`),e("textarea",{lang:"js"},`  const login = document.querySelector("#login-with-error");
  login.addEventListener("submit", () => {
    login.setAttribute("error-text", "此账号暂时无法登录，请联系管理员。");
  });
`)])],-1)])],512)]),_:1}),t[21]||(t[21]=c('<h2 id="api" tabindex="-1">API <a class="header-anchor" href="#api" aria-label="Permalink to &quot;API&quot;">​</a></h2><h3 id="login-attributes" tabindex="-1">Login Attributes <a class="header-anchor" href="#login-attributes" aria-label="Permalink to &quot;Login Attributes&quot;">​</a></h3><table tabindex="0"><thead><tr><th>名称</th><th>类型</th><th>默认值</th><th>说明</th></tr></thead><tbody><tr><td><code>view</code></td><td><code>&quot;login&quot; | &quot;forgot-password&quot; | &quot;register&quot;</code></td><td><code>&quot;login&quot;</code></td><td>当前显示的表单。</td></tr><tr><td><code>sync-history</code></td><td><code>boolean</code></td><td><code>false</code></td><td>属性存在时，通过 URL 的 <code>view</code> 参数同步表单和浏览器历史。没有有效的 <code>view</code> 参数时显示登录表单。</td></tr><tr><td><code>login-method</code></td><td><code>&quot;email&quot; | &quot;phone&quot;</code></td><td><code>&quot;email&quot;</code></td><td>登录表单的当前方式。</td></tr><tr><td><code>default-dial-code</code></td><td><code>string</code></td><td><code>&quot;+86&quot;</code></td><td>默认区号，列表中无匹配时使用首项。运行时修改会切换到新默认项。</td></tr><tr><td><code>allow-dial-code-select</code></td><td><code>&quot;true&quot; | &quot;false&quot;</code></td><td><code>&quot;true&quot;</code></td><td>设为 <code>&quot;false&quot;</code> 时禁用区号下拉框，本地号码使用默认区号。</td></tr><tr><td><code>show-method-switch</code></td><td><code>&quot;true&quot; | &quot;false&quot;</code></td><td><code>&quot;true&quot;</code></td><td>在登录表单显示邮箱和手机切换入口。</td></tr><tr><td><code>allow-register</code></td><td><code>&quot;true&quot; | &quot;false&quot;</code></td><td><code>&quot;true&quot;</code></td><td>在邮箱登录表单显示「前往注册」。</td></tr><tr><td><code>allow-forgot-password</code></td><td><code>&quot;true&quot; | &quot;false&quot;</code></td><td><code>&quot;true&quot;</code></td><td>在邮箱登录表单显示「忘记密码」。</td></tr><tr><td><code>show-image</code></td><td><code>&quot;true&quot; | &quot;false&quot;</code></td><td><code>&quot;true&quot;</code></td><td>是否允许显示插图层。窄屏仍隐藏插图。</td></tr><tr><td><code>reverse</code></td><td><code>boolean</code></td><td><code>false</code></td><td>属性存在时插图在左侧，省略时在右侧。</td></tr><tr><td><code>heading</code></td><td><code>string</code></td><td>随表单和语言变化</td><td>表单标题；空值或移除时使用默认文案。</td></tr><tr><td><code>description</code></td><td><code>string</code></td><td>未设置</td><td>标题下方的纯文字说明。不传、传空白或移除该属性时隐藏。</td></tr><tr><td><code>locale</code></td><td><code>string</code></td><td><code>zh-CN</code></td><td><code>en</code>（含 <code>en-US</code> 等英文语言标记）使用英文；其余使用中文。</td></tr><tr><td><code>disabled</code></td><td><code>boolean</code></td><td><code>false</code></td><td>属性存在时禁用输入、提交和获取验证码。</td></tr><tr><td><code>loading</code></td><td><code>boolean</code></td><td><code>false</code></td><td>由调用方设置。加载期间输入框只读，提交和获取验证码均不可用。</td></tr><tr><td><code>loading-text</code></td><td><code>string</code></td><td>当前提交按钮文字</td><td>加载图标旁的文字，支持动态修改。</td></tr><tr><td><code>error-text</code></td><td><code>string</code></td><td>空字符串</td><td>显示调用方设置的错误文案。设为空白或移除属性可隐藏提示。</td></tr><tr><td><code>logo-src</code></td><td><code>string</code></td><td>未设置</td><td>顶部 Logo 地址。可用 <code>setAttribute()</code> 换图。未设置、清空或加载失败时隐藏 Logo。</td></tr><tr><td><code>logo-alt</code></td><td><code>string</code></td><td>空字符串</td><td>Logo 的替代文本。</td></tr><tr><td><code>image-src</code></td><td><code>string</code></td><td>未设置</td><td>插图地址，支持 PNG、JPG 和 GIF。可用 <code>setAttribute()</code> 换图；未设置、清空或加载失败时仅显示表单。</td></tr><tr><td><code>image-alt</code></td><td><code>string</code></td><td>空字符串</td><td>插图替代文本；装饰性图片可留空。</td></tr><tr><td><code>show-terms</code></td><td><code>boolean</code></td><td><code>false</code></td><td>属性存在时显示服务协议入口。</td></tr><tr><td><code>show-privacy</code></td><td><code>boolean</code></td><td><code>false</code></td><td>属性存在时显示隐私协议入口。</td></tr><tr><td><code>terms-url</code></td><td><code>string</code></td><td>空</td><td>服务协议地址，支持 HTTP(S) 和可解析为 HTTP(S) 的相对地址。留空或无效时触发 <code>agreement-click</code>。</td></tr><tr><td><code>privacy-url</code></td><td><code>string</code></td><td>空</td><td>隐私协议地址，支持 HTTP(S) 和可解析为 HTTP(S) 的相对地址。留空或无效时触发 <code>agreement-click</code>。</td></tr></tbody></table><h3 id="login-properties" tabindex="-1">Login Properties <a class="header-anchor" href="#login-properties" aria-label="Permalink to &quot;Login Properties&quot;">​</a></h3><table tabindex="0"><thead><tr><th>名称</th><th>类型</th><th>默认值</th><th>说明</th></tr></thead><tbody><tr><td><code>view</code></td><td><code>LoginView</code></td><td><code>&quot;login&quot;</code></td><td>读取或设置当前表单，同步到 <code>view</code>。</td></tr><tr><td><code>syncHistory</code></td><td><code>boolean</code></td><td><code>false</code></td><td>读写浏览器历史同步状态，并反映到 <code>sync-history</code>。</td></tr><tr><td><code>loginMethod</code></td><td><code>LoginMethod</code></td><td><code>&quot;email&quot;</code></td><td>读取或设置当前登录方式，同步到 <code>login-method</code>。</td></tr><tr><td><code>defaultDialCode</code></td><td><code>string</code></td><td><code>&quot;+86&quot;</code></td><td>读写默认区号，同步到 <code>default-dial-code</code>。写入 <code>null</code> 或 <code>undefined</code> 可移除该属性。</td></tr><tr><td><code>allowDialCodeSelect</code></td><td><code>boolean</code></td><td><code>true</code></td><td>读写是否允许选择区号，同步到 <code>allow-dial-code-select</code>。</td></tr><tr><td><code>dialCodeOptions</code></td><td><code>readonly LoginDialCodeOption[]</code></td><td>内置五个区号</td><td>直接赋数组替换列表，读取时返回副本。写入 <code>null</code>、<code>undefined</code> 或没有有效选项的数组可恢复内置列表。若仍包含当前选项且允许切换，则保留当前区号。</td></tr><tr><td><code>disabled</code></td><td><code>boolean</code></td><td><code>false</code></td><td>读写并同步同名 HTML 属性。</td></tr><tr><td><code>loading</code></td><td><code>boolean</code></td><td><code>false</code></td><td>读写主动加载状态并同步同名 HTML 属性。</td></tr></tbody></table><p><code>LoginDialCodeOption</code> 接受 <code>{ dialCode: string, label?: string }</code>。区号可带 <code>+</code>，首位为 1–9，共 1–3 位数字。重复区号保留首项，<code>label</code> 省略时仅显示区号。</p><h3 id="login-events" tabindex="-1">Login Events <a class="header-anchor" href="#login-events" aria-label="Permalink to &quot;Login Events&quot;">​</a></h3><table tabindex="0"><thead><tr><th>名称</th><th>说明</th></tr></thead><tbody><tr><td><code>submit</code></td><td>表单校验通过后触发，<code>detail</code> 为 <code>LoginSubmitDetail</code>，从 <code>action</code> 和 <code>params</code> 获取业务参数。</td></tr><tr><td><code>send-code</code></td><td>点击获取验证码且联系方式有效时触发，<code>detail</code> 为 <code>LoginSendCodeDetail</code>，<code>params</code> 为 <code>{ phone, dialCode? }</code> 或 <code>{ email, purpose }</code>。</td></tr><tr><td><code>agreement-click</code></td><td>点击未配置有效地址的协议入口时触发，可冒泡并穿过 Shadow DOM。<code>event.detail</code> 为 <code>LoginAgreementClickDetail</code>，其中 <code>type</code> 是 <code>terms</code> 或 <code>privacy</code>。</td></tr></tbody></table><p>提交事件的 <code>action</code> 与参数如下。验证码须为 6 位数字，以字符串提交并保留前导零。确认密码仅用于组件内校验。</p><table tabindex="0"><thead><tr><th><code>action</code></th><th>操作</th><th><code>params</code></th></tr></thead><tbody><tr><td><code>login</code></td><td>邮箱登录</td><td><code>{ username, password }</code>，其中 <code>username</code> 是邮箱。</td></tr><tr><td><code>phone-login</code></td><td>手机登录</td><td><code>{ phone, dialCode?, code }</code></td></tr><tr><td><code>register</code></td><td>注册</td><td><code>{ email, code, password }</code></td></tr><tr><td><code>reset-password</code></td><td>重置密码</td><td><code>{ email, code, password }</code>，其中 <code>password</code> 是新密码。</td></tr></tbody></table><p>发送邮箱验证码时，<code>purpose</code> 为 <code>forgot-password</code> 或 <code>register</code>。</p><p>手机发码和登录时，本地号码放在 <code>params.phone</code>，所选区号单独放在 <code>params.dialCode</code>。例如选择 <code>+1</code> 后输入 <code>2025550142</code>，会得到 <code>{ phone: &quot;2025550142&quot;, dialCode: &quot;+1&quot; }</code>。马来西亚本地号码开头的 <code>0</code> 会去掉。直接输入带 <code>+</code> 的完整号码时，<code>phone</code> 保留完整号码，<code>dialCode</code> 省略。</p><p>两种事件均可冒泡并穿过 Shadow DOM。调用方负责发起请求、处理结果，可通过 <code>login.loading</code>、<code>error-text</code> 和 <code>login.reset()</code> 更新界面。</p><p>原来的认证和发码回调改用这两个事件，业务成功后的跳转等操作在应用处理请求结果时执行。事件类型可从总入口或 <code>litos-ui/login</code> 导入。</p><h3 id="login-methods" tabindex="-1">Login Methods <a class="header-anchor" href="#login-methods" aria-label="Permalink to &quot;Login Methods&quot;">​</a></h3><table tabindex="0"><thead><tr><th>名称</th><th>说明</th></tr></thead><tbody><tr><td><code>reset()</code></td><td>清空输入值和校验提示，恢复默认区号，取消协议勾选并隐藏密码。</td></tr></tbody></table><h3 id="login-slots" tabindex="-1">Login Slots <a class="header-anchor" href="#login-slots" aria-label="Permalink to &quot;Login Slots&quot;">​</a></h3><table tabindex="0"><thead><tr><th>名称</th><th>说明</th></tr></thead><tbody><tr><td><code>brand</code></td><td>自定义品牌内容，优先于 <code>logo-src</code> 显示。</td></tr><tr><td><code>language</code></td><td>顶栏右侧的语言切换控件。由应用通过 <code>locale</code> 更新组件语言。</td></tr><tr><td><code>footer</code></td><td>表单底部内容，可放置忘记密码或注册链接。</td></tr></tbody></table><h3 id="css-variables" tabindex="-1">CSS Variables <a class="header-anchor" href="#css-variables" aria-label="Permalink to &quot;CSS Variables&quot;">​</a></h3><table tabindex="0"><thead><tr><th>名称</th><th>默认值</th><th>说明</th></tr></thead><tbody><tr><td><code>--l-login-max-width</code></td><td><code>26rem</code></td><td>表单最大宽度。</td></tr><tr><td><code>--l-login-padding</code></td><td><code>clamp(1rem, 4cqi, 2rem)</code></td><td>表单内边距。</td></tr><tr><td><code>--l-login-min-height</code></td><td>双栏 <code>30rem</code>，单栏随内容</td><td>登录区域最小高度，整页布局可设为 <code>100dvh</code>。</td></tr><tr><td><code>--l-login-background</code></td><td><code>var(--l-fill-secondary-color, #f5f5f5)</code></td><td>整个登录区域的背景，支持颜色和渐变。</td></tr><tr><td><code>--l-form-control-height</code></td><td><code>40px</code></td><td>控制输入框和表单按钮高度，最小为 <code>3rem</code>。登录方式切换按钮使用独立的 <code>2.5rem</code> 最小高度。</td></tr><tr><td><code>--l-login-method-text-color</code></td><td><code>#fff</code></td><td>覆盖选中项的文字和图标颜色。</td></tr></tbody></table><h3 id="css-parts" tabindex="-1">CSS Parts <a class="header-anchor" href="#css-parts" aria-label="Permalink to &quot;CSS Parts&quot;">​</a></h3><p><code>form</code>、<code>header</code>、<code>heading</code>、<code>description</code>、<code>logo</code>、<code>method-switch</code>、<code>username</code>（邮箱）、<code>password</code>、<code>phone</code>、<code>dial-code</code>（电话区号）、<code>code</code>、<code>confirmation</code>、<code>send-code</code>、<code>reveal</code>、<code>agreements</code>、<code>terms-link</code>、<code>privacy-link</code>、<code>submit</code>、<code>error</code>、<code>visual</code>、<code>image</code>。插图默认以 <code>object-fit: cover</code> 填满图片区域，可通过 <code>::part(image)</code> 调整裁剪方式。</p>',22))])}}});export{j as __pageData,R as default};
