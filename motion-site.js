/* Lenis smooth scroll + GSAP motion */
(()=>{if(matchMedia('(prefers-reduced-motion: reduce)').matches)return;
let lenis=null;
if(window.Lenis){lenis=new Lenis({duration:1.15,smoothWheel:true});
 function raf(t){lenis.raf(t);requestAnimationFrame(raf)}requestAnimationFrame(raf);}
if(!window.gsap)return;gsap.registerPlugin(ScrollTrigger);
if(lenis)lenis.on('scroll',ScrollTrigger.update);
/* reveal: headings, cards, rows rise in */
gsap.utils.toArray('h1,h2.big,.addons-head h2,.nf-card,.size-card,.groom-grid article,.know-item,.faq-q,.blk,.bill').forEach(el=>{
 gsap.fromTo(el,{y:46,opacity:0},{y:0,opacity:1,duration:.95,ease:'power3.out',
  scrollTrigger:{trigger:el,start:'top 88%',once:true}});});
/* images gentle scale-in */
gsap.utils.toArray('.groom-grid img,.size-card img,.svc-hero>img').forEach(img=>{
 gsap.fromTo(img,{scale:1.12},{scale:1,duration:1.4,ease:'power2.out',
  scrollTrigger:{trigger:img,start:'top 92%',once:true}});});
/* hero parallax */
const hero=document.querySelector('.hero img,.svc-hero>img,.book-hero h1');
if(hero)gsap.to(hero,{yPercent:10,ease:'none',scrollTrigger:{trigger:hero,start:'top top',end:'bottom top',scrub:true}});
/* footer mascot pop */
const mascot=document.querySelector('.nf-mascot');
if(mascot)gsap.fromTo(mascot,{y:90,rotate:6,opacity:0},{y:0,rotate:0,opacity:1,duration:1.1,ease:'back.out(1.6)',
 scrollTrigger:{trigger:mascot,start:'top 95%',once:true}});
/* nav hide on scroll down, show up */
const nav=document.querySelector('nav');let lastY=0;
addEventListener('scroll',()=>{const y=scrollY;if(nav)nav.style.transform=(y>140&&y>lastY)?'translateY(-110%)':'';lastY=y},{passive:true});
if(nav)nav.style.transition='transform .45s cubic-bezier(.76,0,.24,1)';
})();
