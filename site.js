{
const $=i=>document.getElementById(i),svg=(r,c='')=>`<svg class="${c}" viewBox="0 0 512 512" aria-hidden="true" style="--t:${r.t}"><path d="${r.ico}"/></svg>`;
$('choix').innerHTML=RACES.map((r,i)=>`<button type="button" id="race-${i}" data-i="${i}">${svg(r)}${r.nom}</button>`).join('');
const montrer=i=>{
  const r=RACES[i];
  document.querySelectorAll('#choix button').forEach((b,k)=>b.setAttribute('aria-pressed',k===i));
  $('fiche').innerHTML=`<div><h3>${r.nom}</h3><p>${r.phrase}</p></div>${svg(r,'grand')}
<ul>${r.plus.map(x=>`<li>${x}</li>`).join('')}${r.moins.map(x=>`<li class="moins">${x}</li>`).join('')}</ul>
<p class="coup"><b>${r.coup}.</b> ${r.texte}</p>`;
};
$('choix').addEventListener('click',e=>{const b=e.target.closest('button');if(b)montrer(+b.dataset.i)});
montrer(7);
}
