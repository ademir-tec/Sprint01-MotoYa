import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';
import 'lenis/dist/lenis.css';
import './styles.css';

gsap.registerPlugin(ScrollTrigger);
document.documentElement.classList.add('js');
document.getElementById('year').textContent=String(new Date().getFullYear());
const preference=window.matchMedia('(prefers-reduced-motion: reduce)');
const motionButton=document.querySelector('.motion-control');
const storyVideo=document.getElementById('scroll-video');
const ambientVideos=[...document.querySelectorAll('.hero-video,.ambient-video')];
const tabs=[...document.querySelectorAll('[data-goto]')];
const panels=[...document.querySelectorAll('.scene-panel')];
const count=document.querySelector('.scene-count');
let reduced=preference.matches;
let lenis;
let context;
let storyTrigger;
let ticker;
let desiredTime=0;
let seekingFrame=false;
let activeScene=-1;

// El texto permanece accesible y legible incluso sin animación.
const reading=document.querySelector('.read-words');
const phrase=reading.textContent;
reading.setAttribute('aria-label',phrase);
reading.replaceChildren(...phrase.split(' ').flatMap((word,i)=>{
  const span=document.createElement('span');span.textContent=word;span.setAttribute('aria-hidden','true');
  return i?[document.createTextNode(' '),span]:[span];
}));

function seekVideo(){
  seekingFrame=false;
  if(reduced||!storyVideo.duration||storyVideo.seeking)return;
  const next=Math.min(desiredTime,storyVideo.duration-.05);
  if(Math.abs(storyVideo.currentTime-next)>.065)storyVideo.currentTime=next;
}
storyVideo.addEventListener('seeked',()=>{
  if(!seekingFrame){seekingFrame=true;requestAnimationFrame(seekVideo);}
});
storyVideo.addEventListener('loadedmetadata',()=>{seekVideo();ScrollTrigger.refresh();});
function changeScene(index){
  if(index===activeScene)return;
  activeScene=index;
  tabs.forEach((tab,i)=>{tab.classList.toggle('active',i===index);tab.setAttribute('aria-pressed',String(i===index));});
  count.textContent=`0${index+1} / 03`;
}
function goTo(target){
  if(target?.id==='inicio')target=0;
  else if(target?.id==='experiencia'&&storyTrigger)target=storyTrigger.start;
  if(lenis)lenis.scrollTo(target,{offset:typeof target==='number'?0:-76,duration:1.3});
  else if(typeof target==='number')window.scrollTo({top:target,behavior:reduced?'instant':'smooth'});
  else target.scrollIntoView({behavior:reduced?'instant':'smooth'});
}
tabs.forEach((tab,i)=>tab.addEventListener('click',()=>{
  if(storyTrigger)goTo(storyTrigger.start+(storyTrigger.end-storyTrigger.start)*(i+.25)/3);
  else goTo(panels[i]);
}));
document.querySelectorAll('a[href^="#"]').forEach(link=>link.addEventListener('click',event=>{
  const target=document.querySelector(link.getAttribute('href'));
  if(target){event.preventDefault();goTo(target);}
}));
document.querySelector('.replay').addEventListener('click',()=>goTo(0));
document.querySelectorAll('details').forEach(item=>item.addEventListener('toggle',()=>{
  if(item.open)document.querySelectorAll('details').forEach(other=>{if(other!==item)other.open=false;});
  ScrollTrigger.refresh();
}));

const mediaObserver=new IntersectionObserver(entries=>entries.forEach(entry=>{
  const video=entry.target;
  video.dataset.visible=String(entry.isIntersecting);
  if(entry.isIntersecting&&!reduced)video.play().catch(()=>{});else video.pause();
}),{threshold:.15});
ambientVideos.forEach(video=>mediaObserver.observe(video));

function configureMotion(){
  if(context)context.revert();
  if(ticker)gsap.ticker.remove(ticker);
  if(lenis){lenis.destroy();lenis=undefined;}
  storyTrigger=undefined;
  document.documentElement.classList.toggle('reduced',reduced);
  motionButton.setAttribute('aria-pressed',String(reduced));
  motionButton.setAttribute('aria-label',reduced?'Activar animaciones':'Reducir movimiento');
  ambientVideos.forEach(video=>{if(!reduced&&video.dataset.visible==='true')video.play().catch(()=>{});else video.pause();});
  storyVideo.pause();
  if(reduced){changeScene(0);return;}

  lenis=new Lenis({lerp:.085,smoothWheel:true,syncTouch:false,anchors:false});
  lenis.on('scroll',ScrollTrigger.update);
  ticker=time=>lenis?.raf(time*1000);
  gsap.ticker.add(ticker);
  gsap.ticker.lagSmoothing(0);
  context=gsap.context(()=>{
    const mobile=window.innerWidth<=700;
    gsap.set('.hero-phone',{xPercent:-50,x:0,y:0,scale:1});
    gsap.from('.title-line>span',{yPercent:110,autoAlpha:0,stagger:.12,duration:1.2,ease:'power4.out',delay:.1});
    gsap.from('.hero-intro>.eyebrow,.hero-subtitle,.hero-store',{autoAlpha:0,y:18,stagger:.12,duration:1,ease:'power3.out',delay:.25});

    const hero=gsap.timeline({scrollTrigger:{id:'hero-sequence',trigger:'.hero',start:'top top',end:()=>`+=${innerHeight*(mobile?2.1:1.8)}`,pin:true,scrub:1.1,anticipatePin:1,invalidateOnRefresh:true}});
    hero.to('.hero-intro',{autoAlpha:0,y:()=>-innerHeight*.13,duration:.28,ease:'power1.in'},0)
      .to('.hero-phone',{y:()=>-innerHeight*(mobile?.36:.49),x:()=>mobile?0:innerWidth*.19,scale:mobile?.74:.87,duration:.8,ease:'power2.inOut'},0)
      .to('.hero-aura',{scale:1.7,opacity:.5,duration:.8},0)
      .to('.hero-scroll',{autoAlpha:0,duration:.15},0)
      .fromTo('.hero-second',{y:35,autoAlpha:0},{y:0,autoAlpha:1,duration:.25,ease:'power3.out'},.55)
      .to({},{duration:.28});

    gsap.fromTo('.read-words>span',{opacity:.16},{opacity:1,stagger:.14,ease:'none',scrollTrigger:{trigger:'.read-words',start:'top 80%',end:'bottom 48%',scrub:.5}});

    gsap.set(panels.slice(1),{autoAlpha:0,y:35});
    const progress={value:0};
    const scene=gsap.timeline({scrollTrigger:{id:'experience-sequence',trigger:'.experience',start:'top top',end:()=>`+=${innerHeight*(mobile?3.3:3)}`,pin:true,scrub:.8,anticipatePin:1,invalidateOnRefresh:true}});
    storyTrigger=scene.scrollTrigger;
    scene.to(progress,{value:1,duration:3,ease:'none',onUpdate:()=>{
      const full=progress.value*3;
      const index=Math.min(2,Math.floor(full));
      const fraction=full>=3?1:full-index;
      const cuts=[0,5.083333,13.75,22.208333];
      desiredTime=cuts[index]+(cuts[index+1]-cuts[index])*fraction;
      if(!seekingFrame){seekingFrame=true;requestAnimationFrame(seekVideo);}
      changeScene(index);
    }},0);
    scene.to('.scene-progress>span',{scaleX:1,ease:'none',duration:3},0)
      .to(panels[0],{autoAlpha:0,y:-25,duration:.16},.88)
      .to(panels[1],{autoAlpha:1,y:0,duration:.22},1.02)
      .to(panels[1],{autoAlpha:0,y:-25,duration:.16},1.88)
      .to(panels[2],{autoAlpha:1,y:0,duration:.22},2.02);
    changeScene(0);

    gsap.utils.toArray('.reveal').forEach(element=>gsap.from(element,{autoAlpha:0,y:34,duration:.95,ease:'power3.out',scrollTrigger:{trigger:element,start:'top 89%',once:true}}));
    const number={value:3};
    gsap.to(number,{value:3.5,duration:1.2,repeat:1,yoyo:true,repeatDelay:.9,ease:'power2.inOut',onUpdate:()=>{document.querySelector('.price-number').textContent=number.value.toFixed(2);},scrollTrigger:{trigger:'.price-card',start:'top 75%',once:true}});
    gsap.from('.payment-orbits>span',{y:45,autoAlpha:0,stagger:.17,duration:1.3,ease:'power3.out',scrollTrigger:{trigger:'.pay-card',start:'top 78%',once:true}});
    gsap.from('.confidence-circle',{scale:.65,opacity:0,duration:1.4,ease:'power2.out',scrollTrigger:{trigger:'.confidence',start:'top 70%',end:'bottom bottom',scrub:1}});
    const route=document.querySelector('.local-route');
    const length=route.getTotalLength();
    gsap.set(route,{strokeDasharray:length,strokeDashoffset:length});
    gsap.to(route,{strokeDashoffset:0,ease:'none',scrollTrigger:{trigger:'.local-story',start:'top 80%',end:'bottom 55%',scrub:1}});
    gsap.to('.page-progress>span',{scaleX:1,ease:'none',scrollTrigger:{trigger:document.documentElement,start:0,end:'max',scrub:.2}});
  });
  requestAnimationFrame(()=>ScrollTrigger.refresh());
}
motionButton.addEventListener('click',()=>{reduced=!reduced;configureMotion();});
preference.addEventListener('change',event=>{reduced=event.matches;configureMotion();});
let resizeTimer;
let previousWidth=innerWidth;
window.addEventListener('resize',()=>{
  clearTimeout(resizeTimer);
  resizeTimer=setTimeout(()=>{if(Math.abs(innerWidth-previousWidth)>50){previousWidth=innerWidth;configureMotion();}else ScrollTrigger.refresh();},180);
},{passive:true});
configureMotion();
document.fonts.ready.then(()=>ScrollTrigger.refresh());
