import{v as y,x as f,C as v,o as w,c as q,a2 as p,E as a,w as s,j as e,t as x,k as L,a as o,p as c,P as S,g as u}from"./chunks/framework.DBq8O7k4.js";import{L as E,l as T,b as P,c as _,a as F}from"./chunks/login-demo-layout.Dt0rzwXA.js";const C=["lang"],N=JSON.parse('{"title":"Login","description":"","frontmatter":{},"headers":[],"relativePath":"en/components/login.md","filePath":"en/components/login.md","lastUpdated":1796658824000}'),A={name:"en/components/login.md"},U=Object.assign(A,{setup(I){const m=c(null),b=c(null),k=c(null),h=c("en"),g=c(null),i=new AbortController;let n;return y(async()=>{var t,d;if(await S(),i.signal.aborted)return;P(b.value,u("/login-illustration.jpg"),i.signal);const r=(t=k.value)==null?void 0:t.querySelector("l-login");r==null||r.addEventListener("submit",()=>{r.setAttribute("error-text","This account is temporarily unavailable. Contact your administrator.")},{signal:i.signal}),n=(d=m.value)==null?void 0:d.querySelector("l-login"),n&&(n.setAttribute("image-src",u("/login-illustration.jpg")),n.setAttribute("logo-src",u("/logo.svg")),_(n,l=>{h.value=l},i.signal),n.addEventListener("agreement-click",({detail:l})=>{(l==null?void 0:l.type)==="privacy"&&window.open("https://hwgai.tech/privacy?returnTo=/login","_blank","noopener,noreferrer")},{signal:i.signal}),F(n,l=>{g.value=l},i.signal))}),f(()=>{i.abort(),n==null||n.reset()}),(r,t)=>{const d=v("ClientOnly");return w(),q("div",null,[t[6]||(t[6]=p("",9)),a(d,null,{default:s(()=>[a(E,{label:"Login demo","enter-label":"Fullscreen","exit-label":"Exit fullscreen"},{default:s(()=>[e("div",{ref_key:"example",ref:m},[t[0]||(t[0]=e("l-code-preview",null,[e("textarea",{lang:"html"},`  <l-login locale="en" logo-alt="LitosUI" show-terms show-privacy terms-url="https://hwgai.tech/terms?returnTo=/login">
    <div slot="language" class="login-demo-language" role="group" aria-label="Sign-in language">
      <button type="button" value="en" lang="en" aria-pressed="true">EN</button>
      <button type="button" value="zh-CN" lang="zh-CN" aria-pressed="false">中文</button>
    </div>
  </l-login>
`),e("div",{class:"source"},[e("textarea",{lang:"html"},`  <l-login locale="en" logo-src="/images/logo.svg" logo-alt="Your brand" image-src="/images/login.jpg" show-terms show-privacy terms-url="/terms?returnTo=/login">
    <div slot="language" role="group" aria-label="Sign-in language">
      <button type="button" value="en" lang="en" aria-pressed="true">EN</button>
      <button type="button" value="zh-CN" lang="zh-CN" aria-pressed="false">中文</button>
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
`)])],-1)),e("p",{role:"status",lang:h.value},x(g.value?L(T)[h.value][g.value]:""),9,C)],512)]),_:1})]),_:1}),t[7]||(t[7]=p("",4)),a(d,null,{default:s(()=>[...t[1]||(t[1]=[e("l-code-preview",null,[e("textarea",{lang:"html"},`  <l-login locale="en" sync-history show-method-switch="false" show-image="false"></l-login>
`)],-1)])]),_:1}),t[8]||(t[8]=p("",5)),a(d,null,{default:s(()=>[a(E,{label:"Form and image layout demo","enter-label":"Fullscreen","exit-label":"Exit fullscreen"},{default:s(()=>[e("div",{ref_key:"layoutExample",ref:b},[...t[2]||(t[2]=[e("l-code-preview",null,[e("textarea",{lang:"html"},`  <l-radio-group gap="16" value="left" aria-label="Image layout" style="flex-wrap: wrap; margin-block-end: .75rem">
    <l-radio value="left">Left</l-radio>
    <l-radio value="right">Right</l-radio>
    <l-radio value="hidden">Hidden</l-radio>
  </l-radio-group>
  <l-login locale="en" reverse show-method-switch="false"></l-login>
`),e("div",{class:"source"},[e("textarea",{lang:"html"},`  <l-login locale="en" reverse image-src="/images/login.jpg" show-method-switch="false"></l-login>
  <l-login locale="en" view="register" show-image="false" style="--l-login-background: #f3f6fc"></l-login>
`)])],-1)])],512)]),_:1})]),_:1}),t[9]||(t[9]=e("h2",{id:"加载状态",tabindex:"-1"},[o("加载状态 "),e("a",{class:"header-anchor",href:"#加载状态","aria-label":'Permalink to "加载状态"'},"​")],-1)),t[10]||(t[10]=e("p",null,[o("设置 "),e("code",null,"loading"),o(" 后，提交按钮显示加载图标，并保留当前按钮文字。可通过 "),e("code",null,"loading-text"),o(" 自定义加载时的文字，例如 "),e("code",null,'loading-text="正在验证…"'),o("。")],-1)),a(d,null,{default:s(()=>[...t[3]||(t[3]=[e("l-code-preview",null,[e("textarea",{lang:"html"},`  <l-login locale="en" show-method-switch="false" loading></l-login>
`)],-1)])]),_:1}),t[11]||(t[11]=e("h2",{id:"禁用状态",tabindex:"-1"},[o("禁用状态 "),e("a",{class:"header-anchor",href:"#禁用状态","aria-label":'Permalink to "禁用状态"'},"​")],-1)),t[12]||(t[12]=e("p",null,[o("设置 "),e("code",null,"disabled"),o(" 可禁用输入和提交。运行时设置 "),e("code",null,"login.disabled = false"),o(" 可恢复操作。")],-1)),a(d,null,{default:s(()=>[...t[4]||(t[4]=[e("l-code-preview",null,[e("textarea",{lang:"html"},`  <l-login locale="en" disabled></l-login>
`)],-1)])]),_:1}),t[13]||(t[13]=e("h2",{id:"自定义错误提示",tabindex:"-1"},[o("自定义错误提示 "),e("a",{class:"header-anchor",href:"#自定义错误提示","aria-label":'Permalink to "自定义错误提示"'},"​")],-1)),t[14]||(t[14]=e("p",null,[o("用 "),e("code",null,"error-text"),o(" 设置提交失败时显示的文案。输入 "),e("code",null,"demo@example.com"),o(" 和任意 8～30 个字符的密码，再点击登录查看提示。")],-1)),a(d,null,{default:s(()=>[e("div",{ref_key:"errorExample",ref:k},[...t[5]||(t[5]=[e("l-code-preview",null,[e("textarea",{lang:"html"},`  <l-login id="login-with-error" locale="en" show-method-switch="false"></l-login>
`),e("div",{class:"source"},[e("textarea",{lang:"html"},`  <l-login id="login-with-error" locale="en" show-method-switch="false"></l-login>
`),e("textarea",{lang:"js"},`  const login = document.querySelector("#login-with-error");
  login.addEventListener("submit", () => {
    login.setAttribute("error-text", "This account is temporarily unavailable. Contact your administrator.");
  });
`)])],-1)])],512)]),_:1}),t[15]||(t[15]=p("",20))])}}});export{N as __pageData,U as default};
