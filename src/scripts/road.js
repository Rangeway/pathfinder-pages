// @ts-nocheck
// Draws the amber road through every [data-w] stop and fills it as the visitor scrolls.
// data-w values: empty = down, then across. "t" = climb between tiers. "l" = left edge, turning at data-turn. "e" = right edge.
(()=>{const main=document.querySelector('main'),svg=document.getElementById('road'),[b,d]=svg.querySelectorAll('path'),car=document.getElementById('car'),wps=[...document.querySelectorAll('[data-w]')],still=matchMedia('(prefers-reduced-motion:reduce)');
let S=[],L=0,cur=0,tgt=0,W=[],raf=0;
const round=(P,R)=>{P=P.filter((p,i)=>!i||Math.hypot(p[0]-P[i-1][0],p[1]-P[i-1][1])>1);let s='M'+P[0];for(let i=1;i<P.length-1;i++){const[a,c,e]=[P[i-1],P[i],P[i+1]],l1=Math.hypot(c[0]-a[0],c[1]-a[1]),l2=Math.hypot(e[0]-c[0],e[1]-c[1]),r=Math.min(R,l1/2,l2/2);s+=`L${c[0]-(c[0]-a[0])/l1*r},${c[1]-(c[1]-a[1])/l1*r}Q${c}  ${c[0]+(e[0]-c[0])/l2*r},${c[1]+(e[1]-c[1])/l2*r}`}return s+'L'+P[P.length-1]};
function build(){const m=main.getBoundingClientRect(),w=main.clientWidth,h=main.scrollHeight;svg.setAttribute('width',w);svg.setAttribute('height',h);
const turn=e=>{const q=document.querySelector(e.dataset.turn);return q?q.getBoundingClientRect().top-m.top+40:0};
const pt=e=>{const r=e.getBoundingClientRect();return[r.left+r.width/2-m.left,r.top+r.height/2-m.top]},pts=wps.map(pt),wide=w>980,lane=pts[0][0]-38,P=[pts[0]];
for(let i=1;i<pts.length;i++){const a=pts[i-1],c=pts[i],k=wps[i].dataset.w,pk=wps[i-1].dataset.w;
 if(wide&&k==='t'&&pk==='t'){const x=c[0]-(+wps[i].dataset.x||34);P.push([x,a[1]],[x,c[1]],c)}
 else if(wide&&k==='t'){const y=turn(wps[i]);P.push([a[0],y],[lane,y],[lane,c[1]],c)}
 else if(wide&&k==='l'){const y=turn(wps[i]),z=c[1]-56;P.push([a[0],y],[lane,y],[lane,z],[c[0],z],c)}
 else if(k==='e'||k==='l'){const ex=wide?w-lane:pts[0][0],y=c[1]-(wide?56:34);P.push([ex,a[1]],[ex,y],[c[0],y],c)}
 else{const y=c[1]-(wide?60:34);P.push([a[0],y],[c[0],y],c)}}
const s=round(P,wide?44:20);b.setAttribute('d',s);d.setAttribute('d',s);L=d.getTotalLength();d.style.strokeDasharray=L+' '+L;S=[];let mx=0;const n=700;for(let i=0;i<=n;i++){const p=d.getPointAtLength(L*i/n);mx=Math.max(mx,p.y);S.push([L*i/n,mx,p.x,p.y])}
W=pts.map(p=>{let q=S[0],bd=1e9;for(const s of S){const z=Math.hypot(s[2]-p[0],s[3]-p[1]);if(z<bd){bd=z;q=s}}return q[0]});aim();if(still.matches){cur=L;draw()}}
function aim(){const y=scrollY+innerHeight*.62;let l=0;for(const s of S){if(s[1]>y)break;l=s[0]}if(scrollY+innerHeight>document.body.scrollHeight-40)l=L;tgt=l;if(!raf&&!still.matches)raf=requestAnimationFrame(step)}
function step(){cur+=(tgt-cur)*.085;if(Math.abs(tgt-cur)<.6)cur=tgt;draw();raf=cur===tgt?0:requestAnimationFrame(step)}
function draw(){d.style.strokeDashoffset=L-cur;const p=d.getPointAtLength(cur);car.setAttribute('cx',p.x);car.setAttribute('cy',p.y);car.style.display=still.matches?'none':'';wps.forEach((e,i)=>e.classList.toggle('on',cur>=W[i]-8))}
addEventListener('scroll',aim,{passive:true});new ResizeObserver(build).observe(main);document.fonts.ready.then(build);build();
})();
