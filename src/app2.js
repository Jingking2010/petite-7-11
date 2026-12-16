
$("sortBy").addEventListener('change',e=>{sortBy=e.target.value;render();});
$("incReg").addEventListener('change',e=>{incReg=e.target.checked;render();});
$("nearMiss").addEventListener('change',e=>{near=e.target.checked;render();});
$("reset").onclick=()=>{Object.keys(F).forEach(k=>F[k]='all');near=false;$("nearMiss").checked=false;drawChips();render();};

// ===== DIRECTORY =====
const DF={region:"all",tier:"all",pet:false,checked:false,q:""};
const REG=["nordic","south","west","east","us","ca","jp","cn","au","kr","sea","in","latam","mea"],TIERS=["lux","pre","high","ret"];
const RCOL={nordic:'#9db4ff',south:'#ffb38a',west:'#ff86b0',east:'#c9b6ff',us:'#ffd43b',ca:'#ff8a8a',jp:'#fffaf6',cn:'#ff4f8b',au:'#7fd8be',kr:'#b5e3ff',sea:'#c7f08b',in:'#ffa94d',latam:'#ffd6e7',mea:'#e6c27a'};
const fold=x=>x.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'');
const TIER_ORDER={lux:0,pre:1,high:2,ret:3};
function termsFor(b){const t=PR.country==="CH"?b.ch:(OTHER[PR.country]||{})[b.n];if(t)return t;
  const st=delivState(b.n,PR.country);if(st==="unk")return null;const c=trm('countries',PR.country);
  return {sh:(st==="yes"?"✓ ":"✕ ")+sh_(st,{c}),fr:"—",du:"—",re:"—",src:(DELIV[b.n]||{}).src};}
function dirChips(){
  $("regionChips").innerHTML=['all',...REG].map(r=>`<button class="chip${DF.region===r?' on':''}" data-r="${r}">${esc(trm('regions',r))}</button>`).join('');
  $("tierChips").innerHTML=['all',...TIERS].map(t=>`<button class="chip${DF.tier===t?' on':''}" data-t2="${t}">${esc(trm('tiers',t))}</button>`).join('');}
$("regionChips").addEventListener('click',e=>{const b=e.target.closest('.chip');if(!b)return;DF.region=b.dataset.r;dirChips();renderDir();});
$("tierChips").addEventListener('click',e=>{const b=e.target.closest('.chip');if(!b)return;DF.tier=b.dataset.t2;dirChips();renderDir();});
$("petOnly").addEventListener('change',e=>{DF.pet=e.target.checked;renderDir();});
$("checkedOnly").addEventListener('change',e=>{DF.checked=e.target.checked;renderDir();});
$("dsearch").addEventListener('input',e=>{DF.q=e.target.value.toLowerCase().trim();renderDir();});
function worldSum(){$("worldSum").innerHTML=REG.map(r=>`<button style="background:${RCOL[r]}" data-r="${r}"><b>${BR.filter(b=>b.r===r).length}</b><small>${esc(trm('regions',r))}</small></button>`).join('');}
$("worldSum").addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;DF.region=b.dataset.r;dirChips();renderDir();$("dirList").scrollIntoView({behavior:'smooth'});});
function ticker(){const names=BR.filter(b=>b.t==='lux'||b.t==='pre').map(b=>b.n);const pick=[];for(let i=0;i<40;i++)pick.push(names[(i*37)%names.length]);const h=pick.map(n=>`<span>${esc(n)}</span>`).join('');$("ticker").innerHTML=h+h;}
function renderDir(){
  const cname=trm('countries',PR.country);
  $("dirLede").textContent=tr('dirLede').replace('{c}',cname);
  const list=BR.filter(b=>(DF.region==='all'||b.r===DF.region)&&(DF.tier==='all'||b.t===DF.tier)&&(!DF.pet||b.p)&&(!DF.checked||termsFor(b))&&(!DF.q||fold(b.n+' '+trm('countries',b.c)).includes(fold(DF.q))));
  $("dCount").textContent=`${list.length} ${tr('brandsN')}`;
  $("dirList").innerHTML=REG.map(r=>{const L2=list.filter(b=>b.r===r).sort((a,b)=>TIER_ORDER[a.t]-TIER_ORDER[b.t]||a.n.localeCompare(b.n));
    if(!L2.length)return '';
    return `<h3 class="reg-h" style="--rc:${RCOL[r]}">${esc(trm('regions',r))}<small>${L2.length} ${tr('brandsN')}</small></h3><div class="bgrid">${L2.map(card).join('')}</div>`;}).join('')||`<div class="empty">${tr('empty')}</div>`;
  function card(b){const t=termsFor(b);
    const url=b.u||('https://www.google.com/search?q='+encodeURIComponent(b.n+' official site'));
    const rows=t?`<div class="terms"><div><i>${tr('shipping')}</i><span>${esc(t.sh)}</span></div><div><i>${tr('freeOver')}</i><span>${esc(t.fr)}</span></div><div><i>${tr('duties')}</i><span>${esc(t.du)}</span></div><div><i>${tr('returns')}</i><span>${esc(t.re)}</span></div><div class="ok"><i>${tr('checked')}</i><span>16 Dec 2026</span></div></div>`
      :`<div class="terms none">${esc(tr('notChecked').replace('{c}',cname))}</div>`;
    return `<div class="bcard"><div class="bh"><span class="mono" style="background:${RCOL[b.r]}">${esc([...b.n][0])}</span><div><div class="bn">${esc(b.n)}</div><div class="bo">${esc(trm('countries',b.c))}</div></div></div>
      <div class="pills"><span class="pill t-${b.t}">${esc(trm('tiers',b.t))}</span>${b.p?`<span class="pill pet">${tr('petite')}</span>`:''}</div>
      ${rows}<div class="blinks"><a href="${esc(url)}" target="_blank" rel="noopener">${tr('visit')} →</a>${t&&t.src?`<a href="${esc(t.src)}" target="_blank" rel="noopener">${tr('terms')}</a>`:''}</div></div>`;}
}

// ===== TABS =====
document.querySelectorAll('.tab').forEach(b=>b.onclick=()=>{
  document.querySelectorAll('.tab').forEach(x=>x.classList.toggle('on',x===b));
  $("view-deals").hidden=b.dataset.view!=='deals';$("view-dir").hidden=b.dataset.view!=='dir';});

// ===== PREFERENCES =====
function fillSelects(){
  $("selCountry").innerHTML=Object.keys(COUNTRIES).map(c=>`<option value="${c}"${c===PR.country?' selected':''}>${esc(trm('countries',c))}</option>`).join('');
  $("selCur").innerHTML=Object.keys(RATE).map(c=>`<option value="${c}"${c===PR.cur?' selected':''}>${c}</option>`).join('');
  $("selLang").innerHTML=Object.keys(T).map(l=>`<option value="${l}"${l===PR.lang?' selected':''}>${T[l].name}</option>`).join('');}
function applyLang(){
  document.documentElement.lang=PR.lang==='zh'?'zh-Hans':PR.lang;
  document.querySelectorAll('[data-t]').forEach(el=>el.textContent=tr(el.dataset.t));
  document.querySelectorAll('[data-tp]').forEach(el=>el.placeholder=tr(el.dataset.tp));
  $("rateNote1").textContent=tr('rates');}
function refresh(){renderLive();renderLook();worldSum();ticker();fillSelects();applyLang();drawChips();dirChips();stats();render();renderDir();savePrefs();}
$("selCountry").addEventListener('change',e=>{PR.country=e.target.value;PR.cur=COUNTRIES[PR.country]||PR.cur;refresh();});
$("selCur").addEventListener('change',e=>{PR.cur=e.target.value;refresh();});
$("selLang").addEventListener('change',e=>{PR.lang=e.target.value;refresh();});
refresh();
if($("dirN"))$("dirN").textContent=BR.length;
}
</script>
</body>
</html>
