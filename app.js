const WA='https://wa.me/971552450910';
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];

/* menu */
const ov=$('#overlay'),mb=$('#menuBtn');
mb.onclick=()=>{const o=ov.classList.toggle('open');mb.textContent=o?'Close':'Menu';document.body.style.overflow=o?'hidden':''};
$$('#overlay a').forEach(a=>a.onclick=()=>{ov.classList.remove('open');document.body.style.overflow='';mb.textContent='Menu'});

/* reveal */
const io=new IntersectionObserver(es=>es.forEach(e=>e.isIntersecting&&e.target.classList.add('in')),{threshold:.12});
$$('.reveal').forEach(el=>io.observe(el));

/* flip cards */
$$('.flip').forEach(f=>f.onclick=()=>f.classList.toggle('flipped'));

/* ---- landing: pinned services ---- */
const SERVICES=[
 {n:'Full Grooming',img:'assets/s09.webp',alt:'Poodle being scissor-finished',d:'Haircut or shave, wash and blow-dry, nails, ears, eyes, teeth and perfume. The complete reset, at your door.',p:'From AED 230'},
 {n:'Basic Grooming',img:'assets/arc-yorkie.png?v=15',alt:'Dog enjoying a shower in the van',d:'Wash and blow-dry, nail clipping and filing, ear and eye cleaning, brushing and perfume.',p:'From AED 180'},
 {n:'Shower & Blowdry',img:'assets/arc-yorkie.png?v=15',alt:'Spaniel covered in shampoo foam',d:'A deep wash, a proper blow-dry, a brush-out and a spritz of perfume. For the weeks between cuts.',p:'From AED 150'},
 {n:'Haircut & Shave',img:'assets/s05.jpg',alt:'Small dog getting a scissor cut',d:'Cut or shave to your brief, brushed out and finished with perfume. No shower, all shape.',p:'From AED 150'},
 {n:'Cat Grooming',img:'assets/s03.webp',alt:'White cat calm on the grooming table',d:'Gentle, dog-free and unhurried. Shower, cut, basic or full — priced AED 150 to 230.',p:'AED 150–230'},
 {n:'Bird & Rabbit',img:'assets/s16.jpg',alt:'Red parrot portrait',d:'Feather trim, beak and nails for birds; a gentle wash, brush and nail care for rabbits.',p:'AED 150'},
];
const pin=$('#svcPin');
if(pin){
 const rail=$('#svcRail'),txt=$('#svcText'),dots=$('#svcDots');
 rail.innerHTML=SERVICES.map(s=>`<figure><img src="${s.img}" alt="${s.alt}"></figure>`).join('');
 dots.innerHTML=SERVICES.map(()=>'<i></i>').join('');
 let cur=-1;
 const setText=i=>{if(i===cur)return;cur=i;const s=SERVICES[i];
  txt.innerHTML=`<span class="svc-num">0${i+1}</span><h2>${s.n}</h2><p>${s.d}</p><p class="svc-price">${s.p} · VAT included</p><a class="svc-view" href="services.html">View →</a>`;
  [...dots.children].forEach((d,j)=>d.classList.toggle('on',j===i));};
 const onScroll=()=>{
  const r=pin.getBoundingClientRect(),total=pin.offsetHeight-innerHeight;
  const p=Math.min(1,Math.max(0,-r.top/total)),f=p*(SERVICES.length-1);
  const figs=[...rail.children],step=figs[0].offsetWidth+parseFloat(getComputedStyle(figs[0]).marginRight);
  rail.style.transform=`translateX(${-f*step}px)`;
  const k=innerWidth<900?.3:.38;
  figs.forEach((fg,i)=>{const d=Math.abs(i-f);
   fg.style.transform=`scale(${1-Math.min(d,1.5)*k})`;
   fg.style.opacity=Math.max(.22,1-d*.55)});
  setText(Math.round(f));
 };
 addEventListener('scroll',()=>requestAnimationFrame(onScroll),{passive:true});
 addEventListener('resize',onScroll);onScroll();
}


/* ---- arc treatments (second section) ---- */
const ARC=[
 ['Full Grooming','(cut, wash, nails, ears, teeth & perfume)','✂','From <b>AED 230</b> · VAT included','assets/arc-golden.png?v=15'],
 ['Basic Grooming','(wash, nails, ears, eyes & brushing)','♨','From <b>AED 180</b> · VAT included','assets/arc-yorkie.png?v=15'],
 ['Shower & Blowdry','(for clean skin & healthy coat)','◍','From <b>AED 150</b> · VAT included','assets/arc-poodle.png?v=15'],
 ['Haircut / Shave','(the shape, finished by hand)','✄','From <b>AED 150</b> · VAT included','assets/arc-poodle.png?v=15'],
 ['Cat Grooming','(gentle, cat-safe handling)','♡','<b>AED 150–230</b> · VAT included','assets/arc-cat.png?v=15'],
 ['Bird Grooming','(feather trim, beak & nails)','✿','<b>AED 150</b> · VAT included','assets/arc-yorkie.png?v=15'],
 ['Rabbit Grooming','(gentle wash & brushing)','❀','<b>AED 150</b> · VAT included','assets/arc-yorkie.png?v=15'],
 ['Teeth Brushing','(gentle brush, fresher breath)','✦','Included in <b>Full Grooming</b>','assets/arc-golden.png?v=15'],
 ['Ear & Eye Cleaning','(cleaned & checked, every visit)','◎','Included in <b>Basic & Full</b>','assets/arc-poodle.png?v=15'],
 ['Nails & Paw Care','(clipping & filing, paws included)','✧','Included in <b>Basic & Full</b>','assets/arc-yorkie.png?v=15'],
 ['Perfume Finish','(the final spritz)','❋','Included in <b>every groom</b>','assets/arc-cat.png?v=15'],
 ['Anal Glands','(done gently, full service)','✚','Included in <b>Full Grooming</b>','assets/arc-golden.png?v=15'],
 ['15 Add-ons','(pick them when you book)','＋','Ask on <b>WhatsApp</b>','assets/arc-yorkie.png?v=15'],
];
if($('#arcNodes')){
 $('#arcNodes').innerHTML=ARC.map((a,i)=>
  `<button class="arc-node" data-i="${i}"><span class="ic">${a[2]}</span><p>${a[0]}</p></button>`).join('');
 const nodes=[...document.querySelectorAll('.arc-node')];
 let cur=-1;
 const setArc=i=>{if(i===cur)return;cur=i;const a=ARC[i];
  $('#arcTitle').textContent=a[0];$('#arcSub').textContent=a[1];
  $('#arcPrice').innerHTML=a[3];$('#arcPet').src=a[4];
  nodes.forEach((n,j)=>n.classList.toggle('on',j===i));};
 const STEP=17; /* degrees between treatments on the circle */
 const place=f=>{ /* f = float index at top of arc */
  nodes.forEach((n,i)=>{
   const ang=(-90+(i-f)*STEP)*Math.PI/180;
   const x=50+44*Math.cos(ang), y=96+88*Math.sin(ang);
   n.style.left=x+'%'; n.style.top=y+'%';
   n.style.opacity=Math.max(.15,1-Math.abs(i-f)*.22);
   n.style.pointerEvents=Math.abs(i-f)<3.2?'auto':'none';
  });
  setArc(Math.max(0,Math.min(ARC.length-1,Math.round(f))));
 };
 const pin=$('#arcPin');
 const onScroll=()=>{
  const r=pin.getBoundingClientRect(),total=pin.offsetHeight-innerHeight;
  const p=Math.min(1,Math.max(0,-r.top/total));
  place(p*(ARC.length-1));
 };
 nodes.forEach(n=>n.onclick=()=>{
  const total=pin.offsetHeight-innerHeight;
  scrollTo({top:pin.offsetTop+total*(+n.dataset.i)/(ARC.length-1),behavior:'smooth'});});
 addEventListener('scroll',()=>requestAnimationFrame(onScroll),{passive:true});
 addEventListener('resize',onScroll);onScroll();
}

/* ---- testimonials (real: 5.0, 2 Google reviews) ---- */
const TST=[
 {q:'★★★★★ — rated 5.0 by our first reviewers on Google.',w:'Google reviews · Dubai'},
 {q:'“Professional care. Happy pets. Zero stress.” That is the whole idea — grooming without leaving home.',w:'Groom&Go · The van'},
 {q:'New to us? Your first groom is 15% off. Message us on WhatsApp and we will bring the van to your door.',w:'First-groom offer · 9 AM–9 PM daily'},
];
if($('#tstQuote')){
 let i=0;const show=()=>{$('#tstQuote').textContent=TST[i].q;$('#tstWho').textContent=TST[i].w;$('#tstBar').style.width=((i+1)/TST.length*100)+'%'};
 $('#tstNext').onclick=()=>{i=(i+1)%TST.length;show()};
 $('#tstPrev').onclick=()=>{i=(i-1+TST.length)%TST.length;show()};show();
}

/* ---- FAQ ---- */
const FAQ=[
 ['Where do you groom?','At your doorstep, anywhere in Dubai. Our van is fully equipped — tub, table and dryer — so your pet never leaves home.'],
 ['What are your hours?','9 AM to 9 PM, every day. Message us on WhatsApp at +971 55 245 0910 to pick a time.'],
 ['Which pets do you take?','Dogs of every size, cats, birds and rabbits. Grooming is not recommended for kittens six months old or younger.'],
 ['Are prices final?','Every price on this site includes VAT. Payment is in-person or online, whichever suits you.'],
 ['How long does a groom take?','Most grooms run 45 to 95 minutes depending on size and service — a large dog full groom is the longest.'],
 ['Is there a first-visit offer?','Yes — 15% off your first groom. Mention it when you book on WhatsApp.'],
];
if($('#faq'))$('#faq').innerHTML=FAQ.map(([q,a],i)=>`
 <div class="faq-item"><button class="faq-q"><span class="n">0${i+1}</span><span>${q}</span><span class="plus">+</span></button>
 <div class="faq-a"><p>${a}</p></div></div>`).join(''),
 $$('.faq-item').forEach(it=>it.querySelector('.faq-q').onclick=()=>{
  const open=it.classList.contains('open');
  $$('.faq-item').forEach(x=>{x.classList.remove('open');x.querySelector('.faq-a').style.maxHeight=0});
  if(!open){it.classList.add('open');const a=it.querySelector('.faq-a');a.style.maxHeight=a.scrollHeight+'px'}
 });

/* ---- services: breed wheel ---- */
const TREATMENTS=[
 ['Full Grooming','Cut, wash, nails, ears, eyes, teeth, anal glands, perfume','Cats & dogs, all sizes','AED 230–350'],
 ['Basic Grooming','Wash, nails, ears, eyes, brushing, perfume','Cats & dogs, all sizes','AED 180–249'],
 ['Shower & Blowdry','Wash, blow-dry, brushing, perfume','Cats & dogs, all sizes','AED 150–190'],
 ['Haircut / Shave','Cut or shave, brushing, perfume','Cats & dogs, all sizes','AED 150–190'],
 ['Cat Grooming','Shower, haircut, basic or full — cat-safe handling','All cat breeds','AED 150–230'],
 ['Bird Grooming','Feather trim, gentle wash & dry, beak filing, nails','Birds','AED 150'],
 ['Rabbit Grooming','Gentle wash, brushing, ears, eyes, nails, perfume','Rabbits','AED 150'],
 ['Teeth Brushing','Gentle brush, fresher breath','Included in Full Grooming','Included'],
 ['Ear & Eye Cleaning','Cleaned and checked, every visit','Included in Basic & Full','Included'],
 ['Nails & Paw Care','Clipping and filing, paws included','Included in Basic & Full','Included'],
 ['Perfume Finish','The final spritz before the door opens','Every groom','Included'],
 ['Anal Glands Expressing','Done gently, as part of the full service','Included in Full Grooming','Included'],
 ['15 Booking Add-ons','Extra care options when you book','All pets','Ask on WhatsApp'],
];
const wheel=$('#wheel');
if(wheel){
 const STEP=13;
 wheel.innerHTML=TREATMENTS.map((b,i)=>`<button data-i="${i}">${b[0]}</button>`).join('');
 const btns=[...wheel.children];let cur=-1;
 const spec=i=>{if(i===cur)return;cur=i;const[name,includes,who,price]=TREATMENTS[i];
  btns.forEach((b,j)=>b.classList.toggle('on',j===i));
  $('#wheelSpec').innerHTML=`
   <div class="spec"><span class="k">${String(i+1).padStart(2,'0')} / ${TREATMENTS.length}</span><span>${name}</span><span></span></div>
   <div class="spec"><span class="k">Includes</span><span>${includes}</span><span></span></div>
   <div class="spec"><span class="k">For</span><span>${who}</span><span></span></div>
   <div class="spec"><span class="k">Price</span><span>${price}<small>VAT included where priced</small></span>
   <span class="price">${price.startsWith('AED')?price.split('–')[0].replace('AED ','AED '):''}</span></div>
   <p style="margin-top:18px"><a class="svc-view" href="booking.html">Book this treatment →</a></p>`;};
 const place=f=>btns.forEach((b,i)=>{const a=(i-f)*STEP;
  b.style.transform=`rotate(${a}deg) translateY(-50%)`;b.style.opacity=Math.max(.1,1-Math.abs(i-f)*.17)});
 const pinEl=$('#wheelPin');
 const onScroll=()=>{const r=pinEl.getBoundingClientRect(),total=pinEl.offsetHeight-innerHeight;
  const p=Math.min(1,Math.max(0,-r.top/total)),f=p*(TREATMENTS.length-1);place(f);spec(Math.round(f));
  if(innerWidth<900){const h=document.querySelector('.wheel-panel');const o=Math.max(0,1-p*10);
   h.querySelector('h2').style.opacity=o;h.querySelector('p').style.opacity=o}};
 btns.forEach(b=>b.onclick=()=>{const i=+b.dataset.i,total=pinEl.offsetHeight-innerHeight;
  scrollTo({top:pinEl.offsetTop+total*i/(TREATMENTS.length-1),behavior:'smooth'})});
 addEventListener('scroll',()=>requestAnimationFrame(onScroll),{passive:true});
 addEventListener('resize',onScroll);onScroll();
}

/* ---- services: size cards + price panel (all 18 services) ---- */
const SIZES=[
 {n:'Cat',sub:'All breeds',br:'Persian, Ragdoll, British Shorthair & more',img:'assets/arc-cat.png?v=15',items:[
  ['Shower & Blowdry',150,'60 mins · Wash, blow-dry, brushing, perfume'],
  ['Haircut / Shave',150,'60 mins · Cut or shave, brushing, perfume'],
  ['Basic Grooming',180,'45 mins · Wash, nails, ears, eyes, brushing, perfume'],
  ['Full Grooming',230,'60 mins · Cut, wash, nails, ears, eyes, teeth, anal glands, perfume']]},
 {n:'Small',sub:'Up to ~10 kg',br:'Chihuahua, Maltese, Shih Tzu, Yorkie',img:'assets/arc-poodle.png?v=15',items:[
  ['Shower & Blowdry',150,'60 mins · Wash, blow-dry, brushing, perfume'],
  ['Haircut / Shave',150,'60 mins · Cut or shave, brushing, perfume'],
  ['Basic Grooming',185,'60 mins · Wash, nails, ears, eyes, brushing, perfume'],
  ['Full Grooming',250,'75 mins · Cut, wash, nails, ears, eyes, teeth, anal glands, perfume']]},
 {n:'Medium',sub:'~10–25 kg',br:'Cocker Spaniel, Schnauzer, Beagle, Poodle',img:'assets/arc-yorkie.png?v=15',items:[
  ['Shower & Blowdry',170,'60 mins · Wash, blow-dry, brushing, perfume'],
  ['Haircut / Shave',170,'60 mins · Cut or shave, brushing, perfume'],
  ['Basic Grooming',215,'75 mins · Wash, nails, ears, eyes, brushing, perfume'],
  ['Full Grooming',270,'75 mins · Cut, wash, nails, ears, eyes, teeth, anal glands, perfume']]},
 {n:'Large',sub:'25 kg and up',br:'Golden Retriever, Husky, Labrador, Akita',img:'assets/arc-golden.png?v=15',items:[
  ['Shower & Blowdry',190,'75 mins · Wash, blow-dry, brushing, perfume'],
  ['Haircut / Shave',190,'75 mins · Cut or shave, brushing, perfume'],
  ['Basic Grooming',249,'90 mins · Wash, nails, ears, eyes, brushing, perfume'],
  ['Full Grooming',350,'95 mins · Cut, wash, nails, ears, eyes, teeth, anal glands, perfume']]},
];
if($('#sizeGrid')){
 $('#sizeGrid').innerHTML=SIZES.map((s,i)=>`
  <button class="size-card" data-i="${i}"><img src="${s.img}" alt="${s.n} grooming">
  <span class="cap"><h3>${s.n}</h3><p>${s.sub}</p><p class="br">${s.br}</p><span>Prices →</span></span></button>`).join('');
 const panel=$('#panel'),scrim=$('#scrim');
 const close=()=>{panel.classList.remove('open');scrim.classList.remove('on');panel.setAttribute('aria-hidden','true')};
 $$('.size-card').forEach(c=>c.onclick=()=>{const s=SIZES[+c.dataset.i];
  $('#panelBody').innerHTML=`<p class="eyebrow">Mobile grooming · Dubai</p><h3>${s.n}</h3>
   <p class="from">${s.sub} · all prices include VAT</p><img class="pimg" src="${s.img}" alt="${s.n} grooming">`+
   s.items.map(([n,p,d])=>`<div class="item"><h4>${n}</h4><span class="p">AED ${p}</span><p>${d}</p></div>`).join('')+
   `<a class="btn" href="booking.html">Book this groom</a>`;
  panel.classList.add('open');scrim.classList.add('on');panel.setAttribute('aria-hidden','false')});
 $('#panelClose').onclick=close;scrim.onclick=close;
 addEventListener('keydown',e=>e.key==='Escape'&&close());
}

/* ---- good to know ---- */
const KNOW=[
 ['Prices include VAT','The price you see is the price you pay — every service, every size.'],
 ['Kittens','Grooming is not recommended for kittens six months old or younger. We will happily book them in when they are ready.'],
 ['Payment','In-person or online, whichever suits you. First groom? 15% off — mention it on WhatsApp.'],
 ['Booking','Message +971 55 245 0910 with your pet, your area in Dubai and a time between 9 AM and 9 PM. We bring the van to you.'],
];
if($('#know')){$('#know').innerHTML=KNOW.map(([n,d])=>`
 <div class="know-item"><button class="know-q"><span>${n}</span><span>→</span></button>
 <div class="know-a"><p>${d}</p></div></div>`).join('');
 $$('.know-item').forEach(it=>it.querySelector('.know-q').onclick=()=>{
  const open=it.classList.contains('open');
  $$('.know-item').forEach(x=>{x.classList.remove('open');x.querySelector('.know-a').style.maxHeight=0});
  if(!open){it.classList.add('open');const a=it.querySelector('.know-a');a.style.maxHeight=a.scrollHeight+'px'}})}

/* hover tilt on 3D pet */
const arcWrap=$('#arcWrap'),arcPet=$('#arcPet');
if(arcWrap&&arcPet&&matchMedia('(hover:hover)').matches){
 arcWrap.addEventListener('mousemove',e=>{
  const r=arcWrap.getBoundingClientRect();
  const x=(e.clientX-r.left)/r.width-.5, y=(e.clientY-r.top)/r.height-.5;
  arcPet.style.transform=`perspective(900px) rotateY(${x*16}deg) rotateX(${-y*10}deg) translateY(-10px) scale(1.03)`;
 });
 arcWrap.addEventListener('mouseleave',()=>arcPet.style.transform='');
}

/* circular gallery carousel + flip */
const car=$('#extraCar');
if(car){
 const cards=[...car.children];let idx=1,rot=0;
 const layout=()=>{
  const R=Math.min(620,innerWidth*.42);
  cards.forEach((c,i)=>{
   let d=i-idx; const n=cards.length;
   if(d>n/2)d-=n; if(d<-n/2)d+=n;
   const ang=d*0.42;
   const x=Math.sin(ang)*R, y=(1-Math.cos(ang))*R*.32, z=Math.cos(ang);
   c.style.transform=`translate(${x}px,${y}px) rotateY(${-ang*57}deg) rotateZ(${d*3}deg) scale(${.72+z*.28})`;
   c.style.zIndex=Math.round(z*10);
   c.style.opacity=Math.abs(d)>2.5?.15:1;
  });
 };
 cards.forEach((c,i)=>c.onclick=()=>{
  if(i!==idx){idx=i;layout();}
  else c.classList.toggle('flipped');});
 $('#carPrev').onclick=()=>{idx=(idx-1+cards.length)%cards.length;layout();};
 $('#carNext').onclick=()=>{idx=(idx+1)%cards.length;layout();};
 let sx=null;
 car.addEventListener('pointerdown',e=>sx=e.clientX);
 addEventListener('pointerup',e=>{
  if(sx===null)return;const dx=e.clientX-sx;sx=null;
  if(dx<-50)$('#carNext').click(); else if(dx>50)$('#carPrev').click();});
 addEventListener('resize',layout);layout();
}

/* before/after slider */
const ba=$('#ba');
if(ba){
 const before=ba.querySelector('.ba-before'),handle=ba.querySelector('.ba-handle');
 const set=x=>{const r=ba.getBoundingClientRect();
  const p=Math.min(96,Math.max(4,(x-r.left)/r.width*100));
  before.style.width=p+'%';handle.style.left=p+'%';};
 let drag=false;
 ba.addEventListener('pointerdown',e=>{drag=true;set(e.clientX);});
 addEventListener('pointermove',e=>drag&&set(e.clientX));
 addEventListener('pointerup',()=>drag=false);
}
