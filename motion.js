/* Reference motion system: Lenis smooth scroll + GSAP ScrollTrigger reveals,
   parallax and staggered entrances. Falls back silently if CDN unavailable. */
(function(){
 if(matchMedia('(prefers-reduced-motion: reduce)').matches)return;
 if(window.Lenis){
  const lenis=new Lenis({duration:1.15,smoothWheel:true});
  window.__lenis=lenis;
  if(window.gsap&&window.ScrollTrigger){
   lenis.on('scroll',ScrollTrigger.update);
   gsap.ticker.add(t=>lenis.raf(t*1000));
   gsap.ticker.lagSmoothing(0);
  }else{
   const raf=t=>{lenis.raf(t);requestAnimationFrame(raf)};
   requestAnimationFrame(raf);
  }
 }
 if(!window.gsap||!window.ScrollTrigger)return;
 gsap.registerPlugin(ScrollTrigger);
 const E='power3.out';
 /* hero: title lines rise, image un-clips, copy fades */
 gsap.from('.hero h1',{y:90,opacity:0,duration:1.2,ease:E,delay:.15});
 gsap.from('.hero-img',{clipPath:'inset(0 0 100% 0)',duration:1.3,ease:'power4.out',delay:.35});
 gsap.from('.hero-img img',{scale:1.25,duration:1.6,ease:E,delay:.35});
 gsap.from('.hero-copy,.hero-meta',{y:34,opacity:0,duration:1,ease:E,delay:.7,stagger:.12});
 gsap.to('.hero-img img',{yPercent:10,ease:'none',
  scrollTrigger:{trigger:'.hero',start:'top top',end:'bottom top',scrub:true}});
 gsap.to('.hero h1',{yPercent:-14,ease:'none',
  scrollTrigger:{trigger:'.hero',start:'top top',end:'bottom top',scrub:true}});
 /* big titles: line-mask style rise */
 document.querySelectorAll('h2.big,.sizes h2,footer h2,.book-hero h1').forEach(h=>{
  gsap.from(h,{y:70,opacity:0,duration:1.1,ease:E,
   scrollTrigger:{trigger:h,start:'top 88%'}})});
 /* portrait cards: clip reveal + parallax drift */
 document.querySelectorAll('.groom-grid article').forEach((a,i)=>{
  gsap.from(a,{clipPath:'inset(12% 6% 12% 6%)',opacity:0,y:60,duration:1.2,ease:E,
   scrollTrigger:{trigger:a,start:'top 90%'}});
  gsap.to(a.querySelector('img'),{yPercent:i%2?6:-6,ease:'none',
   scrollTrigger:{trigger:a,start:'top bottom',end:'bottom top',scrub:true}})});
 /* rows stagger */
 document.querySelectorAll('.rows,.know-list').forEach(list=>{
  gsap.from(list.children,{y:36,opacity:0,duration:.8,ease:E,stagger:.07,
   scrollTrigger:{trigger:list,start:'top 85%'}})});
 /* stepped columns grow */
 document.querySelectorAll('.steps i').forEach((c,i)=>{
  gsap.from(c,{scaleY:0,transformOrigin:'top',duration:.9,ease:E,delay:i*.06,
   scrollTrigger:{trigger:c.parentElement,start:'top 92%'}})});
 /* size staircase cards rise in sequence */
 gsap.from('.size-card',{y:120,opacity:0,duration:1.1,ease:E,stagger:.12,
  scrollTrigger:{trigger:'.size-grid',start:'top 88%'}});
 /* footer wordmark rises out of the crop */
 gsap.from('.giant',{yPercent:46,duration:1.3,ease:E,
  scrollTrigger:{trigger:'footer',start:'top 70%'}});
 /* booking blocks */
 gsap.from('.blk',{y:44,opacity:0,duration:.9,ease:E,stagger:.1,
  scrollTrigger:{trigger:'.book-grid',start:'top 90%'}});
})();
