(function(){var w=window,K='mig_consent',C=/(^|\.)intellimize\.co$/,I=/^intellimize/;
function ok(){try{return localStorage.getItem(K)==='accepted'}catch(e){return false}}
function hit(u){try{return !ok()&&C.test(new URL(u,location.href).hostname)}catch(e){return false}}
var f=w.fetch;if(f)w.fetch=function(i){return hit(i&&i.url||i)?Promise.resolve(new Response('{}',{status:200,headers:{'Content-Type':'application/json'}})):f.apply(this,arguments)};
var X=XMLHttpRequest.prototype,o=X.open,s=X.send;X.open=function(m,u){this._mig=hit(u);return this._mig?undefined:o.apply(this,arguments)};X.send=function(){return this._mig?undefined:s.apply(this,arguments)};
var H=X.setRequestHeader;X.setRequestHeader=function(){return this._mig?undefined:H.apply(this,arguments)};
var b=navigator.sendBeacon;if(b)navigator.sendBeacon=function(u){return hit(u)?true:b.apply(navigator,arguments)};
var S=Storage.prototype,t=S.setItem;S.setItem=function(k){if(I.test(k)&&!ok())return;return t.apply(this,arguments)};
if(!ok())[w.localStorage,w.sessionStorage].forEach(function(z){try{Object.keys(z).forEach(function(k){if(I.test(k))z.removeItem(k)})}catch(e){}})})();
