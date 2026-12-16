
// ===== GARMENT ILLUSTRATIONS (shaded, coloured and cut by each listing's own description) =====
let ARTN=0;
const COLW=[["bottle teal","#1f5c5a"],["regal plum","#5b2a4c"],["ice blue","#c9dce6"],["sky blue","#9fc4e3"],["ice sage","#c3d1c0"],["buttercream","#f2e3ad"],["navy","#22304d"],["mocha","#7b5c4a"],["wine","#6c2333"],["black","#1f1d1d"],["white","#f5f2ec"],["cream","#efe5d1"],["ivory","#f1eadb"],["grey","#8f9195"],["gray","#8f9195"],["brown","#7a5236"],["bark","#6f5746"],["blue","#5f80b3"],["teal","#2b6b68"],["sage","#b7c6b1"],["plum","#5b2a4c"],["pink","#e3a9b5"],["red","#a8303a"],["green","#5d7a55"],["camel","#b88b5a"],["beige","#d8c6a8"],["linen","#d9ccb2"],["metallic","#a7b0ba"],["denim","#5a7397"]];
const CATCOL={Dresses:"#c79f93",Outerwear:"#8b7e70",Trousers:"#3d3c3e",Tops:"#ebe3d7",Knitwear:"#b7a48d",Skirts:"#3d3c3e",Jumpsuits:"#2f3a4a"};
const hx=h=>[1,3,5].map(i=>parseInt(h.slice(i,i+2),16));
const toh=a=>'#'+a.map(v=>Math.max(0,Math.min(255,Math.round(v))).toString(16).padStart(2,'0')).join('');
const mix=(h,t,p)=>{const a=hx(h),b=hx(t);return toh(a.map((v,i)=>v+(b[i]-v)*p));};
const lum=h=>{const [r,g,b]=hx(h);return (0.299*r+0.587*g+0.114*b)/255;};
function colourOf(d){const n=d.name.toLowerCase();for(const [w,c] of COLW)if(new RegExp("(^|[^a-z])"+w.replace(/[.*+?^${}()|[\]\\]/g,"\\$&")+"([^a-z]|$)").test(n))return c;return CATCOL[d.category]||"#b9ab9b";}
function patternOf(n){n=n.toLowerCase();
 if(/sequin/.test(n))return'sequin';if(/pinstripe|stripe/.test(n))return'stripe';if(/check/.test(n))return'check';if(/houndstooth/.test(n))return'hound';
 if(/floral|printed|print|embroider|applique/.test(n))return'floral';if(/jacquard/.test(n))return'jacq';if(/lace|burnout|organza/.test(n))return'lace';if(/ribbed|knit/.test(n))return'rib';return'';}
function patDef(id,p,base){const a=mix(base,lum(base)<.45?'#ffffff':'#000000',.35),b=lum(base)<.45?'#f0c9a8':'#b24f43',c=lum(base)<.45?'#9fc0b5':'#4f7a6f';
 return {sequin:`<pattern id="${id}" width="6" height="6" patternUnits="userSpaceOnUse"><circle cx="1.5" cy="1.5" r="1" fill="#fff" opacity=".55"/><circle cx="4.5" cy="4.5" r=".9" fill="${a}" opacity=".7"/></pattern>`,
 stripe:`<pattern id="${id}" width="5" height="10" patternUnits="userSpaceOnUse"><path d="M2.5 0V10" stroke="${a}" stroke-width=".6" opacity=".8"/></pattern>`,
 check:`<pattern id="${id}" width="12" height="12" patternUnits="userSpaceOnUse"><path d="M0 6H12M6 0V12" stroke="${a}" stroke-width="2.2" opacity=".45"/></pattern>`,
 hound:`<pattern id="${id}" width="8" height="8" patternUnits="userSpaceOnUse"><path d="M0 0h4v4H0zM4 4h4v4H4z" fill="${a}" opacity=".45"/></pattern>`,
 floral:`<pattern id="${id}" width="22" height="22" patternUnits="userSpaceOnUse"><g opacity=".75"><circle cx="5" cy="6" r="2.6" fill="${b}"/><circle cx="5" cy="6" r="1" fill="#f6e7c8"/><circle cx="16" cy="15" r="2.2" fill="${c}"/><circle cx="16" cy="15" r=".8" fill="#f6e7c8"/><path d="M8 9q3 2 5 0M12 18q-3 2-5 0" stroke="${c}" stroke-width=".7" fill="none"/></g></pattern>`,
 jacq:`<pattern id="${id}" width="14" height="14" patternUnits="userSpaceOnUse"><path d="M7 1L13 7L7 13L1 7Z" fill="none" stroke="${a}" stroke-width=".7" opacity=".6"/><circle cx="7" cy="7" r="1.3" fill="${a}" opacity=".5"/></pattern>`,
 lace:`<pattern id="${id}" width="9" height="9" patternUnits="userSpaceOnUse"><circle cx="4.5" cy="4.5" r="2.4" fill="none" stroke="${a}" stroke-width=".6" opacity=".7"/><circle cx="0" cy="0" r="1.2" fill="none" stroke="${a}" stroke-width=".5" opacity=".6"/></pattern>`,
 rib:`<pattern id="${id}" width="3.5" height="10" patternUnits="userSpaceOnUse"><path d="M1.75 0V10" stroke="${a}" stroke-width=".55" opacity=".45"/></pattern>`}[p]||'';}
const MIR=s=>`<g transform="matrix(-1 0 0 1 160 0)">${s}</g>`;
function sleeve(kind){ // left sleeve paths; mirrored for right
 return {long:'M62 23 Q51 28 48 52 L42 126 Q47 130 54 127 L59 62 Z',elbow:'M62 23 Q51 28 48 52 L45 86 Q51 90 57 87 L59 60 Z',cap:'M62 23 Q52 27 50 42 L59 46 Z',
  balloon:'M62 23 Q48 28 44 56 Q36 92 44 116 Q50 122 56 118 L54 112 Q58 80 59 60 Z',tulip:'M62 23 Q48 30 46 48 Q52 54 60 50 Z',flounce:'M62 23 Q52 30 50 60 Q42 96 38 112 Q50 120 62 112 Q58 90 60 62 Z'}[kind]||'';}
function dressShape(o){const W=o.waist||88,H=o.hem,hw=o.hw;
 const neck={v:'Q72 28 80 46 Q88 28 96 22',crew:'Q80 34 96 22',mock:'Q80 30 96 22',sweet:'L66 34 Q72 29 80 37 Q88 29 94 34 L96 22',square:'L67 36 L93 36 L96 22',surplice:'Q76 34 88 52 Q92 32 96 22'}[o.neck||'crew'];
 if(o.neck==='off')return `M54 38 Q80 46 106 38 Q106 64 ${96} ${W} Q${80+hw*.55} ${(W+H)/2} ${80+hw} ${H} Q80 ${H+8} ${80-hw} ${H} Q${80-hw*.55} ${(W+H)/2} 64 ${W} Q54 64 54 38 Z`;
 if(o.neck==='bandeau')return `M60 40 Q80 44 100 40 Q102 64 ${96} ${W} Q${80+hw*.55} ${(W+H)/2} ${80+hw} ${H} Q80 ${H+8} ${80-hw} ${H} Q${80-hw*.55} ${(W+H)/2} 64 ${W} Q58 64 60 40 Z`;
 return `M64 22 ${neck} Q104 30 102 48 Q100 70 96 ${W} Q${80+hw*.55} ${(W+H)/2} ${80+hw} ${H} Q80 ${H+8} ${80-hw} ${H} Q${80-hw*.55} ${(W+H)/2} 64 ${W} Q60 70 58 48 Q56 30 64 22 Z`;}
function dressFolds(o){const W=o.waist||88,H=o.hem,hw=o.hw;return `M64 ${W} Q80 ${W+4} 96 ${W} M80 ${W+6} Q79 ${(W+H)/2} 76 ${H} M70 ${W+4} Q62 ${(W+H)/2} ${80-hw*.6} ${H} M90 ${W+4} Q99 ${(W+H)/2} ${80+hw*.6} ${H}`;}
function plan(d){const n=d.name.toLowerCase(),c=d.category;
 if(c==='Dresses'){
  const o={neck:'crew',hem:172,hw:40,sl:''};
  if(/gown|maxi/.test(n)){o.hem=212;o.hw=/ballgown/.test(n)?64:/column|bandeau/.test(n)?30:48;}
  if(/mini|tunic/.test(n)){o.hem=132;o.hw=30;} if(/tea length/.test(n)){o.hem=188;o.hw=48;}
  if(/slip/.test(n)){o.neck='v';o.hw=36;o.strap=1;}
  if(/sweetheart/.test(n))o.neck='sweet'; if(/v-neck|front-split/.test(n))o.neck='v'; if(/surplice/.test(n))o.neck='surplice';
  if(/off-the-shoulder/.test(n))o.neck='off'; if(/bandeau/.test(n))o.neck='bandeau'; if(/mock|high neck|collar/.test(n))o.neck='mock';
  if(/long-sleeve|illusion|collar|high neck/.test(n))o.sl='long'; if(/elbow/.test(n))o.sl='elbow'; if(/balloon/.test(n))o.sl='balloon';
  if(/tulip/.test(n))o.sl='tulip'; if(/crew-neck gown|margot/.test(n))o.sl='cap'; if(/sheath/.test(n)){o.hw=24;o.hem=160;}
  if(d.brand==='Marc Cain'||d.brand==='Armani Exchange')o.sl='cap';
  if(/cut-out|cut out/.test(n))o.cut=1; if(/tiered/.test(n))o.tier=1; if(/tie waist|wrap waist|bust tie/.test(n))o.tie=1;
  return {kind:'dress',o};}
 if(c==='Outerwear'){if(/puffer/.test(n))return{kind:'puffer'};if(/windbreaker/.test(n))return{kind:'wind'};if(/coat/.test(n))return{kind:'coat',belt:/belted|wrap/.test(n),db:/lady day/.test(n)};
  return {kind:'blazer',open:/open front|split sleeve|funnel/.test(n),two:/two button/.test(n)};}
 if(c==='Trousers'){if(/jeans/.test(n))return{kind:'trouser',leg:/barrel/.test(n)?'barrel':'straight',jeans:1};if(/legging/.test(n))return{kind:'trouser',leg:'slim',stirrup:1};
  return {kind:'trouser',leg:/flare/.test(n)?'flare':/wide/.test(n)?'wide':/ankle/.test(n)?'slim':'straight',pleat:/pleat/.test(n)};}
 if(c==='Skirts')return{kind:'skirt'};
 if(c==='Knitwear')return /button up|cardigan/.test(n)?{kind:'cardigan'}:{kind:'knit'};
 if(c==='Jumpsuits')return /unitard|romper/.test(n)?{kind:'romper'}:{kind:'jumpsuit'};
 return {kind:'blouse',tie:/tie neck/.test(n),ruffle:/ruffle|flounce/.test(n),flounce:/flounce/.test(n)};}
function build(p){ // returns {sil:[paths], det:'detail paths', btn:[[x,y]]}
 const k=p.kind;
 if(k==='dress'){const o=p.o,sil=[dressShape(o)];let det=dressFolds(o);
  if(o.sl){const s=sleeve(o.sl);sil.unshift(s,'MIR:'+s);}
  if(o.strap)det+=' M66 22 L67 12 M94 22 L93 12';
  if(o.tier)det+=` M${80-o.hw*.45} 120 Q80 126 ${80+o.hw*.45} 120 M${80-o.hw*.7} 148 Q80 154 ${80+o.hw*.7} 148`;
  if(o.tie)det+=' M80 90 q-9 -7 -14 0 q5 6 14 0 q9 -7 14 0 q-5 6 -14 0 M80 90 l-6 18 M80 90 l7 17';
  if(o.cut)det+=' M72 64 q8 8 16 0 q-8 -6 -16 0';
  return {sil,det};}
 if(k==='blazer'||k==='coat'){const hem=k==='coat'?198:142,sil=['M58 24 Q46 30 44 56 L38 '+(hem-4)+' L50 '+(hem-2)+' L56 70 Z','MIR:M58 24 Q46 30 44 56 L38 '+(hem-4)+' L50 '+(hem-2)+' L56 70 Z',
  `M58 24 L70 19 Q80 22 90 19 L102 24 Q112 30 110 52 L${k==='coat'?116:112} ${hem} Q80 ${hem+6} ${k==='coat'?44:48} ${hem} L50 52 Q48 30 58 24 Z`];
  let det=`M70 19 L63 38 L69 42 L65 48 L78 ${p.open?150:84} M90 19 L97 38 L91 42 L95 48 L82 ${p.open?150:84}`;
  if(!p.open)det+=` M80 84 L81 ${hem+4}`; det+=` M54 ${hem-38} h18 M88 ${hem-38} h18 M40 ${hem-14} l12 2 M120 ${hem-14} l-12 2 M66 60 Q64 100 66 ${hem-6} M94 60 Q96 100 94 ${hem-6}`;
  const btn=p.open?[]:k==='coat'&&p.db?[[72,98],[88,98],[72,122],[88,122]]:p.two?[[81,96],[81,116]]:[[81,98]];
  if(p.belt)det+=` M48 112 Q80 118 112 112 M48 120 Q80 126 112 120 M80 118 l-8 30 M80 118 l6 32`;
  return {sil,det,btn};}
 if(k==='puffer'||k==='wind'){const sil=['M58 28 Q44 34 42 62 Q36 100 40 136 Q47 141 54 137 L58 72 Z','MIR:M58 28 Q44 34 42 62 Q36 100 40 136 Q47 141 54 137 L58 72 Z',
  'M58 28 L64 14 H96 L102 28 Q114 36 112 62 L114 146 Q80 154 46 146 L48 62 Q46 36 58 28 Z'];
  let det='M80 14 V150 M64 28 H96';
  if(k==='puffer')det+=' M48 52 Q80 58 112 52 M48 74 Q80 80 112 74 M48 96 Q80 102 113 96 M47 118 Q80 124 113 118 M41 80 Q48 82 56 80 M40 106 Q47 108 55 106 M119 80 Q112 82 104 80 M120 106 Q113 108 105 106';
  else det+=' M47 138 Q80 144 113 138 M76 140 l-2 12 M84 140 l2 12 M52 70 l12 26 M108 70 l-12 26';
  return {sil,det};}
 if(k==='trouser'){const L={wide:'M50 32 L110 32 L124 210 L88 210 L80 82 L72 210 L36 210 Z',straight:'M50 32 L110 32 L114 210 L86 210 L80 82 L74 210 L46 210 Z',
  flare:'M50 32 L110 32 L106 140 Q112 182 126 210 L88 210 Q86 172 83 140 L80 82 L77 140 Q74 172 72 210 L34 210 Q48 182 54 140 Z',
  barrel:'M50 32 L110 32 Q126 122 108 210 L88 210 Q92 140 80 84 Q68 140 72 210 L52 210 Q34 122 50 32 Z',slim:'M52 32 L108 32 L102 206 L88 206 L80 82 L72 206 L58 206 Z'}[p.leg];
  const sil=['M50 20 H110 V32 H50 Z',L];let det='M80 32 Q82 52 80 66 M53 34 Q60 48 55 58 M107 34 Q100 48 105 58 M66 36 L64 206 M94 36 L96 206';
  if(p.pleat)det+=' M62 32 L60 56 M98 32 L100 56';
  if(p.jeans)det+=' M58 20 V32 M80 20 V32 M102 20 V32 M98 36 h8 v7 h-8 Z';
  if(p.stirrup)det+=' M60 206 Q66 214 72 206 M88 206 Q94 214 100 206';
  return {sil,det,btn:[[80,26]],stitch:p.jeans?'#c98a3c':''};}
 if(k==='skirt')return {sil:['M54 26 H106 V36 H54 Z','M54 36 L106 36 L120 172 Q80 180 40 172 Z'],det:'M62 36 L52 174 M71 36 L66 176 M80 36 V178 M89 36 L94 176 M98 36 L108 174',btn:[[100,31]]};
 if(k==='knit'||k==='cardigan'){const sil=['M58 24 Q44 30 42 58 L36 126 L50 130 L56 66 Z','MIR:M58 24 Q44 30 42 58 L36 126 L50 130 L56 66 Z','M58 24 Q80 32 102 24 Q114 30 112 58 L110 146 Q80 152 50 146 L48 58 Q46 30 58 24 Z'];
  let det='M66 25 Q80 36 94 25 M66 29 Q80 40 94 29 M50 136 Q80 142 110 136 M37 118 L50 121 M123 118 L110 121';
  const btn=[];if(k==='cardigan'){det+=' M80 34 V150';[52,72,92,112,132].forEach(y=>btn.push([84,y]));}
  return {sil,det,btn};}
 if(k==='jumpsuit')return {sil:[sleeve('cap'),'MIR:'+sleeve('cap'),'M64 22 L72 20 L80 36 L88 20 L96 22 Q104 30 102 50 L98 92 L112 210 L86 210 L80 120 L74 210 L48 210 L62 92 L58 50 Q56 30 64 22 Z'],
  det:'M72 20 L76 30 L80 36 M88 20 L84 30 L80 36 M80 36 V92 M62 92 Q80 98 98 92 M62 98 Q80 104 98 98 M68 120 L64 208 M92 120 L96 208',btn:[[80,52],[80,70]]};
 if(k==='romper')return {sil:['M64 30 L66 40 Q72 34 80 42 Q88 34 94 40 L96 30 Q104 40 102 60 L100 96 Q104 116 110 134 L84 136 L80 120 L76 136 L50 134 Q56 116 60 96 L58 60 Q56 40 64 30 Z'],det:'M64 30 L66 14 M96 30 L94 14 M60 96 Q80 100 100 96'};
 // blouse
 const sil=[p.flounce?sleeve('flounce'):'M60 24 Q48 30 44 54 L38 128 L50 131 L56 66 Z',p.flounce?'MIR:'+sleeve('flounce'):'MIR:M60 24 Q48 30 44 54 L38 128 L50 131 L56 66 Z','M60 24 Q80 30 100 24 Q112 30 112 54 L108 142 Q80 148 52 142 L48 54 Q48 30 60 24 Z'];
 let det='M80 30 V144',btn=[[82,52],[82,72],[82,92],[82,112]];
 if(p.tie){det+=' M70 26 Q80 40 90 26 M80 38 q-10 -6 -16 2 q6 6 16 -2 q10 -6 16 2 q-6 6 -16 -2 M80 38 l-8 26 M80 38 l7 28';btn=btn.slice(1);}
 else if(p.ruffle)det+=' M68 26 q4 6 8 0 q4 6 8 0 q4 6 8 0 M80 30 q-4 8 0 14 q4 8 0 14 q-4 8 0 14';
 else det+=' M66 24 L72 36 L80 30 L88 36 L94 24';
 return {sil,det,btn};}
function art(d){const id='g'+(++ARTN),base=colourOf(d),pat=patternOf(d.name),dark=lum(base)<.4;
 const lite=mix(base,'#ffffff',.22),shade=mix(base,'#000000',.24),edge=dark?mix(base,'#ffffff',.28):mix(base,'#000000',.45),det=dark?mix(base,'#ffffff',.4):mix(base,'#000000',.38);
 const B=build(plan(d)),paths=B.sil.map(s=>s.startsWith('MIR:')?MIR(`<path d="${s.slice(4)}"/>`):`<path d="${s}"/>`).join('');
 const btn=(B.btn||[]).map(([x,y])=>`<circle cx="${x}" cy="${y}" r="2.3" fill="${mix(base,dark?'#ffffff':'#000000',.5)}"/><circle cx="${x-.7}" cy="${y-.7}" r=".7" fill="#fff" opacity=".5"/>`).join('');
 return `<svg viewBox="0 0 160 228" role="img" aria-label="${esc(d.name)}"><defs><linearGradient id="${id}s" x1="0" x2="1"><stop offset="0" stop-color="${lite}"/><stop offset=".45" stop-color="${base}"/><stop offset="1" stop-color="${shade}"/></linearGradient>
 <linearGradient id="${id}v" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff" stop-opacity=".18"/><stop offset=".5" stop-color="#fff" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".12"/></linearGradient>${pat?patDef(id+'p',pat,base):''}</defs>
 
 <g fill="url(#${id}s)" stroke="${edge}" stroke-width="1.1" stroke-linejoin="round">${paths}</g>
 <g fill="url(#${id}v)">${paths}</g>
 ${pat?`<g fill="url(#${id}p)">${paths}</g>`:''}
 <path d="${B.det}" fill="none" stroke="${B.stitch||det}" stroke-width=".9" stroke-linecap="round" opacity=".55" ${B.stitch?'stroke-dasharray="2 1.6"':''}/>${btn}</svg>`;}
