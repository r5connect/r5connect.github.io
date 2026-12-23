'use strict';
const viewer=document.querySelector('#viewer'),shots=Array.from(document.querySelectorAll('.shot'));
let current=0;
function show(index){
  current=(index+shots.length)%shots.length;
  const chosen=shots[current].querySelector('img'),image=viewer.querySelector('img');
  image.src=chosen.src;
  image.alt=chosen.alt;
  viewer.querySelector('b').textContent=shots[current].querySelector('strong').firstChild.data+' · '+(current+1)+'/'+shots.length;
  viewer.querySelector('.caption').textContent=shots[current].querySelector('.eyeline').textContent+' · '+shots[current].querySelector('small').textContent;
}
if(viewer.showModal){
  shots.forEach((shot,i)=>shot.addEventListener('click',e=>{
    if(e.ctrlKey||e.metaKey||e.shiftKey)return;
    e.preventDefault();show(i);viewer.showModal();
  }));
  const [prev,next,close]=viewer.querySelectorAll('button');
  prev.onclick=()=>show(current-1);
  next.onclick=()=>show(current+1);
  close.onclick=()=>viewer.close();
  viewer.addEventListener('keydown',e=>{
    if(e.key==='ArrowLeft')prev.click();
    if(e.key==='ArrowRight')next.click();
  });
  viewer.onclick=e=>{if(e.target===viewer)viewer.close()};
}
const form=document.getElementById('interest'),feedback=document.getElementById('feedback'),draft=document.getElementById('draft');
form.hidden=false;
const field=id=>document.getElementById(id).value.trim();
function compose(){
  return ['Hello Steve,','I would like to be considered for the R5 Connect private Android beta.',
    field('first')?'First name: '+field('first'):'',
    field('phone')?'Android phone: '+field('phone'):'',
    'I would like to test: '+field('why')].filter(Boolean).join('\r\n');
}
function valid(){
  form.querySelector('textarea').setCustomValidity(field('why')?'':'Please describe what you would like to test.');
  return form.reportValidity();
}
form.oninput=()=>{form.querySelector('textarea').setCustomValidity('');feedback.textContent='';draft.hidden=true;draft.textContent=''};
form.onsubmit=e=>{
  e.preventDefault();if(!valid())return;
  feedback.textContent='Send the draft in your email app. If it didn’t open, use Copy message and email Steve directly.';
  location.href='mailto:r5connect.app@gmail.com?subject=R5%20Connect%20beta%20interest&body='+encodeURIComponent(compose());
};
document.getElementById('copy').onclick=async()=>{
  if(!valid())return;
  const text=compose();
  try{await navigator.clipboard.writeText(text);feedback.textContent='Copied. Paste into your email app and send to the address below.'}
  catch{draft.textContent=text;draft.hidden=false;feedback.textContent='Select and copy this message into your email app.'}
};
