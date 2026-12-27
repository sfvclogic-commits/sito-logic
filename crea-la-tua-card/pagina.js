'use strict';
{
const G = Grafica, $ = i => document.getElementById(i);
const calmo = matchMedia('(prefers-reduced-motion: reduce)').matches;
const stile = document.createElement('style');
stile.textContent = G.facce('font/') + G.CSS;
document.head.append(stile);

const TIPI = [
  {k:'bar', t:'Bar o caffè', vale:'ogni consumazione', n:10, premio:'Il decimo caffè lo offriamo noi', g:{}, idee:['Verde scuro con chicchi dorati','Stile vintage con le tazzine','Rosa con cornetti']},
  {k:'rist', t:'Ristorante', vale:'ogni pranzo o cena', n:6, premio:'Il dolce lo offriamo noi', g:{c1:'#4a1420',c2:'#e8b4a0',motivo:'uva',disp:'sparso',font:'classico',cornice:'doppia',posa:'centrata',sfondo:'marmo'}, idee:['Quadretti rossi come una tovaglia','Bordeaux con grappoli d’uva','Rustica, con le spighe']},
  {k:'agri', t:'Agriturismo o B&B', vale:'ogni soggiorno', n:5, premio:'Una cena offerta', g:{c1:'#2f3b2a',c2:'#d9dcae',motivo:'ulivo',disp:'grande',font:'mano',cornice:'nessuna',posa:'insegna',sfondo:'colline'}, idee:['Color crema con rami d’ulivo','Colline e cipressi','Lavanda, romantica']},
  {k:'bel', t:'Parrucchiere o estetica', vale:'ogni appuntamento', n:6, premio:'Una piega offerta', g:{c1:'#f3d3d6',c2:'#8a1538',motivo:'forbici',disp:'trama',font:'moderno',forma:'fiore',cornice:'nessuna',posa:'insegna',sfondo:'sfumato'}, idee:['Nera e oro, elegante','Rosa con fiori','Moderna, lilla e viola']},
  {k:'neg', t:'Negozio', vale:'ogni acquisto', n:8, premio:'Un buono da 10 €', g:{c1:'#0f3b47',c2:'#f2c14e',motivo:'rombo',disp:'fascia',font:'forte',forma:'esagono',cornice:'angoli',posa:'classica',sfondo:'raggi'}, idee:['Bianca, semplice, scritte blu','Colorata e allegra','Grigia effetto metallo']}];
const COMUNI = ['Timbri a forma di cuore','Più scura','Sfondo effetto legno','Sorprendimi'];
const tipo = () => TIPI.find(x => x.k === S.tipo) || TIPI[0];
const daTipo = (k, nome) => G.pulisci(Object.assign({}, G.BASE, TIPI.find(x => x.k === k).g, {seme: G.impronta(k + nome)}));

/* stato: dal link, altrimenti dall'ultima visita, altrimenti da zero */
const MEMORIA = 'lune-crea-card';
let S = leggi(dalLink()) || leggi(ricordo()) || leggi({});
function ricordo() { try { return JSON.parse(localStorage.getItem(MEMORIA)); } catch { return null; } }
function dalLink() {
  const m = location.hash.match(/^#c=([\w-]+)$/); if (!m) return null;
  try { return JSON.parse(new TextDecoder().decode(Uint8Array.from(atob(m[1].replace(/-/g, '+').replace(/_/g, '/')), c => c.charCodeAt(0)))); } catch { return null; }
}
function leggi(d) {
  if (!d || typeof d !== 'object') return null;
  const t = TIPI.find(x => x.k === d.tipo) || TIPI[0], n = [5,6,8,10].includes(+d.n) ? +d.n : t.n, nome = String(d.nome || '').slice(0, 40);
  return {nome, tipo: t.k, n, premio: typeof d.premio === 'string' ? d.premio.slice(0, 60) : t.premio, g: d.g ? G.pulisci(d.g) : daTipo(t.k, nome), sua: !!d.sua, logo: '', t: 3};
}
const dati = () => ({nome:S.nome, tipo:S.tipo, n:S.n, premio:S.premio, g:S.g, sua:S.sua});
function link() {
  const b = btoa(String.fromCharCode(...new TextEncoder().encode(JSON.stringify(dati())))).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
  return location.origin + location.pathname + '#c=' + b;
}

/* disegno */
$('tipi').innerHTML = TIPI.map(x => `<label class="scelta"><input type="radio" name="tipo" value="${x.k}">${x.t.replace('&', '&amp;')}</label>`).join('');
$('qr').innerHTML = [...'1110111101100111101110010100111001101011011110101'].map(v => `<span class="${v === '1' ? '' : 'v'}"></span>`).join('');
function disegna(nuovo) {
  G.monta($('card'), S.g, {nome:S.nome, logo:S.logo, n:S.n, timbri:S.t, nuovo});
  $('logo-mini').textContent = ''; $('logo-mini').append(S.logo ? Object.assign(new Image(), {src:S.logo, alt:''}) : (S.nome.trim() || 'A')[0].toUpperCase());
  $('via-logo').hidden = !S.logo;
  const manca = S.n - S.t;
  $('stato').innerHTML = manca === 0 ? 'Card completa: <b>il premio è tuo.</b>' : manca === 1 ? 'Ti manca <b>una sola visita</b> per il premio.' : `Ancora <b>${manca} timbri</b> per il premio.`;
  $('vale').textContent = 'Un timbro per ' + tipo().vale + '.';
  $('num').textContent = 'Disegno ' + G.numero(S.g);
  const r = document.documentElement.style; r.setProperty('--c1', S.g.c1); r.setProperty('--c2', S.g.c2);
  $('col1').value = S.g.c1; $('col2').value = S.g.c2;
  try { localStorage.setItem(MEMORIA, JSON.stringify(dati())); } catch {}
  $('attiva').href = 'https://wa.me/393914664335?text=' + encodeURIComponent(`Ciao! Ho creato la fidelity card${S.nome.trim() ? ' per ' + S.nome.trim() : ''} (disegno ${G.numero(S.g)}) e vorrei provarla 30 giorni gratis.\nPremio al ${S.n}° timbro: ${S.premio || 'da decidere'}.\n${link()}${S.logo ? '\nHo anche il logo, lo mando qui.' : ''}`);
}
function campi() {
  $('nome').value = S.nome; $('n').value = String(S.n); $('premio').value = S.premio;
  document.querySelector(`input[name=tipo][value="${S.tipo}"]`).checked = true;
  $('idee').innerHTML = ''; [...tipo().idee, ...COMUNI].forEach(t => { const b = document.createElement('button'); b.type = 'button'; b.textContent = t; b.onclick = () => chiedi(t); $('idee').append(b); });
}

/* chat */
const storia = [];
function msg(chi, testo) { const d = document.createElement('div'); d.className = 'msg ' + chi; d.textContent = testo; $('log').append(d); giu(); return d; }
function giu() { $('log').scrollTop = $('log').scrollHeight; }
function evidenzia() { document.querySelectorAll('.prova').forEach(p => { const ora = p.dataset.num === G.numero(S.g); p.classList.toggle('ora', ora); p.setAttribute('aria-label', ora ? 'La tua card adesso' : 'Torna alla card ' + p.dataset.num); p.querySelector('small').textContent = ora ? 'È la tua card adesso' : 'Tocca per tornare a questa'; }); }
function provino() {
  const g = S.g, b = document.createElement('button'); b.type = 'button'; b.className = 'prova'; b.dataset.num = G.numero(g);
  b.innerHTML = '<div><div class="sfondo"></div><div class="galto"><div class="glogo"></div><div class="gnome"></div></div><div class="gtimbri"></div></div><small></small>';
  G.monta(b.firstChild, g, {nome:S.nome, logo:S.logo, n:S.n, timbri:S.t});
  b.onclick = () => { storia.push(S.g); S.g = g; S.sua = true; disegna(); evidenzia(); };
  $('log').append(b); evidenzia();
  const vecchi = document.querySelectorAll('.prova'); if (vecchi.length > 10) vecchi[0].remove();
  giu();
}
const elenco = a => a.length < 2 ? a.join('') : a.slice(0, -1).join(', ') + ' e ' + a[a.length - 1];
function scriveteci(d, testo) {
  const a = document.createElement('a'); a.target = '_blank'; a.rel = 'noopener'; a.textContent = 'Scrivilo su WhatsApp';
  a.href = 'https://wa.me/393914664335?text=' + encodeURIComponent('Ciao! Per la mia fidelity card vorrei: ' + testo); d.append(' ', a, ' e ti diciamo se possiamo disegnarlo.');
}
function chiedi(testo) {
  testo = testo.trim(); if (!testo) return;
  msg('lei', testo);
  const r = G.interpreta(testo, S.g);
  if (r.azione === 'indietro') {
    if (!storia.length) { msg('noi', 'Questa è già la prima versione.'); return; }
    S.g = storia.pop(); disegna(); msg('noi', 'Fatto, ecco di nuovo la versione di prima.'); provino(); return;
  }
  if (!r.capito) {
    const d = msg('noi', (r.ignote.length ? `Non so disegnare «${r.ignote.join(', ')}».` : 'Non ho capito cosa cambiare.') + ' Capisco i colori, più di settanta disegni (foglie, uva, tazzine, fiori, stelle…), gli sfondi come legno o marmo e gli stili come elegante o vintage. Se vuoi proprio quello:');
    scriveteci(d, testo); giu(); return;
  }
  storia.push(S.g); S.g = r.g; S.sua = true; disegna();
  const d = msg('noi', `Ecco: ${elenco(r.fatto)}.`);
  if (r.ignote.length) { d.append(` Non ho capito «${r.ignote.join(', ')}».`); scriveteci(d, testo); }
  provino();
}
function manda() { const t = $('frase').value; $('frase').value = ''; chiedi(t); }
$('invia').addEventListener('click', manda);
$('frase').addEventListener('keydown', e => { if (e.key === 'Enter' && !e.isComposing) { e.preventDefault(); manda(); } });

/* campi */
$('f').addEventListener('submit', e => e.preventDefault());
$('nome').addEventListener('input', e => { S.nome = e.target.value; disegna(); });
$('nome').addEventListener('change', () => { if (!S.sua) { S.g = daTipo(S.tipo, S.nome); disegna(); } });
$('tipi').addEventListener('change', e => { S.tipo = e.target.value; const t = tipo(); S.n = t.n; S.premio = t.premio; S.t = Math.min(S.t, S.n - 1); if (!S.sua) S.g = daTipo(S.tipo, S.nome); campi(); disegna(); });
for (const [id, k] of [['col1', 'c1'], ['col2', 'c2']]) $(id).addEventListener('input', e => { S.g = G.pulisci({...S.g, [k]: e.target.value}); S.sua = true; disegna(); evidenzia(); });
$('n').addEventListener('change', e => { S.n = +e.target.value; S.t = Math.min(S.t, S.n - 1); disegna(); });
$('premio').addEventListener('input', e => { S.premio = e.target.value; disegna(); });
$('logo').addEventListener('change', e => {
  const f = e.target.files[0]; e.target.value = ''; $('logo-err').textContent = ''; if (!f) return;
  if (!/^image\/(png|jpeg|webp)$/.test(f.type) || f.size > 3e6) { $('logo-err').textContent = 'Serve un’immagine PNG o JPG sotto i 3 MB.'; return; }
  const fr = new FileReader(); fr.onload = () => { S.logo = fr.result; disegna(); }; fr.readAsDataURL(f);
});
$('via-logo').addEventListener('click', () => { S.logo = ''; disegna(); });
$('copia').addEventListener('click', async () => {
  let ok = true; try { await navigator.clipboard.writeText(link()); } catch { ok = false; history.replaceState(null, '', link()); }
  $('copia').textContent = ok ? 'Link copiato' : 'Copialo dalla barra in alto'; setTimeout(() => $('copia').textContent = 'Copia il link di questa card', 2500);
});

/* premio */
$('timbro').addEventListener('click', () => { S.t = S.t >= S.n ? 1 : S.t + 1; disegna(true); if (S.t === S.n) setTimeout(festa, calmo ? 0 : 600); });
function festa() {
  $('festa').classList.add('on'); $('chiuso').style.display = 'flex'; $('svelato').classList.remove('on'); $('pacco').classList.remove('aperto');
  $('sv-t').textContent = S.premio || 'Il tuo premio';
  $('medaglia').textContent = ''; $('medaglia').append(S.logo ? Object.assign(new Image(), {src:S.logo, alt:''}) : (S.nome.trim() || 'A')[0].toUpperCase());
  if (!calmo) $('pacco').animate([{transform:'translateY(-70vh) scale(.4)'}, {transform:'translateY(0) scale(1.05)', offset:.7}, {transform:'translateY(-14px)', offset:.85}, {transform:'none'}], {duration:1000, easing:'ease-in'});
  $('pacco').focus();
}
$('pacco').addEventListener('click', () => { $('pacco').classList.add('aperto'); setTimeout(() => { $('chiuso').style.display = 'none'; $('svelato').classList.add('on'); $('chiudi').focus(); }, calmo ? 0 : 600); });
const chiudi = () => { $('festa').classList.remove('on'); $('timbro').focus(); };
$('chiudi').addEventListener('click', chiudi);
addEventListener('keydown', e => { if (e.key === 'Escape' && $('festa').classList.contains('on')) chiudi(); });
const cd = $('card');
if (!calmo && matchMedia('(hover: hover)').matches) {
  cd.addEventListener('pointermove', e => { const r = cd.getBoundingClientRect(); cd.style.transform = `perspective(900px) rotateY(${((e.clientX - r.left) / r.width - .5) * 8}deg) rotateX(${-((e.clientY - r.top) / r.height - .5) * 8}deg)`; });
  cd.addEventListener('pointerleave', () => cd.style.transform = '');
}
campi(); disegna();
msg('noi', 'Ciao! Come la vuoi? Dimmi un colore, un disegno o uno stile. Per esempio: «azzurra con limoni gialli».');
}
