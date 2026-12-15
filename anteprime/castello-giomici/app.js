(function(){
var hdr=document.querySelector('.hdr');
function su(){hdr.classList.toggle('su',window.scrollY>40||!document.querySelector('.eroe'))}
su();addEventListener('scroll',su,{passive:true});

var av=document.querySelector('.avviso'),avT;
function avviso(t){av.textContent=t;av.classList.add('on');clearTimeout(avT);avT=setTimeout(function(){av.classList.remove('on')},4200)}
document.querySelectorAll('[data-lingua]').forEach(function(b){b.addEventListener('click',function(){
  avviso('Anteprima: le versioni '+b.dataset.lingua+' verranno importate dalle traduzioni del sito attuale.')})});

/* comparsa */
var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('vis');io.unobserve(e.target)}})},{rootMargin:'0px 0px -8% 0px'});
document.querySelectorAll('.rv').forEach(function(el){io.observe(el)});

/* galleria */
var G=window.GAL||{},lb=document.querySelector('.lb'),li=lb.querySelector('img'),lp=lb.querySelector('p'),cur=[],k=0,prima=null;
function mostra(){li.src=cur[k][0];li.alt=cur[k][1]||'';lp.textContent=(cur[k][1]?cur[k][1]+' · ':'')+(k+1)+' / '+cur.length}
function apri(set,i,da){cur=set;k=i||0;prima=da;lb.classList.toggle('una',cur.length<2);mostra();lb.classList.add('on');lb.querySelector('.x').focus()}
function chiudi(){lb.classList.remove('on');li.removeAttribute('src');if(prima)prima.focus()}
document.querySelectorAll('.ft,button[data-g]').forEach(function(b){b.addEventListener('click',function(){
  if(b.dataset.g&&G[b.dataset.g])apri(G[b.dataset.g],+(b.dataset.i||0),b);
  else apri([[b.dataset.src,b.getAttribute('aria-label')||'']],0,b)})});
lb.querySelector('.x').onclick=chiudi;
lb.querySelector('.s').onclick=function(){k=(k-1+cur.length)%cur.length;mostra()};
lb.querySelector('.d').onclick=function(){k=(k+1)%cur.length;mostra()};
lb.addEventListener('click',function(e){if(e.target===lb)chiudi()});
addEventListener('keydown',function(e){if(!lb.classList.contains('on'))return;
  if(e.key==='Escape')chiudi();if(e.key==='ArrowLeft')lb.querySelector('.s').click();if(e.key==='ArrowRight')lb.querySelector('.d').click()});
var tx=0;lb.addEventListener('touchstart',function(e){tx=e.touches[0].clientX},{passive:true});
lb.addEventListener('touchend',function(e){var d=e.changedTouches[0].clientX-tx;if(Math.abs(d)>50)(d>0?lb.querySelector('.s'):lb.querySelector('.d')).click()});

/* il borgo dall'alto */
var sc=document.querySelector('.mappa');
if(sc){var pins=sc.querySelectorAll('.pin'),bs=sc.querySelectorAll('.luoghi button');
  function sel(n){pins.forEach(function(p){p.classList.toggle('on',p.dataset.n===n)});bs.forEach(function(b){b.setAttribute('aria-pressed',b.dataset.n===n)})}
  pins.forEach(function(p){p.addEventListener('click',function(){sel(p.dataset.n)})});
  bs.forEach(function(b){b.addEventListener('click',function(){sel(b.dataset.n)})});
  var scena=sc.querySelector('.scena');
  sc.querySelectorAll('.inter button').forEach(function(b){b.addEventListener('click',function(){
    sc.querySelectorAll('.inter button').forEach(function(x){x.setAttribute('aria-pressed',x===b)});
    scena.style.backgroundImage='url('+b.dataset.img+')';scena.classList.toggle('senza',b.dataset.pin==='0');
    pins.forEach(function(p){p.style.display=b.dataset.pin==='0'?'none':''})})});
  sel('1')}

/* quanti siete */
var pan=document.querySelector('.pannello');
if(pan){var st={p:'2',m:'soggiorno'};
  var R={soggiorno:{'2':['Una <b>camera Deluxe o Superior</b> nel castello','Le Superior hanno la vasca idromassaggio e la vista sulla corte. Per una fuga romantica sono la scelta più bella.'],
    '4':['Una <b>camera Family</b> oppure un appartamento nel borgo','Le Family arrivano a 4 letti (5 con le camere comunicanti); Mansarda, Terrazza e Cantina hanno la cucina.'],
    '8':['L’<b>appartamento Castello</b> o un appartamento a Casafumata','Il Castello ospita fino a 8 persone su tre livelli, con la salita sui tetti; a Casafumata Rodolfo e Il Giardino sono pensati per famiglie.'],
    'piu':['<b>Più sistemazioni insieme</b>, tra castello e borgo','Con le nove camere e gli appartamenti del borgo Giomici accoglie gruppi numerosi: scriveteci e vi prepariamo la combinazione giusta.']},
   matrimonio:{'2':['Una <b>fuga a due</b> con cerimonia nel borgo','Rito religioso nella chiesa di San Michele Arcangelo o civile nella piazzetta, poi la notte in una Superior.'],
    '4':['Un <b>matrimonio intimo</b> al castello','Pochi invitati, la corte tutta per voi e le camere del castello per la notte.'],
    '8':['Il <b>matrimonio nel borgo</b>, con gli ospiti a dormire da noi','Corte, giardino, chiesa e appartamenti: tutto a pochi passi.'],
    'piu':['Il <b>castello in esclusiva</b> per il vostro grande giorno','Ricevimento nella corte, ospiti nelle camere e negli appartamenti, e se volete un matrimonio in costume medievale.']},
   evento:{'2':['Un <b>soggiorno con esperienza</b>','Aggiungete una degustazione o una giornata medievale alla vostra visita.'],
    '4':['Una <b>festa in famiglia</b> nel borgo','Compleanni, battesimi, comunioni: due saloni e il borgo tutto intorno.'],
    '8':['Una <b>festa privata</b> o un ritiro','Ritiri olistici, corsi di yoga, pittura e cucina tra le mura del castello.'],
    'piu':['Un <b>evento aziendale o una grande festa</b>','Meeting, team building e cene di gala fino a cento partecipanti.']}};
  var r=pan.querySelector('.r'),p=pan.querySelector('.p'),c=pan.querySelector('.cta-p');
  function agg(){var x=R[st.m][st.p];r.innerHTML=x[0];p.textContent=x[1];
    c.textContent=st.m==='soggiorno'?'Verifica disponibilità':'Chiedi un preventivo';c.href=st.m==='soggiorno'?c.dataset.book:(st.m==='matrimonio'?'matrimoni-eventi.html#richiesta':'matrimoni-eventi.html#richiesta')}
  pan.querySelectorAll('.pill').forEach(function(g){g.querySelectorAll('button').forEach(function(b){b.addEventListener('click',function(){
    g.querySelectorAll('button').forEach(function(x){x.setAttribute('aria-pressed',x===b)});st[g.dataset.k]=b.dataset.v;agg()})})});
  agg()}

/* moduli */
document.querySelectorAll('form.modulo').forEach(function(f){f.addEventListener('submit',function(e){e.preventDefault();f.classList.add('inviato');
  f.querySelector('.ok').scrollIntoView({block:'nearest',behavior:'smooth'})})});

/* articoli */
var lista=document.getElementById('lista');
if(lista){fetch('articoli.json').then(function(r){return r.json()}).then(function(A){
  var cat=(location.hash||'#territorio').slice(1);if(!/^(territorio|blog|news)$/.test(cat))cat='territorio';
  var NOMI={territorio:'Territorio',blog:'Blog',news:'News ed eventi'},let=document.querySelector('.lettura');
  function dt(d){var m=['gen','feb','mar','apr','mag','giu','lug','ago','set','ott','nov','dic'];d=d.split('-');return +d[2]+' '+m[+d[1]-1]+' '+d[0]}
  function disegna(){document.querySelectorAll('.indice a').forEach(function(a){a.classList.toggle('on',a.dataset.c===cat)});
    lista.innerHTML='';A.filter(function(a){return a.cat===cat}).forEach(function(a){var b=document.createElement('button');b.className='art';
      b.innerHTML='<div class="im" style="background-image:url('+a.img+')"></div><div class="tx"><small>'+NOMI[a.cat]+' · '+dt(a.d)+'</small><b></b><span></span></div>';
      b.querySelector('b').textContent=a.t;b.querySelector('span').textContent=a.ex;
      b.onclick=function(){let.querySelector('.corpo').innerHTML='<div class="copertina" style="background-image:url('+a.img+')"></div><h2></h2>'+a.body;
        let.querySelector('h2').textContent=a.t;let.hidden=false;document.body.style.overflow='hidden';let.querySelector('.chiudi').focus()};
      lista.appendChild(b)})}
  function chiudiL(){let.hidden=true;document.body.style.overflow=''}
  let.querySelector('.chiudi').onclick=chiudiL;let.addEventListener('click',function(e){if(e.target===let)chiudiL()});
  addEventListener('keydown',function(e){if(e.key==='Escape'&&!let.hidden)chiudiL()});
  document.querySelectorAll('.indice a').forEach(function(a){a.addEventListener('click',function(e){e.preventDefault();cat=a.dataset.c;history.replaceState(null,'','#'+cat);disegna()})});
  addEventListener('hashchange',function(){var h=location.hash.slice(1);if(NOMI[h]){cat=h;disegna()}});
  disegna()})}
})();
