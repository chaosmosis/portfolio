const dialog=document.querySelector('#scan-dialog'), scans=[...document.querySelectorAll('.scan-grid a')];
let current=0, returnFocus=null;
function showScan(index){
 current=(index+scans.length)%scans.length;
 const a=scans[current],img=document.querySelector('#scan-full');
 img.src=a.href;img.alt=a.querySelector('img').alt;
 document.querySelector('#scan-caption').textContent=a.dataset.title;
 document.querySelector('#scan-count').textContent=(current+1)+' / '+scans.length;
}
if(dialog&&typeof dialog.showModal==='function'){
 for(const [i,a] of scans.entries())a.addEventListener('click',e=>{if(e.metaKey||e.ctrlKey||e.shiftKey||e.altKey)return;e.preventDefault();returnFocus=a;showScan(i);dialog.showModal();document.querySelector('#scan-close').focus()});
 document.querySelector('#scan-close').addEventListener('click',()=>dialog.close());
 document.querySelector('#scan-prev').addEventListener('click',()=>showScan(current-1));
 document.querySelector('#scan-next').addEventListener('click',()=>showScan(current+1));
 dialog.addEventListener('keydown',e=>{if(e.key==='ArrowLeft'){e.preventDefault();showScan(current-1)}else if(e.key==='ArrowRight'){e.preventDefault();showScan(current+1)}});
 dialog.addEventListener('click',e=>{if(e.target===dialog)dialog.close()});
 dialog.addEventListener('close',()=>{document.querySelector('#scan-full').removeAttribute('src');returnFocus?.focus()});
}

;function openLocalNotice(){let id=location.hash.slice(1);if(!/^notice-\d{2}$/.test(id))return;let el=document.getElementById(id);if(!el)return;for(let p=el;p;p=p.parentElement){if(p.tagName==='DETAILS')p.open=true;}el.scrollIntoView({block:'start'});}
addEventListener('DOMContentLoaded',openLocalNotice);addEventListener('hashchange',openLocalNotice);
