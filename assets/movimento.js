/* Movimento guiado pela rolagem. Sem biblioteca; nao trava nem sequestra a rolagem.
   So roda com a classe "mov" no <html>; sem ela (sem script ou com movimento reduzido) a pagina fica parada e completa. */
(()=>{
const R=document.documentElement;
const alvo=new URLSearchParams(location.search).get('y'); if(alvo) addEventListener('load',()=>scrollTo(0,alvo*innerHeight));
if(!R.classList.contains('mov')) return;
const q=(s,e=document)=>[...e.querySelectorAll(s)], lim=(v,a=0,b=1)=>Math.min(b,Math.max(a,v)), sua=t=>t*t*(3-2*t);
const ab=document.querySelector('.abertura'), pag=ab&&ab.querySelector('.pagina'), f1=ab&&ab.querySelector('.fala1'), topo=ab&&ab.querySelector('.topo');
const cenas=q('.cenas').map(e=>({e,fs:q('.f',e)})), rolos=q('.rolo').map(e=>({e,fita:e.querySelector('.fita')}));
const par=q('[data-p]'), giro=q('[data-giro]'), abre=q('[data-abre]'), zoom=q('.surge').map(e=>({e,i:e.querySelector('.astro'),t:e.querySelector('.tx')}));
let y=scrollY, ult=-1, vh=innerHeight, vw=R.clientWidth;
const cx=e=>{const r=e.getBoundingClientRect(); return {t:r.top+scrollY-y,h:r.height}};
const prog=e=>{const r=cx(e); return lim(-r.t/(r.h-vh||1))}, longe=r=>r.t+r.h<-200||r.t>vh+200;
function pinta(){
  if(ab){const cs=getComputedStyle(ab), E=+cs.getPropertyValue('--e'), hx=+cs.getPropertyValue('--hx'), hy=+cs.getPropertyValue('--hy');
    const t=prog(ab), k=sua(lim((t-.04)/.72)), s=1-(1-E)*k;
    pag.style.transform=`translate(${-(hx/E)*(1-k)*vw/100}px,${-(hy/E)*(1-k)*vh/100}px) scale(${s})`;
    f1.style.opacity=lim(1-t*3.2); f1.style.transform=`translateY(${-t*vh*.25}px)`; f1.style.visibility=t>.33?'hidden':''; topo.style.opacity=lim(1-t*4); topo.style.visibility=t>.27?'hidden':'';
    ab.style.setProperty('--som',lim(1-k*1.6))}
  for(const c of cenas){const p=prog(c.e), n=c.fs.length-1;
    c.fs.forEach((f,i)=>{const a=i?sua(lim((p*1.08-(i-1)/n)*n/.72)):1;
      if(i) f.style.clipPath=`polygon(${100-a*125}% 0,100% 0,100% 100%,${125-a*125}% 100%)`;
      f.style.visibility=a>0?'':'hidden';
      if(f.firstElementChild.tagName==='IMG') f.firstElementChild.style.transform=`scale(${1.14-.12*lim(p*n-i+1,0,1.2)})`})}
  for(const r of rolos){const p=prog(r.e); r.fita.style.transform=`translateX(${-p*(r.fita.scrollWidth-vw)}px)`;
    q('[data-l]',r.fita).forEach(i=>{const b=i.parentElement.getBoundingClientRect(); i.style.transform=`translateX(${lim((b.left+b.width/2-vw/2)/vw,-1,1)*-7}%)`})}
  for(const i of par){const r=cx(i.closest('[data-q]')||i.parentElement); if(longe(r)) continue;
    i.style.transform=`translateY(${lim((r.t+r.h/2-vh/2)/(vh/2+r.h/2),-1,1)*+i.dataset.p}%)`}
  for(const i of giro){const r=cx(i.parentElement); if(!longe(r)) i.style.rotate=`${r.t/vh*-16}deg`}
  for(const e of abre){const r=cx(e); if(longe(r)) continue; const k=sua(lim((vh-r.t)/(vh*.75))); e.style.clipPath=`inset(${(1-k)*14}% ${(1-k)*18}% ${(1-k)*14}% ${(1-k)*18}%)`}
  for(const z of zoom){const p=prog(z.e), k=sua(lim(p/.62)); z.i.style.transform=`translate(-50%,-50%) scale(${3.4-2.4*k}) rotate(${(1-p)*70}deg)`; z.t.style.opacity=lim((p-.5)/.18); z.t.style.transform=`translateY(${lim(1-(p-.5)/.2)*40}px)`}
}
function laco(){ y+=(scrollY-y)*.16; if(Math.abs(scrollY-y)<.4) y=scrollY; if(y!==ult){ult=y;pinta()} requestAnimationFrame(laco)}
addEventListener('resize',()=>{vh=innerHeight;vw=R.clientWidth;ult=-1}); addEventListener('load',()=>{ult=-1});
laco();
})();
