if(!/chaos|hala/.test(location.pathname)){
  const style=document.createElement('style');style.textContent=`#fursa-chaos-entry,#fursa-hala-entry{display:inline-grid;place-items:center;flex-shrink:0;width:36px;height:36px;margin-inline-start:auto;margin-inline-end:6px;border:1px solid #c5a9e5;border-radius:50%;background:linear-gradient(120deg,#6a429c,#2b827c,#9e4779,#6a429c);background-size:300% 300%;animation:fursa-shimmer 8s ease infinite;color:white;text-decoration:none;font:22px system-ui}#fursa-hala-entry{margin-inline-start:0;border-color:#ff9a3d;background:linear-gradient(120deg,#ff8a1f,#2f7bff,#0e3a8c,#ff8a1f);background-size:300% 300%;font:700 18px system-ui}#fursa-chaos-entry + #fursa-hala-entry + #uad-theme-toggle,#fursa-chaos-entry + #uad-theme-toggle{margin-inline-start:0}#fursa-chaos-entry:focus-visible,#fursa-hala-entry:focus-visible{outline:3px solid var(--p,#6750a4);outline-offset:3px}@keyframes fursa-shimmer{0%,100%{background-position:0% 50%}50%{background-position:100% 50%}}@media(prefers-reduced-motion:reduce){#fursa-chaos-entry,#fursa-hala-entry{animation:none}}`;document.head.append(style);
  const link=document.createElement('a');link.id='fursa-chaos-entry';link.href=new URL('./chaos.html',import.meta.url).href;link.textContent='✦';link.title='Try Chaos Mode';link.setAttribute('aria-label','Try Chaos Mode — optional arcade quiz');
  const hala=document.createElement('a');hala.id='fursa-hala-entry';hala.href=new URL('./hala.html',import.meta.url).href;hala.textContent='H';hala.title='Try Hala Mode';hala.setAttribute('aria-label','Try Hala Mode — optional arcade quiz');
  function mount(){
    const theme=document.getElementById('uad-theme-toggle');
    if(!theme)return;
    if(link.nextElementSibling!==hala||hala.nextElementSibling!==theme){theme.before(link);theme.before(hala);}
  }
  mount();new MutationObserver(mount).observe(document.body,{childList:true,subtree:true});
}
