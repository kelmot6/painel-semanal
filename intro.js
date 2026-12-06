(()=>{'use strict';
const css=document.createElement('style');
css.textContent=`
#nexoIntro{position:fixed;inset:0;width:100%;height:100%;height:100dvh;z-index:2147483000;display:flex;align-items:center;justify-content:center;overflow:hidden;isolation:isolate;background:#050806;color:#f3f8f2;opacity:1;transition:opacity .65s cubic-bezier(.2,.7,.2,1);font-family:system-ui,-apple-system,"Segoe UI",sans-serif;contain:layout paint}
#nexoIntro *{box-sizing:border-box}
#nexoIntro .intro-backdrop{position:absolute;inset:0;z-index:-2;background:radial-gradient(ellipse at 50% 44%,#17271d 0%,#0b120e 38%,#050806 78%)}
#nexoIntro .intro-grid{position:absolute;inset:-30%;z-index:-1;opacity:.16;background-image:linear-gradient(#9de65c12 1px,transparent 1px),linear-gradient(90deg,#9de65c12 1px,transparent 1px);background-size:54px 54px;transform:perspective(600px) rotateX(58deg) translateY(14%);transform-origin:center center;mask-image:linear-gradient(to bottom,transparent 4%,#000 42%,transparent 90%);animation:nexoGrid 12s linear infinite}
#nexoIntro .intro-glow{position:absolute;width:min(68vw,680px);height:min(68vw,680px);border-radius:50%;background:#79d34b;filter:blur(clamp(55px,10vw,120px));opacity:.12;pointer-events:none}
#nexoIntro .intro-glow.one{left:-28%;top:-48%}#nexoIntro .intro-glow.two{right:-32%;bottom:-55%;background:#247b50;opacity:.18}
#nexoIntro .intro-particle{position:absolute;width:3px;height:3px;border-radius:50%;background:#c5f58d;box-shadow:0 0 14px 3px #a7e96c55;opacity:0;animation:nexoFloat 5s ease-in-out infinite}
#nexoIntro .p1{left:18%;top:26%;animation-delay:.2s}.p2{left:78%;top:31%;animation-delay:1.1s}.p3{left:27%;top:76%;animation-delay:2s}.p4{left:84%;top:70%;animation-delay:.7s}.p5{left:50%;top:15%;animation-delay:1.6s}
#nexoIntro .intro-core{position:relative;width:min(92vw,620px);padding:clamp(20px,5vw,44px) 20px;display:flex;flex-direction:column;align-items:center;text-align:center;gap:0}
#nexoIntro .intro-mark-wrap{position:relative;width:clamp(82px,12vw,112px);height:clamp(82px,12vw,112px);display:grid;place-items:center;margin-bottom:clamp(22px,4vh,34px);opacity:0;transform:translateY(18px) scale(.82);animation:nexoReveal .85s cubic-bezier(.16,1,.3,1) .12s forwards}
#nexoIntro .intro-mark-halo{position:absolute;inset:-22%;border:1px solid #b8f36b30;border-radius:32%;transform:rotate(45deg);box-shadow:0 0 60px #8ddc4b18,inset 0 0 35px #8ddc4b0d;animation:nexoHalo 5s ease-in-out infinite}
#nexoIntro .intro-mark{width:100%;height:100%;display:grid;place-items:center;border:1px solid #c2f18a66;border-radius:27px;background:linear-gradient(145deg,#253a27 0%,#101a13 55%,#0a100c 100%);box-shadow:0 18px 70px #0008,0 0 48px #9ce45b24,inset 0 1px #ffffff28;color:#c8f58a;font-size:clamp(52px,8vw,70px);font-weight:950;letter-spacing:-.1em;padding-right:.1em;text-shadow:0 0 28px #a9ed6c55}
#nexoIntro .intro-kicker{font-size:10px;font-weight:750;letter-spacing:.34em;text-transform:uppercase;color:#b6df91;margin-bottom:12px;opacity:0;animation:nexoReveal .7s ease .55s forwards}
#nexoIntro .intro-name{font-size:clamp(25px,5.2vw,43px);line-height:1.1;font-weight:850;letter-spacing:clamp(.12em,1vw,.23em);padding-left:.18em;white-space:nowrap;opacity:0;transform:translateY(12px);animation:nexoReveal .75s cubic-bezier(.2,.8,.2,1) .7s forwards}
#nexoIntro .intro-tag{margin-top:14px;font-size:clamp(10px,1.6vw,12px);letter-spacing:.2em;text-transform:uppercase;color:#a9b9ac;opacity:0;animation:nexoReveal .7s ease 1s forwards}
#nexoIntro .intro-rule{width:min(180px,42vw);height:2px;background:#26372b;margin-top:clamp(26px,5vh,38px);overflow:hidden;opacity:0;animation:nexoReveal .5s ease 1.1s forwards}
#nexoIntro .intro-rule i{display:block;width:0;height:100%;background:linear-gradient(90deg,#7ebd48,#d2ff8d);box-shadow:0 0 14px #b8f36b;animation:nexoProgress 1.7s cubic-bezier(.2,.7,.2,1) 1.25s forwards}
#nexoIntro .intro-caption{margin-top:12px;color:#718477;font-size:10px;letter-spacing:.1em;opacity:0;animation:nexoReveal .6s ease 1.3s forwards}
#nexoIntro .intro-skip{z-index:5;display:inline-flex;align-items:center;gap:7px;position:absolute;right:max(18px,env(safe-area-inset-right));bottom:max(18px,env(safe-area-inset-bottom));min-height:42px;padding:0 16px;border:1px solid #ffffff2b;border-radius:999px;background:#101713d9;color:#dce8dc;font:600 12px system-ui,sans-serif;cursor:pointer;transition:background .2s,border-color .2s}
#nexoIntro .intro-skip:hover{background:#1c2b20;border-color:#a9e87599}#nexoIntro .intro-skip:focus-visible{outline:2px solid #b8f36b;outline-offset:4px}
#nexoIntro.leaving{opacity:0;pointer-events:none}
@keyframes nexoReveal{to{opacity:1;transform:translateY(0) scale(1)}}
@keyframes nexoProgress{to{width:100%}}
@keyframes nexoHalo{50%{transform:rotate(135deg) scale(1.06);opacity:.55}}
@keyframes nexoFloat{0%,100%{opacity:0;transform:translate3d(0,12px,0)}35%,65%{opacity:.8;transform:translate3d(0,-12px,0)}}
@keyframes nexoGrid{to{background-position:0 54px,54px 0}}
@media(min-width:1100px){#nexoIntro .intro-core{transform:translateY(-1.5vh)}#nexoIntro .intro-tag{letter-spacing:.26em}}
@media(max-width:520px){#nexoIntro .intro-name{letter-spacing:.11em;padding-left:.11em}#nexoIntro .intro-tag{letter-spacing:.12em}#nexoIntro .intro-grid{background-size:38px 38px}#nexoIntro .intro-skip{min-height:40px}}
@media(max-height:520px) and (orientation:landscape){#nexoIntro .intro-core{padding:8px 16px}#nexoIntro .intro-mark-wrap{width:62px;height:62px;margin-bottom:10px}#nexoIntro .intro-mark{font-size:38px;border-radius:17px}#nexoIntro .intro-kicker{margin-bottom:6px}#nexoIntro .intro-tag{margin-top:7px}#nexoIntro .intro-rule{margin-top:12px}#nexoIntro .intro-caption{display:none}}
@media(prefers-reduced-motion:reduce){
#nexoIntro .intro-grid,#nexoIntro .intro-particle,#nexoIntro .intro-mark-halo{animation:none!important}
#nexoIntro .intro-mark-wrap{animation:nexoFadeSoft .55s ease .08s both!important}
#nexoIntro .intro-kicker{animation:nexoFadeSoft .45s ease .28s both!important}
#nexoIntro .intro-name{animation:nexoFadeSoft .5s ease .42s both!important}
#nexoIntro .intro-tag{animation:nexoFadeSoft .45s ease .58s both!important}
#nexoIntro .intro-rule{animation:nexoFadeSoft .35s ease .68s both!important}
#nexoIntro .intro-rule i{animation:nexoProgress 1.15s ease .8s forwards!important}
#nexoIntro .intro-caption{animation:nexoFadeSoft .4s ease .9s both!important}
#nexoIntro .intro-skip{transition:background .15s ease,border-color .15s ease!important}
}
@keyframes nexoFadeSoft{from{opacity:0}to{opacity:1}}
`;
css.textContent='html.nexo-intro-lock,html.nexo-intro-lock body{overflow:hidden!important}'+css.textContent;
document.head.appendChild(css);
function start(){
 if(document.getElementById('nexoIntro'))return;
 const el=document.createElement('div');el.id='nexoIntro';el.setAttribute('role','dialog');el.setAttribute('aria-modal','true');el.setAttribute('aria-label','Apresentação do NEXO HÍBRIDO');
 el.innerHTML='<div class="intro-backdrop"></div><div class="intro-grid"></div><div class="intro-glow one"></div><div class="intro-glow two"></div><i class="intro-particle p1"></i><i class="intro-particle p2"></i><i class="intro-particle p3"></i><i class="intro-particle p4"></i><i class="intro-particle p5"></i><div class="intro-core"><div class="intro-mark-wrap"><div class="intro-mark-halo"></div><div class="intro-mark" aria-hidden="true">N</div></div><div class="intro-kicker">Seu próximo nível começa aqui</div><div class="intro-name">NEXO HÍBRIDO</div><div class="intro-tag">Treino · Estudos · Evolução</div><div class="intro-rule"><i></i></div><div class="intro-caption">FOCO • CONSISTÊNCIA • PROGRESSO</div></div><button class="intro-skip" type="button">Pular introdução <span aria-hidden="true">↗</span></button>';
 document.body.appendChild(el);
 let done=false,timer;
 const finish=()=>{if(done)return;done=true;clearTimeout(timer);el.classList.add('leaving');document.documentElement.classList.remove('nexo-intro-lock');setTimeout(()=>el.remove(),700);document.removeEventListener('keydown',onKey)};
 const onKey=e=>{if(e.key==='Escape'&&el.isConnected){e.preventDefault();finish()}};
 document.documentElement.classList.add('nexo-intro-lock');
 document.addEventListener('keydown',onKey);
 el.querySelector('button').addEventListener('click',finish);
 timer=setTimeout(finish,3600);
}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',start,{once:true});else start();
})();