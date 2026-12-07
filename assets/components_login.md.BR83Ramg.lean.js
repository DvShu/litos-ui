import{v,x as w,C as x,o as C,c as S,a2 as c,E as a,w as l,j as e,t as L,k as P,a as o,p as r,P as T,g as h}from"./chunks/framework.DBq8O7k4.js";import{L as y,l as F,b as A,a as _,c as O}from"./chunks/login-demo-layout.ec3mK4UF.js";const I=["lang"],j=JSON.parse('{"title":"Login 登录","description":"","frontmatter":{},"headers":[],"relativePath":"components/login.md","filePath":"components/login.md","lastUpdated":1796619489000}'),D={name:"components/login.md"},R=Object.assign(D,{setup(N){const m=r(null),b=r(null),k=r(null),E=r(null),p=r("zh-CN"),u=r(null),s=new AbortController;let n;return v(async()=>{var d,f,q;if(await T(),s.signal.aborted)return;A(b.value,h("/login-illustration.jpg"),s.signal);const g=(d=k.value)==null?void 0:d.querySelector("l-login");g&&(g.dialCodeOptions=[{dialCode:"+86",label:"中国大陆"},{dialCode:"+852",label:"香港"}]);const t=(f=E.value)==null?void 0:f.querySelector("l-login");t==null||t.addEventListener("submit",()=>{t.setAttribute("error-text","此账号暂时无法登录，请联系管理员。")},{signal:s.signal}),n=(q=m.value)==null?void 0:q.querySelector("l-login"),n&&(n.setAttribute("image-src",h("/login-illustration.jpg")),n.setAttribute("logo-src",h("/logo.svg")),_(n,i=>{p.value=i},s.signal),n.addEventListener("agreement-click",({detail:i})=>{(i==null?void 0:i.type)==="privacy"&&window.open("https://hwgai.tech/privacy?returnTo=/login","_blank","noopener,noreferrer")},{signal:s.signal}),O(n,i=>{u.value=i},s.signal))}),w(()=>{s.abort(),n==null||n.reset()}),(g,t)=>{const d=x("ClientOnly");return C(),S("div",null,[t[8]||(t[8]=c("",10)),a(d,null,{default:l(()=>[a(y,{label:"登录演示","enter-label":"全屏","exit-label":"退出全屏"},{default:l(()=>[e("div",{ref_key:"example",ref:m},[t[0]||(t[0]=e("l-code-preview",null,[e("textarea",{lang:"html"},`  <l-login logo-alt="LitosUI" show-terms show-privacy terms-url="https://hwgai.tech/terms?returnTo=/login">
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
`)])],-1)),e("p",{role:"status",lang:p.value},L(u.value?P(F)[p.value][u.value]:""),9,I)],512)]),_:1})]),_:1}),t[9]||(t[9]=c("",5)),a(d,null,{default:l(()=>[...t[1]||(t[1]=[e("l-code-preview",null,[e("textarea",{lang:"html"},`  <l-login sync-history show-method-switch="false" show-image="false"></l-login>
`)],-1)])]),_:1}),t[10]||(t[10]=c("",5)),a(d,null,{default:l(()=>[a(y,{label:"表单与图片布局演示","enter-label":"全屏","exit-label":"退出全屏"},{default:l(()=>[e("div",{ref_key:"layoutExample",ref:b},[...t[2]||(t[2]=[e("l-code-preview",null,[e("textarea",{lang:"html"},`  <l-radio-group gap="16" value="left" aria-label="图片布局" style="flex-wrap: wrap; margin-block-end: .75rem">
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
`)])],-1)])],512)]),_:1}),t[21]||(t[21]=c("",22))])}}});export{j as __pageData,R as default};
