(()=>{'use strict';
const css=document.createElement('style');css.textContent=`
#nexoIntro{position:fixed;inset:0;z-index:99999;display:grid;place-items:center;overflow:hidden;background:#050806;color:#f3f8f2;opacity:1;transition:opacity .55s ease}
#nexoIntro:before,#nexoIntro:after{content:"";position:absolute;width:min(75vw,650px);aspect-ratio:1;border-radius:50%;filter:blur(90px);pointer-events:none;opacity:.17}
#nexoIntro:before{background:#78c94b;left:-25%;top:-45%}#nexoIntro:after{background:#1e6341;right:-30%;bottom:-55%}
#nexoIntro .intro-core{position:relative;display:grid;justify-items:center;gap:18px;text-align:center;padding:24px}
#nexoIntro .intro-mark{width:88px;height:88px;display:grid;place-items:center;border:1px solid #a9e87588;border-radius:25px;background:linear-gradient(145deg,#17271b,#0a100c);box-shadow:0 0 65px #8ddc4b22,inset 0 1px #ffffff18;font-size:54px;font-weight:900;color:#b8f36b;letter-spacing:-7px;padding-right:7px;transform:scale(.72) rotate(-9deg);opacity:0;animation:nexoMark .8s cubic-bezier(.2,.8,.2,1) .12s forwards}
#nexoIntro .intro-name{font-size:clamp(22px,4vw,34px);font-weight:800;letter-spacing:.22em;opacity:0;transform:translateY(9px);animation:nexoText .65s ease .55s forwards}
#nexoIntro .intro-tag{font-size:11px;letter-spacing:.22em;color:#a4b4a6;text-transform:uppercase;opacity:0;animation:nexoText .65s ease .82s forwards}
#nexoIntro .intro-line{width:100px;height:2px;background:#26372a;overflow:hidden;margin-top:8px}#nexoIntro .intro-line i{display:block;height:100%;width:35%;background:#b8f36b;animation:nexoLoad 1.7s ease .7s forwards}
#nexoIntro .intro-skip{position:absolute;right:clamp(16px,4vw,38px);bottom:clamp(16px,4vw,34px);padding:10px 15px;border:1px solid #ffffff30;border-radius:8px;background:#101713;color:#dce8dc;font:inherit;font-size:12px;cursor:pointer}
#nexoIntro .intro-skip:focus-visible{outline:2px solid #b8f36b;outline-offset:3px}
#nexoIntro.leaving{opacity:0;pointer-events:none}
@keyframes nexoMark{to{opacity:1;transform:scale(1) rotate(0)}}@keyframes nexoText{to{opacity:1;transform:translateY(0)}}@keyframes nexoLoad{to{width:100%}}
@media(prefers-reduced-motion:reduce){#nexoIntro *{animation:none!important;opacity:1!important;transform:none!important}#nexoIntro{transition:none}}
`;document.head.appendChild(css);
function start(){if(document.getElementById('nexoIntro'))return;const el=document.createElement('div');el.id='nexoIntro';el.setAttribute('role','dialog');el.setAttribute('aria-label','NEXO HÍBRIDO');el.innerHTML='<div class="intro-core"><div class="intro-mark" aria-hidden="true">N</div><div class="intro-name">NEXO HÍBRIDO</div><div class="intro-tag">Treino · Estudos · Evolução</div><div class="intro-line"><i></i></div></div><button class="intro-skip" type="button">Pular introdução</button>';document.body.appendChild(el);let done=false;const finish=()=>{if(done)return;done=true;el.classList.add('leaving');setTimeout(()=>el.remove(),600);document.removeEventListener('keydown',key)};const key=e=>{if(['Escape','Enter',' ','ArrowDown','ArrowUp'].includes(e.key)){e.preventDefault();finish()}};el.querySelector('button').addEventListener('click',finish);document.addEventListener('keydown',key);setTimeout(finish,2850)}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',start);else start();
})();