var HINTS=[[".hero h1", "Scroll \u2014 every section moves as you go"], ["#svcPin", "Scroll / tap a treatment to see its details", null, true], ["h2", "Tap a portrait to flip it", "Clean paws"], ["h2", "Keep scrolling \u2014 the extras rotate around", "A little extra"], ["h2", "Tap the arrows to read more reviews", "Said by"], ["h2", "Tap a question to open the answer", "Before your"], [".svc-hero h1", "Pick a treatment, then your pet size \u2014 exact price shows"], ["#wheelPin", "Scroll \u2014 the wheel turns through treatments", null, true], ["#sizes h2", "Tap your pet size to see the price"], [".book-hero h1", "Fill everything on one screen \u2014 final bill shows before WhatsApp send"]];

(function(){
 var s=document.createElement('style');
 s.textContent='.try-hint{box-sizing:border-box;width:100%;display:flex;justify-content:center;margin:14px auto 6px;padding:0 16px;position:relative;z-index:5}.try-hint span{box-sizing:border-box;background:#111827;color:#fff;border:1px solid rgba(255,255,255,.35);box-shadow:0 8px 24px rgba(0,0,0,.18);border-radius:999px;padding:8px 14px;font:600 12.5px/1.35 system-ui,sans-serif;text-align:center;max-width:min(100%,560px)}.try-hint b{color:#ffb25e;letter-spacing:.06em}';
 document.head.appendChild(s);
 function hint(el,text,before){
   if(!el||el.dataset.tryHint)return; el.dataset.tryHint=1;
   var d=document.createElement('div'); d.className='try-hint';
   d.innerHTML='<span><b>TRY&nbsp;›</b> '+text+'</span>';
   if(before) el.parentNode.insertBefore(d,el); else el.insertAdjacentElement('afterend',d);
 }
 function q(sel){return document.querySelector(sel)}
 function byText(sel,txt){return [...document.querySelectorAll(sel)].find(e=>e.textContent.includes(txt))}
 var H=HINTS;
 H.forEach(function(h){
   var el=h[2]?byText(h[0],h[2]):q(h[0]);
   hint(el,h[1],h[3]);
 });
})();
