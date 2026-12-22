function boutique(liste,avecFiltres){
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const grid=document.getElementById('grid');
grid.innerHTML=liste.map(p=>{
  const imgs=Array.from({length:p.n},(_,i)=>`<img src="img/${p.code}-${i+1}.jpg" alt="${esc(p.nom)}, photo ${i+1}" loading="lazy">`).join('');
  const nav=p.n>1?`<button class="arr p" aria-label="Photo précédente">‹</button><button class="arr n" aria-label="Photo suivante">›</button><div class="dots">${'<i></i>'.repeat(p.n)}</div>`:'';
  const sujet=encodeURIComponent('Réservation : '+p.nom);
  const off=p.vendu||p.reserve;
  const act=off?'':(p.stripe?`<a class="btn" href="${esc(p.stripe)}">Acheter · paiement sécurisé</a>`:`<a class="btn alt" href="mailto:${MAIL}?subject=${sujet}">Réserver par courriel</a><span class="mail">ou écrire à ${MAIL}</span>`);
  return `<article class="card${off?' sold':''}"><div class="gal"><div class="strip">${imgs}</div>${nav}${off?`<span class="tag">${p.vendu?'Vendu':'Réservé'}</span>`:''}</div><div class="info"><div class="row"><h3>${esc(p.nom)}</h3><span class="price">${p.prix} $</span></div><p>${esc(p.desc)}</p>${act}</div></article>`;
}).join('');

if(avecFiltres){
const ORDRE=['Tasses','Verres','Bols','Coupelles','Vases'];
const fb=document.getElementById('filtres');
const cartes=[...grid.children];
const cats=[['Tout',liste.length],...ORDRE.map(t=>[t,liste.filter(p=>p.t===t).length]).filter(x=>x[1])];
fb.innerHTML=cats.map(([t,c],i)=>`<button type="button" data-t="${t}" aria-pressed="${i===0}">${t}<small>${c}</small></button>`).join('');
fb.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;
  fb.querySelectorAll('button').forEach(x=>x.setAttribute('aria-pressed',x===b));
  cartes.forEach((c,i)=>c.hidden=!(b.dataset.t==='Tout'||liste[i].t===b.dataset.t));});
}
for(const g of grid.querySelectorAll('.gal')){
  const s=g.querySelector('.strip'),d=[...g.querySelectorAll('.dots i')];
  const cur=()=>Math.round(s.scrollLeft/s.clientWidth);
  const go=i=>s.scrollTo({left:i*s.clientWidth,behavior:'smooth'});
  const mark=()=>d.forEach((x,i)=>x.classList.toggle('on',i===cur()));
  mark();s.addEventListener('scroll',mark,{passive:true});
  g.querySelector('.p')?.addEventListener('click',()=>go(Math.max(0,cur()-1)));
  g.querySelector('.n')?.addEventListener('click',()=>go(Math.min(d.length-1,cur()+1)));
  s.tabIndex=0;s.addEventListener('keydown',e=>{if(e.key==='ArrowRight')go(Math.min(d.length-1,cur()+1));if(e.key==='ArrowLeft')go(Math.max(0,cur()-1))});
}
}
