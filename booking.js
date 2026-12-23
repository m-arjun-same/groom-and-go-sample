/* Groom&Go one-page booking: everything the client needs, no account, no OTP.
   Summary is always visible; one tap sends the full booking to WhatsApp. */
const PETS=[
 {id:'cat',n:'Cat',sub:'AED 150–230',svc:[
  ['Shower & Blowdry',150,'60 mins · Wash, blow-dry, brushing, perfume'],
  ['Haircut / Shave',150,'60 mins · Cut or shave, brushing, perfume'],
  ['Basic Grooming',180,'45 mins · Wash, nails, ears, eyes, brushing, perfume'],
  ['Full Grooming',230,'60 mins · Cut, wash, nails, ears, eyes, teeth, anal glands, perfume']]},
 {id:'small',n:'Small Dog',sub:'Up to ~10 kg',svc:[
  ['Shower & Blowdry',150,'60 mins · Wash, blow-dry, brushing, perfume'],
  ['Haircut / Shave',150,'60 mins · Cut or shave, brushing, perfume'],
  ['Basic Grooming',185,'60 mins · Wash, nails, ears, eyes, brushing, perfume'],
  ['Full Grooming',250,'75 mins · Cut, wash, nails, ears, eyes, teeth, anal glands, perfume']]},
 {id:'medium',n:'Medium Dog',sub:'~10–25 kg',svc:[
  ['Shower & Blowdry',170,'60 mins · Wash, blow-dry, brushing, perfume'],
  ['Haircut / Shave',170,'60 mins · Cut or shave, brushing, perfume'],
  ['Basic Grooming',215,'75 mins · Wash, nails, ears, eyes, brushing, perfume'],
  ['Full Grooming',270,'75 mins · Cut, wash, nails, ears, eyes, teeth, anal glands, perfume']]},
 {id:'large',n:'Large Dog',sub:'25 kg and up',svc:[
  ['Shower & Blowdry',190,'75 mins · Wash, blow-dry, brushing, perfume'],
  ['Haircut / Shave',190,'75 mins · Cut or shave, brushing, perfume'],
  ['Basic Grooming',249,'90 mins · Wash, nails, ears, eyes, brushing, perfume'],
  ['Full Grooming',350,'95 mins · Cut, wash, nails, ears, eyes, teeth, anal glands, perfume']]},
 {id:'bird',n:'Bird',sub:'AED 150',svc:[
  ['Full Bird Grooming',150,'45 mins · Feather trim, gentle wash & dry, beak filing, nails']]},
 {id:'rabbit',n:'Rabbit',sub:'AED 150',svc:[
  ['Basic Rabbit Grooming',150,'45 mins · Gentle wash, brushing, ears, eyes, nails, perfume']]},
];
const ADDONS=['Teeth brushing','Ear & eye cleaning','Nail clipping & filing','Paw care','Perfume finish','De-shedding help','Matted coat care'];
const AREAS=['Al Barsha','Al Quoz','Al Warqa','Arabian Ranches','Business Bay','Damac Hills','Deira','Discovery Gardens','Downtown Dubai','Dubai Hills','Dubai Marina','Dubai Silicon Oasis','Emirates Hills','Festival City','International City','Jebel Ali','JLT','Jumeirah','Jumeirah Village Circle','Mirdif','Motor City','Muhaisnah','Palm Jumeirah','Rashidiya','Remraam','Sports City','Springs / Meadows','The Villa','Umm Suqeim','Other area'];
const TIMES=['9:00 AM','10:00 AM','11:00 AM','12:00 PM','1:00 PM','2:00 PM','3:00 PM','4:00 PM','5:00 PM','6:00 PM','7:00 PM','8:00 PM'];
const state={pet:null,svc:null,addons:new Set(),dateObj:null,time:null};
const el=id=>document.getElementById(id);

el('petChips').innerHTML=PETS.map((p,i)=>`<button class="chip" data-i="${i}">${p.n}<small>${p.sub}</small></button>`).join('');
el('addonChips').innerHTML=ADDONS.map(a=>`<button class="chip" data-a="${a}">${a}</button>`).join('');
el('area').innerHTML='<option value="">Choose your area…</option>'+AREAS.map(a=>`<option>${a}</option>`).join('');

const fmt=d=>d.toLocaleDateString('en-GB',{weekday:'short',day:'numeric',month:'short'});
const today=new Date();today.setHours(0,0,0,0);
let calMonth=new Date(today.getFullYear(),today.getMonth(),1);
function renderCal(){
 const y=calMonth.getFullYear(),m=calMonth.getMonth();
 const first=new Date(y,m,1),startDay=(first.getDay()+6)%7,daysIn=new Date(y,m+1,0).getDate();
 const maxMonth=new Date(today.getFullYear(),today.getMonth()+2,1);
 let cells=['Mon','Tue','Wed','Thu','Fri','Sat','Sun'].map(d=>`<span class="dow">${d}</span>`).join('');
 for(let i=0;i<startDay;i++)cells+='<span class="blank"></span>';
 for(let d=1;d<=daysIn;d++){
  const date=new Date(y,m,d),past=date<today;
  const on=state.dateObj&&date.getTime()===state.dateObj.getTime();
  cells+=`<button data-d="${d}" ${past?'disabled':''} class="${date.getTime()===today.getTime()?'today':''} ${on?'on':''}">${d}</button>`;
 }
 el('cal').innerHTML=`<div class="cal-head">
  <button id="calPrev" ${calMonth<=new Date(today.getFullYear(),today.getMonth(),1)?'disabled':''} aria-label="Previous month">←</button>
  <h3>${calMonth.toLocaleDateString('en-GB',{month:'long',year:'numeric'})}</h3>
  <button id="calNext" ${calMonth>=maxMonth?'disabled':''} aria-label="Next month">→</button></div>
  <div class="cal-grid">${cells}</div>`;
 el('calPrev').onclick=()=>{calMonth.setMonth(calMonth.getMonth()-1);renderCal()};
 el('calNext').onclick=()=>{calMonth.setMonth(calMonth.getMonth()+1);renderCal()};
 el('cal').querySelectorAll('.cal-grid button').forEach(b=>b.onclick=()=>{
  state.dateObj=new Date(y,m,+b.dataset.d);renderCal();summary()});
}
el('timeChips').innerHTML=TIMES.map(t=>`<button class="chip" data-t="${t}">${t}</button>`).join('');

function renderSvc(){
 const p=PETS[state.pet];
 el('svcList').innerHTML=p?p.svc.map((s,i)=>`
  <button class="svc-opt ${state.svc===i?'on':''}" data-i="${i}">
   <span class="p">AED ${s[1]}</span><h3>${s[0]}</h3><p>${s[2]}</p></button>`).join('')
  :'<p class="hint">Choose your pet above and the grooms appear here.</p>';
 el('svcList').querySelectorAll('.svc-opt').forEach(b=>b.onclick=()=>{state.svc=+b.dataset.i;renderSvc();summary()});
}
function summary(){
 const p=state.pet!=null?PETS[state.pet]:null;
 const s=p&&state.svc!=null?p.svc[state.svc]:null;
 const petName=el('petName').value.trim(),breed=el('petBreed').value.trim();
 const rows=[
  ['Pet',p?(petName?`${petName} · `:'')+p.n+(breed?` (${breed})`:''):'—'],
  ['Groom',s?s[0]:'—'],
  ['Add-ons',state.addons.size?[...state.addons].join(', '):'None'],
  ['When',state.dateObj?fmt(state.dateObj)+(state.time?` · ${state.time}`:''):'—'],
  ['Where',el('area').value||'—'],
 ];
 const esc=t=>String(t).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
 el('sumRows').innerHTML=rows.map(([k,v])=>`<div class="sum-row"><span class="k">${esc(k)}</span><span class="v">${esc(v)}</span></div>`).join('');
 const total=s?Math.round(s[1]*.85):null;
 el('sumAmt').textContent=s?`AED ${total}`:'—';
 const bill=el('bill');
 if(bill){bill.innerHTML=s?`<h3>Final bill</h3>
  <div class="bill-row"><span>${esc(s[0])}<small>${esc(p.n)}${petName?' · '+esc(petName):''}${breed?' ('+esc(breed)+')':''}</small></span><span class="v">AED ${s[1]}</span></div>
  ${state.addons.size?`<div class="bill-row"><span>Add-ons<small>${esc([...state.addons].join(', '))}</small></span><span class="v">Confirmed on WhatsApp</span></div>`:''}
  <div class="bill-row"><span>First groom offer<small>15% off</small></span><span class="v">− AED ${s[1]-total}</span></div>
  <div class="bill-row"><span>When &amp; where<small>${state.dateObj?esc(fmt(state.dateObj))+(state.time?' · '+esc(state.time):''):'Pick date &amp; time'}${el('area').value?' · '+esc(el('area').value):''}</small></span><span class="v">VAT included</span></div>
  <div class="bill-total"><span>Total to pay</span><span class="amt">AED ${total}</span></div>`
 :'<h3>Final bill</h3><p class="empty">Pick your pet and groom above — your full bill appears here before you send.</p>';}
}
el('petChips').querySelectorAll('.chip').forEach(b=>b.onclick=()=>{
 state.pet=+b.dataset.i;state.svc=null;
 el('petChips').querySelectorAll('.chip').forEach(x=>x.classList.toggle('on',x===b));
 renderSvc();summary()});
el('addonChips').querySelectorAll('.chip').forEach(b=>b.onclick=()=>{
 const a=b.dataset.a;state.addons.has(a)?state.addons.delete(a):state.addons.add(a);
 b.classList.toggle('on');summary()});

el('timeChips').querySelectorAll('.chip').forEach(b=>b.onclick=()=>{
 state.time=b.dataset.t;
 el('timeChips').querySelectorAll('.chip').forEach(x=>x.classList.toggle('on',x===b));summary()});
['petName','petBreed','area'].forEach(id=>el(id).addEventListener('input',summary));

el('bookBtn').onclick=()=>{
 const need=[];
 if(state.pet==null)need.push(['your pet','stepPet']);
 if(state.svc==null)need.push(['a groom','stepSvc']);
 if(!state.dateObj||!state.time)need.push(['date & time','stepWhen']);
 if(!el('yourName').value.trim()||!el('yourPhone').value.trim()||!el('area').value)need.push(['your name, number & area','stepYou']);
 if(need.length){
  el('miss').textContent='Almost there — just add '+need.map(n=>n[0]).join(', ')+'.';
  document.getElementById(need[0][1]).scrollIntoView({behavior:'smooth',block:'start'});
  return;
 }
 el('miss').textContent='';
 const p=PETS[state.pet],s=p.svc[state.svc];
 const lines=[
  'Hi Groom&Go! I would like to book a groom.',
  '',
  `Pet: ${el('petName').value.trim()||'—'} (${p.n}${el('petBreed').value.trim()?', '+el('petBreed').value.trim():''}${el('petAge').value.trim()?', '+el('petAge').value.trim():''})`,
  el('petNotes').value.trim()?`Pet notes: ${el('petNotes').value.trim()}`:null,
  `Service: ${s[0]} — AED ${s[1]} (VAT included)`,
  state.addons.size?`Add-ons: ${[...state.addons].join(', ')}`:null,
  `Date & time: ${fmt(state.dateObj)} at ${state.time}`,
  `Name: ${el('yourName').value.trim()}`,
  `Phone: ${el('yourPhone').value.trim()}`,
  `Area: ${el('area').value}${el('address').value.trim()?' — '+el('address').value.trim():''}`,
  el('notes').value.trim()?`Notes: ${el('notes').value.trim()}`:null,
  '',
  'Please confirm. Thank you!',
 ].filter(Boolean).join('\n');
 window.open('https://wa.me/971552450910?text='+encodeURIComponent(lines),'_blank');
};
renderSvc();renderCal();summary();
