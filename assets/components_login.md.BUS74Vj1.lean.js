import{v as f,x as y,C as v,o as q,c as w,a2 as p,E as a,w as s,j as e,t as x,k as S,a as o,p as c,P as L,g as u}from"./chunks/framework.DBq8O7k4.js";import{L as E,l as P,b as _,a as T,c as C}from"./chunks/login-demo-layout.OttkC6Y1.js";const F=["lang"],D=JSON.parse('{"title":"Login 登录","description":"","frontmatter":{},"headers":[],"relativePath":"components/login.md","filePath":"components/login.md","lastUpdated":1796482497000}'),A={name:"components/login.md"},M=Object.assign(A,{setup(I){const b=c(null),m=c(null),k=c(null),h=c("zh-CN"),g=c(null),l=new AbortController;let d;return f(async()=>{var t,n;if(await L(),l.signal.aborted)return;_(m.value,u("/login-illustration.jpg"),l.signal);const r=(t=k.value)==null?void 0:t.querySelector("l-login");r==null||r.addEventListener("submit",()=>{r.setAttribute("error-text","此账号暂时无法登录，请联系管理员。")},{signal:l.signal}),d=(n=b.value)==null?void 0:n.querySelector("l-login"),d&&(d.setAttribute("image-src",u("/login-illustration.jpg")),d.setAttribute("logo-src",u("/logo.svg")),T(d,i=>{h.value=i},l.signal),d.addEventListener("agreement-click",({detail:i})=>{(i==null?void 0:i.type)==="privacy"&&window.open("https://hwgai.tech/privacy?returnTo=/login","_blank","noopener,noreferrer")},{signal:l.signal}),C(d,i=>{g.value=i},l.signal))}),y(()=>{l.abort(),d==null||d.reset()}),(r,t)=>{const n=v("ClientOnly");return q(),w("div",null,[t[6]||(t[6]=p("",9)),a(n,null,{default:s(()=>[a(E,{label:"登录演示","enter-label":"全屏","exit-label":"退出全屏"},{default:s(()=>[e("div",{ref_key:"example",ref:b},[t[0]||(t[0]=e("l-code-preview",null,[e("textarea",{lang:"html"},`  <l-login logo-alt="LitosUI" show-terms show-privacy terms-url="https://hwgai.tech/terms?returnTo=/login">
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
`)])],-1)),e("p",{role:"status",lang:h.value},x(g.value?S(P)[h.value][g.value]:""),9,F)],512)]),_:1})]),_:1}),t[7]||(t[7]=p("",5)),a(n,null,{default:s(()=>[...t[1]||(t[1]=[e("l-code-preview",null,[e("textarea",{lang:"html"},`  <l-login sync-history show-method-switch="false" show-image="false"></l-login>
`)],-1)])]),_:1}),t[8]||(t[8]=p("",5)),a(n,null,{default:s(()=>[a(E,{label:"表单与图片布局演示","enter-label":"全屏","exit-label":"退出全屏"},{default:s(()=>[e("div",{ref_key:"layoutExample",ref:m},[...t[2]||(t[2]=[e("l-code-preview",null,[e("textarea",{lang:"html"},`  <l-radio-group gap="16" value="left" aria-label="图片布局" style="flex-wrap: wrap; margin-block-end: .75rem">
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
`)])],-1)])],512)]),_:1}),t[15]||(t[15]=p("",20))])}}});export{D as __pageData,M as default};
