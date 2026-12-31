(() => {
const root=document.querySelector('.chronology,.film-timeline,.research-chronology');
if(!root)return;
const rows=[...root.querySelectorAll(':scope > .chronology-year,:scope > .timeline-row > details,:scope > article')].map(el=>({el,year:Number(el.querySelector('summary,time').textContent.trim())})).filter(r=>r.year).sort((a,b)=>a.year-b.year);
const plans={
 11:[[9,71],[28,32],[12,17],[34,85],[51,55],[42,12],[72,27],[87,12],[66,72],[90,53],[82,90]],
 15:[[9,71],[28,32],[12,17],[34,85],[51,55],[42,12],[72,27],[87,12],[63,69],[87,50],[78,88],[54,91],[39,69],[17,90],[10,46]],
 12:[[9,71],[28,32],[12,17],[34,85],[51,55],[42,12],[72,27],[87,12],[66,72],[88,52],[79,89],[48,82]],
 10:[[9,71],[28,32],[12,17],[34,85],[51,55],[42,12],[72,27],[87,12],[66,72],[90,53]],
 5:[[10,63],[38,17],[29,84],[62,50],[89,22]],
 3:[[12,68],[49,20],[87,73]]
};
const points=plans[rows.length];if(!points)return;
const map=document.createElement('nav');
map.className='partition';
map.setAttribute('aria-label',({en:'Years',es:'Años'})[document.documentElement.lang]||'Années');
const ns='http://www.w3.org/2000/svg',svg=document.createElementNS(ns,'svg');
svg.setAttribute('viewBox','0 0 760 460');svg.setAttribute('preserveAspectRatio','none');svg.setAttribute('aria-hidden','true');map.append(svg);
let seed=429;
function rand(){seed=(seed*16807)%2147483647;return seed/2147483647}
function draw(d,red){
 const p=document.createElementNS(ns,'path');p.setAttribute('d',d);p.setAttribute('stroke',red?'#c22821':'#24221e');p.setAttribute('stroke-width',red?1.65:1);p.setAttribute('vector-effect','non-scaling-stroke');svg.append(p)
}
const pts=points.map(([x,y])=>[x*7.6,y*4.6]);
rows.forEach(({el,year},i)=>{
 const [x,y]=pts[i],b=document.createElement('button');
 b.type='button'; b.textContent=year;b.style.left=points[i][0]+'%';b.style.top=points[i][1]+'%';
 if(year>=2020)b.className='red';
 if(!el.id)el.id='year-'+year;
 b.setAttribute('aria-controls',el.id);
 const sync=()=>b.setAttribute('aria-expanded',String(el.matches('details')?el.open:!el.hidden));
 if(el.matches('article'))el.hidden=true;
 else el.addEventListener('toggle',()=>{sync();if(el.open)redraw(year)});
 el.classList.add('scored');sync();
 b.onclick=()=>{
 const open=b.getAttribute('aria-expanded')!=='true';
 rows.forEach(r=>{if(r.el.matches('article'))r.el.hidden=true;else r.el.open=false});
 if(el.matches('article'))el.hidden=!open;else el.open=open;
 map.querySelectorAll('button').forEach(t=>t.setAttribute('aria-expanded','false'));sync();
 if(open){redraw(year);el.scrollIntoView({block:'nearest',behavior:'instant'});const target=el.querySelector('summary,h2');target.tabIndex=0;target.focus({preventScroll:true})}
 };
 map.append(b);
});
let last;
function redraw(selected){
 if(last===selected)return;
 last=selected;
 seed=selected?selected*1777:429;
 svg.replaceChildren();
 pts.forEach(([x,y],i)=>{
 if(!i)return;
 const [a,c]=pts[i-1],dx=x-a,dy=y-c;
 let d='M'+a+' '+c;
 if(rows[i-1].year>=2020){
 const curves={
  11:['C548 417 666 400 638 326 S582 265 684 243.8','C755 237 731 436 623.2 414'],
  15:['C547 369 537 174 590 250 S626 246 661.2 230',
      'C743 211 709 397 662 343 S570 363 592.8 404.8',
      'C553 449 479 339 410.4 418.6',
      'C357 465 402 296 296.4 317.4',
      'C168 359 266 449 129.2 414',
      'C14 388 177 234 76 211.6'],
  5:['C550 310 565 224 533 168 S550 38 603 111 S663 156 676.4 101.2'],
  10:['C548 417 666 400 638 326 S582 265 684 243.8'],
  12:['C601 400 537 212 501 249 S548 395 590 301 S631 260 668.8 239.2',
      'C763 243 704 376 651 327 S547 323 600.4 409.4',
      'C547 457 535 339 473 391 S417 349 364.8 377.2']
 };
 let raw=curves[rows.length][i-1-rows.findIndex(r=>r.year>=2020)];
 // Perturb only control points, never move the years.
 if(selected)raw=raw.replace(/[CS][^CS]+/g,part=>{
   const coords=part.slice(1).trim().split(/\s+/).map(Number);
   return part[0]+coords.map((v,k)=>k>=coords.length-2?v:
     Math.max(12,Math.min(k%2?448:748,v+(rand()-.5)*104))).join(' ');
 });
 d+=raw;
 draw(d,true);
 }else{
 const phases=Array.from({length:6},()=>rand()*6.28);
 for(let j=1;j<=165;j++){
 const t=j/165,w=Math.sin(Math.PI*t);
 const f=k=>w*(51*Math.sin(7*t+phases[k])+31*Math.sin(23*t+phases[k+1])+14*Math.sin(51*t+phases[k+2])+10*(rand()-.5));
 d+=' L'+(a+t*dx+f(0)).toFixed(1)+' '+(c+t*dy+f(3)).toFixed(1)
 }
 draw(d,false);
 }
 });
}
redraw(rows.find(r=>r.el.open)?.year||0);
root.before(map);document.querySelector('.timeline-index')?.remove();
root.classList.add('with-score');
})();
