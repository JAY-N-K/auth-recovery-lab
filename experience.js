'use strict';
(() => {
const section=document.querySelector('.scroll-story'), stage=document.querySelector('.story-sticky');
const pages=[...document.querySelectorAll('.demo-page')], copies=[...document.querySelectorAll('.story-copy')], dots=[...document.querySelectorAll('[data-chapter]')];
const reduced=matchMedia('(prefers-reduced-motion: reduce)');
const clamp=(v,a=0,b=1)=>Math.max(a,Math.min(b,v));
let ticking=false;
function draw(){
ticking=false;
if(reduced.matches){copies.forEach(c=>{c.removeAttribute('inert');c.classList.add('is-active')});return;}
const distance=section.offsetHeight-innerHeight;
const progress=clamp(-section.getBoundingClientRect().top/distance);
const gather=clamp(progress/.24), detail=clamp((progress-.16)/.09);
stage.style.setProperty('--gather',gather.toFixed(4));
stage.style.setProperty('--intro',1-clamp(progress/.12));
stage.style.setProperty('--detail',detail.toFixed(4));
const heading=document.querySelector('.story-heading');heading.inert=progress>.13;
const story=clamp((progress-.25)/.72)*3;
const active=Math.min(3,Math.floor(story+.22));
pages.forEach((page,i)=>{page.style.transform='translateY('+(i===0?0:105*(1-clamp((story-i+1)/.65)))+'%)';});
copies.forEach((copy,i)=>{copy.classList.toggle('is-active',i===active);copy.inert=i!==active||detail<.5;});
dots.forEach((dot,i)=>{dot.setAttribute('aria-current',String(i===active));dot.tabIndex=detail>.5?0:-1;});
}
function schedule(){if(!ticking){ticking=true;requestAnimationFrame(draw);}}
addEventListener('scroll',schedule,{passive:true});addEventListener('resize',schedule);reduced.addEventListener('change',draw);
dots.forEach((dot,i)=>dot.addEventListener('click',()=>{const top=section.getBoundingClientRect().top+scrollY;scrollTo({top:top+(section.offsetHeight-innerHeight)*(.25+i*.24),behavior:reduced.matches?'instant':'smooth'});}));
draw();
})();
