
/* Swiper sliders [data-slider] + scroll reveal [data-reveal] (same as the Home page embed) */
(function(){
  var reduce=window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  document.documentElement.classList.add('js-reveal');
  function $$(s,c){return [].slice.call((c||document).querySelectorAll(s));}
  document.addEventListener('click',function(e){var a=e.target.closest&&e.target.closest('a[data-direction]');if(a&&(a.getAttribute('href')||'#').charAt(0)==='#')e.preventDefault();});
  var items=$$('[data-reveal]');
  if('IntersectionObserver' in window){var io=new IntersectionObserver(function(en){en.forEach(function(x){if(x.isIntersecting){x.target.classList.add('is-visible');io.unobserve(x.target);}});},{threshold:0.15,rootMargin:'0px 0px -10% 0px'});items.forEach(function(el){io.observe(el);});}else{items.forEach(function(el){el.classList.add('is-visible');});}
  function readGap(t){t.classList.remove('is-swiper');var g=parseFloat(getComputedStyle(t).columnGap)||0;t.classList.add('is-swiper');return g;}
  function initSwiper(root){
    var track=root.querySelector('[data-slider-track]');if(!track||typeof window.Swiper==='undefined')return;
    var prev=root.querySelector('[data-direction="prev"]'),next=root.querySelector('[data-direction="next"]');
    new window.Swiper(track.parentElement,{wrapperClass:'home-slider_track',slideClass:'home-slider_slide',slidesPerView:'auto',slidesPerGroup:1,spaceBetween:readGap(track),speed:reduce?0:600,watchOverflow:true,grabCursor:true,
      navigation:{prevEl:prev,nextEl:next,disabledClass:'swiper-button-disabled',lockClass:'swiper-button-lock'},
      a11y:{prevSlideMessage:prev&&prev.getAttribute('aria-label')||'Previous slide',nextSlideMessage:next&&next.getAttribute('aria-label')||'Next slide'},
      on:{beforeResize:function(s){s.params.spaceBetween=readGap(track);}}});
  }
  function boot(){$$('[data-slider]').forEach(initSwiper);}
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',boot);else boot();
})();
