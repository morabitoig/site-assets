
/* Detail template kit (dtl-): dates, share links, authors, breadcrumb, related slider */
(function(){
  var M=['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];
  document.querySelectorAll('[data-dtl-date]').forEach(function(el){var d=new Date(el.textContent.trim());if(!isNaN(d))el.textContent=d.getDate()+' '+M[d.getMonth()]+' '+d.getFullYear();});
  var url=location.href.split('#')[0],title=document.title;
  document.querySelectorAll('[data-share]').forEach(function(a){var k=a.getAttribute('data-share');
    if(k==='linkedin'){a.href='https://www.linkedin.com/sharing/share-offsite/?url='+encodeURIComponent(url);a.target='_blank';a.rel='noopener';}
    else if(k==='x'){a.href='https://x.com/intent/post?url='+encodeURIComponent(url)+'&text='+encodeURIComponent(title);a.target='_blank';a.rel='noopener';}
    else if(k==='email'){a.href='mailto:?subject='+encodeURIComponent(title)+'&body='+encodeURIComponent(url);a.removeAttribute('target');}
    else if(k==='copy'){a.href=url;a.removeAttribute('target');a.addEventListener('click',function(e){e.preventDefault();if(navigator.clipboard)navigator.clipboard.writeText(url);a.classList.add('is-copied');setTimeout(function(){a.classList.remove('is-copied');},2000);});}
  });
  document.querySelectorAll('[data-dtl-authors]').forEach(function(b){if(!b.querySelector('.w-dyn-item'))b.style.display='none';});
  var bl=document.querySelector('[data-dtl-bl-list] [data-dtl-bl-name]'),bll=document.querySelector('[data-dtl-bl-list] [data-dtl-bl-link]');
  var blName=bl?bl.textContent.trim():'';
  var crumb=document.querySelector('[data-dtl-crumb] .breadcrumb_component');
  if(crumb){
    var links=crumb.querySelectorAll('.breadcrumb_link');
    var T={'Insight':['Insights','/newsroom/insights'],'Press release':['Press releases','/newsroom/press-releases'],'Award':['Awards','/newsroom/awards'],'Regulated information':['Regulated information','/newsroom']};
    if(document.querySelector('[data-dtl-news]')){var t=links[2]&&T[links[2].textContent.trim()];if(t){links[2].textContent=t[0];links[2].href=t[1];}}
    var l4=links[3];
    if(l4&&l4.textContent.trim()==='Business line'){
      if(blName){l4.textContent=blName;if(bll&&bll.textContent.trim())l4.href=bll.textContent.trim();}
      else{var dv=l4.nextElementSibling;l4.style.display='none';if(dv&&dv.classList.contains('breadcrumb_divider'))dv.style.display='none';}
    }
    var vis=[].filter.call(crumb.querySelectorAll('.breadcrumb_link'),function(a){return a.style.display!=='none'&&a.textContent.trim();});
    if(vis.length)vis[vis.length-1].setAttribute('data-crumb-last','');
  }
  document.querySelectorAll('.dtl-body h3').forEach(function(h){if(/ready to begin your journey/i.test(h.textContent)){var w=document.createElement('div');w.className='dtl-body-cta';h.parentNode.insertBefore(w,h);w.appendChild(h);var n=w.nextElementSibling;if(n&&n.tagName==='P')w.appendChild(n);}});
  var rel=document.querySelector('.section_home-insights');
  if(rel){
    rel.querySelectorAll('.card_link').forEach(function(a){if(a.pathname.replace(/\/$/,'')===location.pathname.replace(/\/$/,'')){var s=a.closest('.w-dyn-item');if(s)s.remove();}});
    var items=rel.querySelectorAll('.w-dyn-item');for(var i=8;i<items.length;i++)items[i].remove();
    var h2=rel.querySelector('h2');if(h2&&blName)h2.textContent='Read more '+blName+' articles';
  }
})();
