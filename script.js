const header=document.querySelector('[data-header]');
const nav=document.querySelector('[data-nav]');
const toggle=document.querySelector('[data-nav-toggle]');
function sync(){header.classList.toggle('is-scrolled',window.scrollY>20)}
sync();window.addEventListener('scroll',sync,{passive:true});
toggle.addEventListener('click',()=>{const open=nav.classList.toggle('is-open');header.classList.toggle('is-open',open);toggle.setAttribute('aria-expanded',String(open));});
nav.addEventListener('click',e=>{if(e.target.closest('a')){nav.classList.remove('is-open');header.classList.remove('is-open');toggle.setAttribute('aria-expanded','false')}});
