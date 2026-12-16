
(function(){
function init(){var f=document.querySelector('[data-footer]');if(!f||f.hasAttribute('data-ready'))return;f.setAttribute('data-ready','');
var mq=window.matchMedia('(max-width: 991px)');
[].slice.call(f.querySelectorAll('[data-accordion-toggle]')).forEach(function(t){
function tog(e){if(!mq.matches)return;e.preventDefault();var g=t.closest('[data-accordion]');var o=!g.classList.contains('is-open');g.classList.toggle('is-open',o);t.setAttribute('aria-expanded',o?'true':'false');}
t.addEventListener('click',tog);t.addEventListener('keydown',function(e){if(e.key==='Enter'||e.key===' '){tog(e);}});});
[].slice.call(f.querySelectorAll('[data-back-to-top]')).forEach(function(a){a.addEventListener('click',function(e){e.preventDefault();window.scrollTo({top:0,behavior:'smooth'});});});}
if(document.readyState==='loading'){document.addEventListener('DOMContentLoaded',init);}else{init();}
})();
