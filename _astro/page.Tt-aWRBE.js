const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["_astro/mermaid.core.CQnIMl3Y.js","_astro/preload-helper.BlTxHScW.js","_astro/SwupA11yPlugin.BIyElFLX.js","_astro/index.modern.D46RI4Wq.js","_astro/Swup.BWOMRtvc.js","_astro/SwupPreloadPlugin.BFr0xV-N.js","_astro/SwupScrollPlugin.DTcbGiCQ.js","_astro/SwupHeadPlugin.DvOZNxAa.js","_astro/SwupScriptsPlugin.DeeT9ppa.js"])))=>i.map(i=>d[i]);
import{_ as m}from"./preload-helper.BlTxHScW.js";function c(e){return JSON.parse(e,y)}function y(e,t){if(Array.isArray(t)&&t.length===2&&typeof t[1]=="string"){const n=t[0];if(t=t[1],n===":regex:"){const r=t.match(/\/(.*?)\/([a-z]*)?$/i)||[];return new RegExp(r[1],r[2]||"")}if(n===":function:")return new Function(`return (${t}).apply(this, arguments);`)}return t}function g(e,{timeoutFallback:t=1e3}={}){"requestIdleCallback"in window?window.requestIdleCallback(()=>e()):setTimeout(()=>e(),t)}function E(e){document.readyState==="complete"?setTimeout(()=>e(),0):window.addEventListener("load",()=>e())}function k(e,{delayAfterLoad:t=0}={}){E(()=>{t>0?setTimeout(()=>g(e),t):g(e)})}const f=()=>{},b=(...e)=>console.error("[astro-mermaid]",...e),w=()=>document.querySelectorAll("pre.mermaid").length>0;let u=null;async function v(){return u||(u=m(()=>import("./mermaid.core.CQnIMl3Y.js").then(e=>e.bn),__vite__mapDeps([0,1])).then(async({default:e})=>{const t=[];if(t&&t.length>0){const n=t.map(r=>r.icons?{name:r.name,icons:r.icons}:{name:r.name,loader:()=>fetch(r.url).then(d=>d.json())});await e.registerIconPacks(n)}return e}).catch(e=>{throw b("Failed to load mermaid:",e),u=null,e}),u)}const p={startOnLoad:!1,theme:"default"},A={light:"default",dark:"dark"};async function h(){const e=document.querySelectorAll("pre.mermaid");if(f("Found",e.length),e.length===0)return;const t=await v();let n=p.theme;{const r=document.documentElement.getAttribute("data-theme"),d=document.body.getAttribute("data-theme");n=A[r||d]||p.theme}t.initialize({...p,theme:n,gitGraph:{mainBranchName:"main",showCommitLabel:!0,showBranches:!0,rotateCommitLabel:!0}});for(const r of e){if(r.hasAttribute("data-processed"))continue;r.hasAttribute("data-diagram")||r.setAttribute("data-diagram",r.textContent||"");const d=r.getAttribute("data-diagram")||"",s="mermaid-"+Math.random().toString(36).slice(2,11);try{const o=document.getElementById(s);o&&o.remove();const{svg:i}=await t.render(s,d);r.innerHTML=i,r.setAttribute("data-processed","true"),f("Successfully rendered diagram:",s)}catch(o){b("Mermaid rendering error for diagram:",s,o);const i=document.createElement("div");i.style.cssText="color: red; padding: 1rem; border: 1px solid red; border-radius: 0.5rem;";const a=document.createElement("strong");a.textContent="Error rendering diagram:";const l=document.createElement("span");l.textContent=" "+(o.message||"Unknown error"),i.appendChild(a),i.appendChild(l),r.textContent="",r.appendChild(i),r.setAttribute("data-processed","true")}}}w()&&h();{const e=new MutationObserver(t=>{for(const n of t)n.type==="attributes"&&n.attributeName==="data-theme"&&(document.querySelectorAll("pre.mermaid[data-processed]").forEach(r=>{r.removeAttribute("data-processed")}),h())});e.observe(document.documentElement,{attributes:!0,attributeFilter:["data-theme"]}),e.observe(document.body,{attributes:!0,attributeFilter:["data-theme"]})}document.addEventListener("astro:after-swap",()=>{w()&&h()});const _=document.createElement("style");_.textContent=`
            /* Prevent layout shifts by setting minimum height */
            pre.mermaid {
              display: flex;
              justify-content: center;
              align-items: center;
              margin: 2rem 0;
              padding: 1rem;
              background-color: transparent;
              border: none;
              overflow: auto;
              min-height: 200px; /* Prevent layout shift */
              position: relative;
            }
            
            /* Loading state with skeleton loader */
            pre.mermaid:not([data-processed]) {
              background: linear-gradient(90deg, #f0f0f0 25%, #e0e0e0 50%, #f0f0f0 75%);
              background-size: 200% 100%;
              animation: shimmer 1.5s infinite;
            }
            
            /* Dark mode skeleton loader */
            [data-theme="dark"] pre.mermaid:not([data-processed]) {
              background: linear-gradient(90deg, #2a2a2a 25%, #3a3a3a 50%, #2a2a2a 75%);
              background-size: 200% 100%;
            }
            
            @keyframes shimmer {
              0% {
                background-position: -200% 0;
              }
              100% {
                background-position: 200% 0;
              }
            }
            
            /* Show processed diagrams with smooth transition */
            pre.mermaid[data-processed] {
              animation: none;
              background: transparent;
              min-height: auto; /* Allow natural height after render */
            }
            
            /* Ensure responsive sizing for mermaid SVGs */
            pre.mermaid svg {
              max-width: 100%;
              height: auto;
            }
            
            /* Optional: Add subtle background for better visibility */
            @media (prefers-color-scheme: dark) {
              pre.mermaid[data-processed] {
                background-color: rgba(255, 255, 255, 0.02);
                border-radius: 0.5rem;
              }
            }
            
            @media (prefers-color-scheme: light) {
              pre.mermaid[data-processed] {
                background-color: rgba(0, 0, 0, 0.02);
                border-radius: 0.5rem;
              }
            }
            
            /* Respect user's color scheme preference */
            [data-theme="dark"] pre.mermaid[data-processed] {
              background-color: rgba(255, 255, 255, 0.02);
              border-radius: 0.5rem;
            }
            
            [data-theme="light"] pre.mermaid[data-processed] {
              background-color: rgba(0, 0, 0, 0.02);
              border-radius: 0.5rem;
            }
          `;document.head.appendChild(_);async function P(){const[e,t,n,r,d,s]=await Promise.all([m(()=>import("./Swup.BWOMRtvc.js").then(a=>a.S),[]).then(a=>a.default),m(()=>import("./SwupA11yPlugin.BIyElFLX.js"),__vite__mapDeps([2,3,4])).then(a=>a.default),m(()=>import("./SwupPreloadPlugin.BFr0xV-N.js"),__vite__mapDeps([5,3,4])).then(a=>a.default),m(()=>import("./SwupScrollPlugin.DTcbGiCQ.js"),__vite__mapDeps([6,3,4])).then(a=>a.default),m(()=>import("./SwupHeadPlugin.DvOZNxAa.js"),__vite__mapDeps([7,3])).then(a=>a.default),m(()=>import("./SwupScriptsPlugin.DeeT9ppa.js"),__vite__mapDeps([8,3])).then(a=>a.default)]),o=new e({ignoreVisit:(a,{el:l,event:S}={})=>l?.closest("[data-no-swup]"),animationSelector:'[class*="transition-swup-"]',containers:["main","#toc"],cache:!0,native:!1,plugins:[new t(c("{}")),new n(c('{"preloadHoveredLinks":true,"preloadVisibleLinks":false}')),new r(c("{}")),new d(c('{"awaitAssets":true}')),new s(c("{}"))]}),i=a=>document.dispatchEvent(new Event(a));o.hooks.before("content:replace",()=>i("astro:before-swap")),o.hooks.on("content:replace",()=>i("astro:after-swap")),o.hooks.on("page:view",()=>i("astro:page-load")),window.swup=o}k(P);
