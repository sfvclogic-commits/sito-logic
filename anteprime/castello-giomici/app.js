function toast(t){var e=document.getElementById('toast');e.textContent=t;e.classList.add('show');clearTimeout(e._t);e._t=setTimeout(function(){e.classList.remove('show')},5200)}
document.querySelectorAll('[data-l]').forEach(function(a){a.addEventListener('click',function(e){e.preventDefault();toast('Le traduzioni del sito attuale verranno importate così come sono: qui per ora vedete solo l’italiano.')})});
document.querySelectorAll('.menu a').forEach(function(a){a.addEventListener('click',function(){document.body.classList.remove('open')})});
document.querySelectorAll('form.req').forEach(function(f){f.addEventListener('submit',function(e){e.preventDefault();toast('Anteprima: nel sito vero questa richiesta («'+f.dataset.exp+'») arriva subito via email al castello.');f.reset()})});
(function(){var list=document.getElementById('list');if(!list)return;var A=[],box=document.getElementById('art'),body=document.getElementById('artbody');
function show(cat){document.querySelectorAll('.tabs a').forEach(function(a){a.classList.toggle('on',a.dataset.t===cat)});
 list.innerHTML=A.filter(function(p){return p.cat===cat}).map(function(p){return '<a class="post" href="#'+cat+'/'+p.id+'"><div class="ph" style="background-image:url('+p.img+')"></div><div>'+(cat==='territorio'?'':'<small>'+p.d.split('-').reverse().join('/')+'</small>')+'<h3>'+p.t+'</h3><p>'+p.ex+'</p></div></a>'}).join('')}
function route(){var h=(location.hash||'#territorio').slice(1).split('/'),cat=['territorio','blog','news'].indexOf(h[0])>=0?h[0]:'territorio';show(cat);
 var p=h[1]&&A.find(function(x){return x.id===h[1]});if(p){body.innerHTML='<div class="ph" style="background-image:url('+p.img+')"></div><div><h2>'+p.t+'</h2>'+p.body+'</div>';box.hidden=false;box.scrollTop=0;document.body.style.overflow='hidden'}else{box.hidden=true;document.body.style.overflow=''}}
function close(){location.hash=(location.hash.slice(1).split('/')[0]||'territorio')}
box.addEventListener('click',function(e){if(e.target===box||e.target.classList.contains('x'))close()});document.addEventListener('keydown',function(e){if(e.key==='Escape'&&!box.hidden)close()});
fetch('articoli.json').then(function(r){return r.json()}).then(function(d){A=d;window.addEventListener('hashchange',route);route()})})();
