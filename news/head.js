
/* MIG news SEO: hide empty Updated row; build NewsArticle + FAQPage + BreadcrumbList JSON-LD from the page */
function migSeo(){
  var ORG='Morabito Investment Group',SITE=location.origin,LOGO='https://cdn.prod.website-files.com/6acce08c11fd15fa0f5922de/6af4bf84874db71d2402df17_MIG-webclip-512.png';
  function txt(el){return el?el.textContent.replace(/\s+/g,' ').trim():'';}
  function iso(s){var m=/^(\d{1,2}) ([A-Za-z]{3})[a-z]* (\d{4})$/.exec(s||'');if(m)s=m[2]+' '+m[1]+', '+m[3];var d=new Date(s);if(!s||isNaN(d))return '';return d.getFullYear()+'-'+('0'+(d.getMonth()+1)).slice(-2)+'-'+('0'+d.getDate()).slice(-2);}
  var hero=document.querySelector('[data-dtl-news]');if(!hero)return;
  var pubEl=hero.querySelector('.dtl-meta_item:not([data-dtl-updated]) [data-dtl-date]');
  var upRow=hero.querySelector('[data-dtl-updated]'),upEl=upRow&&upRow.querySelector('[data-dtl-date]');
  var pub=iso(txt(pubEl)),upd=iso(txt(upEl));
  if(upRow&&(!upd||upd===pub)){upRow.style.display='none';upd='';}
  var url=SITE+location.pathname.replace(/\/$/,'');
  var md=document.querySelector('meta[name="description"]');
  var img='',og=document.querySelector('meta[property="og:image"]');
  var h1=txt(hero.querySelector('h1')),body=document.querySelector('[data-dtl-body]');
  if(og)img=og.content;else{[].some.call(document.querySelectorAll('img'),function(i){if(i.alt&&i.alt.trim()===h1){img=i.src;return true;}});}
  var org={'@type':'Organization','name':ORG,'url':SITE+'/','logo':{'@type':'ImageObject','url':LOGO}};
  var art={'@type':'NewsArticle','@id':url+'#article','mainEntityOfPage':{'@type':'WebPage','@id':url},'url':url,'headline':h1.slice(0,110),'description':md?md.content:'','author':[{'@type':'Organization','name':txt(document.querySelector('.dtl-author_name'))||ORG,'url':SITE+'/about-us'}],'publisher':org,'isAccessibleForFree':true,'inLanguage':'en-US'};
  if(pub)art.datePublished=pub;art.dateModified=upd||pub;if(img)art.image=[img];
  if(body)art.wordCount=txt(body).split(' ').length;
  var g=[art],faq=[];
  if(body){var on=false,q=null;[].forEach.call(body.children,function(el){var t=el.tagName;
    if(/^H[2-4]$/.test(t)){if(on&&q)faq.push(q);q=null;on=/frequently asked|^faq/i.test(txt(el));return;}
    if(!on)return;var s=el.querySelector('strong');
    if(t==='P'&&s&&txt(s)===txt(el)){if(q)faq.push(q);q={n:txt(el),a:''};}
    else if(q){q.a+=(q.a?' ':'')+txt(el);}});
    if(on&&q)faq.push(q);}
  faq=faq.filter(function(x){return x.n&&x.a;});
  if(faq.length)g.push({'@type':'FAQPage','@id':url+'#faq','mainEntity':faq.map(function(x){return{'@type':'Question','name':x.n,'acceptedAnswer':{'@type':'Answer','text':x.a}};})});
  g.push({'@type':'BreadcrumbList','itemListElement':[{'@type':'ListItem','position':1,'name':'Home','item':SITE+'/'},{'@type':'ListItem','position':2,'name':'Insights','item':SITE+'/newsroom/insights'},{'@type':'ListItem','position':3,'name':h1,'item':url}]});
  var s=document.createElement('script');s.type='application/ld+json';s.text=JSON.stringify({'@context':'https://schema.org','@graph':g});document.head.appendChild(s);
}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',migSeo);else migSeo();
