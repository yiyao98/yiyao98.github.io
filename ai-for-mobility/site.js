'use strict';
const loadDemo=document.getElementById('load-demo');
const closeDemo=document.getElementById('close-demo');
const viewer=document.getElementById('demo-viewer');
const frame=document.getElementById('demo-frame');
if(loadDemo&&closeDemo&&viewer&&frame){
  loadDemo.addEventListener('click',()=>{
    frame.src='demo/index.html';viewer.hidden=false;
    loadDemo.setAttribute('aria-expanded','true');loadDemo.disabled=true;
    loadDemo.textContent='Demo loaded';viewer.scrollIntoView({block:'start'});
  });
  closeDemo.addEventListener('click',()=>{
    frame.removeAttribute('src');viewer.hidden=true;
    loadDemo.disabled=false;loadDemo.textContent='Load demo on this page';
    loadDemo.setAttribute('aria-expanded','false');loadDemo.focus();
  });
}
