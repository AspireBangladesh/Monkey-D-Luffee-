/* The member list. It comes from the approved records in the Founder dashboard, so an approval there shows here by itself.
   aspPeople(f) gives f the saved list at once, and the live list a moment later if it is different. */
(function(){var API='https://script.google.com/macros/s/AKfycby3Fxihpl784_6T_6DekxXIc7b35O-P1FTzAUpHE4ZF0GXxDFAORQiJo6cm-1iQoo5U/exec',K='aspPeople',live;
 function kept(){try{var o=JSON.parse(localStorage.getItem(K));return o&&o.v===4&&Date.now()-o.t<6048e5&&o.L.length>50?o.L:null}catch(e){return null}}
 function ask(){return live||(live=fetch(API,{method:'POST',headers:{'Content-Type':'text/plain'},body:'{"a":"people"}'}).then(function(r){return r.json()}).then(function(r){if(!r.ok||!Array.isArray(r.list)||r.list.length<50)throw 0;try{localStorage.setItem(K,JSON.stringify({v:4,t:Date.now(),L:r.list}))}catch(e){}return r.list}).catch(function(){live=null;return null}))}
 window.aspPeople=function(f){var k=kept(),last='',give=function(L,on){var s=JSON.stringify(L);if(s!==last){last=s;f(L,on)}else if(on)f(null,true)},first=k?Promise.resolve(k):fetch('/assets/profiles.json?v=4').then(function(r){return r.json()}).catch(function(){return null});
  first.then(function(L){if(L)give(L,false);return ask().then(function(N){if(N)give(N,true);else if(!L)f(null)})})};
 /* home page: University Committees */
 var U=document.getElementById('ucBtn'),P=document.getElementById('hstuPanel'),B=document.getElementById('hstuBtn');if(!U||!P||!B)return;
 var box=B.parentNode,D={},cur='',E=function(s){return String(s==null?'':s).replace(/[&<>"]/g,function(c){return'&#'+c.charCodeAt(0)+';'})},done=0;
 function fill(u){var L=D[u];P.innerHTML='<h3>'+E(L[0][3])+'</h3><p class="mute" style="margin:0 0 14px;font-size:.88rem">'+E((L[0][5]||'').replace(/ \([A-Z]+\)$/,''))+' · Aspire Bangladesh</p><div class="tb"><table><thead><tr><th>Position</th><th>Wing</th><th>Name</th></tr></thead><tbody>'+L.map(function(x){return'<tr><td>'+E(x[1])+'</td><td data-label="Wing">'+E(x[4]||'—')+'</td><td data-label="Name">'+E(x[0])+'</td></tr>'}).join('')+'</tbody></table></div>'}
 function build(L){if(!L)return;D={};L.forEach(function(x){if(x[2]==='ex'){var u=x[3].replace(/ Unit .*$/,'');(D[u]=D[u]||[]).push(x)}});var N=Object.keys(D).sort();if(!N.length)return;
  [].slice.call(box.querySelectorAll('[data-u]')).forEach(function(b){b.remove()});var at=B;N.forEach(function(u,i){var b=i?B.cloneNode(false):B;if(i){b.removeAttribute('id');b.setAttribute('data-u',u);b.setAttribute('aria-expanded','false');at.after(b);b.onclick=function(){show(u,b)}}b.textContent=u;at=b});
  B.onclick=null;first=N[0];fill(D[cur]?cur:first)}
 var first='';function show(u,b){var o=cur===u&&!P.hidden;[].slice.call(box.querySelectorAll('button')).forEach(function(x){x.setAttribute('aria-expanded','false')});if(o){P.hidden=true;cur='';return}cur=u;fill(u);P.hidden=false;b.setAttribute('aria-expanded','true')}
 /* the first button also opens the panel by the page's own code, so it is taken over here */
 B.addEventListener('click',function(e){if(!first)return;e.stopImmediatePropagation();show(first,B)},true);
 var go=function(){if(done)return;done=1;window.aspPeople(build)};U.addEventListener('click',go);
 addEventListener('load',function(){setTimeout(go,6000)});
})();
