import{v as S,x as P,C as T,o as F,c as L,a2 as h,E as a,w as l,j as e,t as _,k as A,a as d,p as r,P as M,g as p}from"./chunks/framework.DBq8O7k4.js";import{L as C,l as D,b as O,a as j}from"./chunks/login-demo-layout.DrMbOxYv.js";const B=["lang"],H=JSON.parse('{"title":"Login 登录","description":"","frontmatter":{},"headers":[],"relativePath":"components/login.md","filePath":"components/login.md","lastUpdated":1796657129000}'),N={name:"components/login.md"},J=Object.assign(N,{setup(I){const m=r(null),b=r(null),k=r(null),q=r(null),f=r(null),u=r("zh-CN"),g=r(null),i=new AbortController;let n;return S(async()=>{var v,y,E,x,w;if(await M(),i.signal.aborted)return;O(k.value,p("/login-illustration.jpg"),i.signal);const c=(v=b.value)==null?void 0:v.querySelector("l-login");(y=c==null?void 0:c.querySelector('select[slot="language"]'))==null||y.addEventListener("change",s=>{c.setAttribute("locale",s.currentTarget.value)},{signal:i.signal});const t=(E=q.value)==null?void 0:E.querySelector("l-login");t&&(t.dialCodeOptions=[{dialCode:"+86",label:"中国大陆"},{dialCode:"+852",label:"香港"}]);const o=(x=f.value)==null?void 0:x.querySelector("l-login");o==null||o.addEventListener("submit",()=>{o.setAttribute("error-text","此账号暂时无法登录，请联系管理员。")},{signal:i.signal}),n=(w=m.value)==null?void 0:w.querySelector("l-login"),n&&(n.setAttribute("image-src",p("/login-illustration.jpg")),n.setAttribute("logo-src",p("/logo.svg")),n.addEventListener("locale-change",({detail:s})=>{u.value=s.locale},{signal:i.signal}),j(n,s=>{g.value=s},i.signal))}),P(()=>{i.abort(),n==null||n.reset()}),(c,t)=>{const o=T("ClientOnly");return F(),L("div",null,[t[8]||(t[8]=h("",8)),a(o,null,{default:l(()=>[a(C,{label:"登录演示","enter-label":"全屏","exit-label":"退出全屏"},{default:l(()=>[e("div",{ref_key:"example",ref:m},[t[0]||(t[0]=e("l-code-preview",null,[e("textarea",{lang:"html"},`  <l-login logo-alt="LitosUI" allow-register="false" allow-forgot-password="false"></l-login>
`),e("div",{class:"source"},[e("textarea",{lang:"html"},`  <l-login
    id="account-login"
    logo-src="/images/logo.svg"
    logo-alt="品牌名称"
    image-src="/images/login.jpg"
    allow-register="false"
    allow-forgot-password="false"
  ></l-login>
`),e("textarea",{lang:"js"},`const login = document.querySelector("#account-login");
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
`)])],-1)),e("p",{role:"status",lang:u.value},_(g.value?A(D)[u.value][g.value]:""),9,B)],512)]),_:1})]),_:1}),t[9]||(t[9]=h("",4)),a(o,null,{default:l(()=>[e("div",{ref_key:"dialCodeExample",ref:q},[...t[1]||(t[1]=[e("l-code-preview",null,[e("textarea",{lang:"html"},`  <l-login
    id="login-dial-codes"
    login-method="phone"
    show-method-switch="false"
    default-dial-code="+852"
  ></l-login>
`),e("div",{class:"source"},[e("textarea",{lang:"html"},`  <l-login id="login-dial-codes" login-method="phone" show-method-switch="false" default-dial-code="+852"></l-login>
`),e("textarea",{lang:"js"},`  const login = document.querySelector("#login-dial-codes");
  login.dialCodeOptions = [
    { dialCode: "+86", label: "中国大陆" },
    { dialCode: "+852", label: "香港" },
  ];
`)])],-1)])],512)]),_:1}),t[10]||(t[10]=e("h2",{id:"插图布局",tabindex:"-1"},[d("插图布局 "),e("a",{class:"header-anchor",href:"#插图布局","aria-label":'Permalink to "插图布局"'},"​")],-1)),t[11]||(t[11]=e("p",null,[d("用 "),e("code",null,"image-src"),d(" 添加插图，配合 "),e("code",null,"reverse"),d(" 将插图移到左侧。用 "),e("code",null,'show-image="false"'),d(" 隐藏插图并让表单居中。")],-1)),a(o,null,{default:l(()=>[a(C,{label:"插图布局演示","enter-label":"全屏","exit-label":"退出全屏"},{default:l(()=>[e("div",{ref_key:"layoutExample",ref:k},[...t[2]||(t[2]=[e("l-code-preview",null,[e("textarea",{lang:"html"},`  <l-radio-group gap="16" value="left" aria-label="图片布局" style="flex-wrap: wrap; margin-block-end: .75rem">
    <l-radio value="left">左侧</l-radio>
    <l-radio value="right">右侧</l-radio>
    <l-radio value="hidden">隐藏</l-radio>
  </l-radio-group>
  <l-login reverse></l-login>
`),e("div",{class:"source"},[e("textarea",{lang:"html"},`  <l-login reverse image-src="/images/login.jpg"></l-login>
`)])],-1)])],512)]),_:1})]),_:1}),t[12]||(t[12]=e("h2",{id:"语言切换",tabindex:"-1"},[d("语言切换 "),e("a",{class:"header-anchor",href:"#语言切换","aria-label":'Permalink to "语言切换"'},"​")],-1)),t[13]||(t[13]=e("p",null,[d("用 "),e("code",null,'locale="en"'),d(" 设置初始语言。通过 "),e("code",null,"language"),d(" 插槽替换内置切换器，并在自定义控件变化时更新 "),e("code",null,"locale"),d("。")],-1)),a(o,null,{default:l(()=>[e("div",{ref_key:"languageExample",ref:b},[...t[3]||(t[3]=[e("l-code-preview",null,[e("textarea",{lang:"html"},`  <l-login id="custom-language-login">
    <select slot="language" aria-label="登录语言 / Sign-in language">
      <option value="zh-CN" lang="zh-CN">中文</option>
      <option value="en" lang="en">English</option>
    </select>
  </l-login>
`)],-1)])],512)]),_:1}),t[14]||(t[14]=h("",3)),a(o,null,{default:l(()=>[...t[4]||(t[4]=[e("l-code-preview",null,[e("textarea",{lang:"html"},`  <l-login sync-history></l-login>
`)],-1)])]),_:1}),t[15]||(t[15]=e("h2",{id:"加载状态",tabindex:"-1"},[d("加载状态 "),e("a",{class:"header-anchor",href:"#加载状态","aria-label":'Permalink to "加载状态"'},"​")],-1)),t[16]||(t[16]=e("p",null,[d("用 "),e("code",null,"loading"),d(" 显示加载状态，可通过 "),e("code",null,"loading-text"),d(" 设置加载文案。")],-1)),a(o,null,{default:l(()=>[...t[5]||(t[5]=[e("l-code-preview",null,[e("textarea",{lang:"html"},`  <l-login loading loading-text="正在验证…"></l-login>
`)],-1)])]),_:1}),t[17]||(t[17]=e("h2",{id:"禁用状态",tabindex:"-1"},[d("禁用状态 "),e("a",{class:"header-anchor",href:"#禁用状态","aria-label":'Permalink to "禁用状态"'},"​")],-1)),t[18]||(t[18]=e("p",null,[d("用 "),e("code",null,"disabled"),d(" 禁用操作，设置 "),e("code",null,"login.disabled = false"),d(" 恢复。")],-1)),a(o,null,{default:l(()=>[...t[6]||(t[6]=[e("l-code-preview",null,[e("textarea",{lang:"html"},`  <l-login heading="暂停登录" disabled></l-login>
`)],-1)])]),_:1}),t[19]||(t[19]=e("h2",{id:"自定义错误提示",tabindex:"-1"},[d("自定义错误提示 "),e("a",{class:"header-anchor",href:"#自定义错误提示","aria-label":'Permalink to "自定义错误提示"'},"​")],-1)),t[20]||(t[20]=e("p",null,[d("通过 "),e("code",null,"error-text"),d(" 显示服务端请求失败后的提示，并用 "),e("code",null,'error-duration="5"'),d(" 设置 5 秒后自动清除。输入 "),e("code",null,"demo@example.com"),d(" 和任意 8～30 个字符的密码，再提交体验。")],-1)),a(o,null,{default:l(()=>[e("div",{ref_key:"errorExample",ref:f},[...t[7]||(t[7]=[e("l-code-preview",null,[e("textarea",{lang:"html"},`  <l-login id="login-with-error" show-method-switch="false" error-duration="5"></l-login>
`),e("div",{class:"source"},[e("textarea",{lang:"html"},`  <l-login id="login-with-error" show-method-switch="false" error-duration="5"></l-login>
`),e("textarea",{lang:"js"},`  const login = document.querySelector("#login-with-error");
  login.addEventListener("submit", () => {
    login.setAttribute("error-text", "此账号暂时无法登录，请联系管理员。");
  });
`)])],-1)])],512)]),_:1}),t[21]||(t[21]=h("",25))])}}});export{H as __pageData,J as default};
