/* Lune Logic · motore della grafica delle card.
   Grafica.interpreta(testo, grafica) legge una frase in italiano e restituisce la nuova grafica.
   Grafica.vesti(elemento, grafica) la applica a una .card. Tutto avviene sul telefono: nessun invio. */
(function(G){'use strict';
/* ---------- caso ripetibile: stesso numero, stesso disegno ---------- */
function caso(s){return function(){s|=0;s=s+0x6D2B79F5|0;var t=Math.imul(s^s>>>15,1|s);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}}
function impronta(t){var h=2166136261;for(var i=0;i<t.length;i++){h^=t.charCodeAt(i);h=Math.imul(h,16777619)}return h>>>0}
/* ---------- colori ---------- */
function rgb(h){return[1,3,5].map(function(i){return parseInt(h.slice(i,i+2),16)})}
function hex(a){return'#'+a.map(function(v){return('0'+Math.max(0,Math.min(255,Math.round(v))).toString(16)).slice(-2)}).join('')}
function mescola(a,b,k){a=rgb(a);b=rgb(b);return hex(a.map(function(v,i){return v+(b[i]-v)*k}))}
function luce(h){var c=rgb(h).map(function(v){v/=255;return v<=.03928?v/12.92:Math.pow((v+.055)/1.055,2.4)});return .2126*c[0]+.7152*c[1]+.0722*c[2]}
function contrasto(a,b){a=luce(a);b=luce(b);return(Math.max(a,b)+.05)/(Math.min(a,b)+.05)}
function leggibile(c,su,min,verso){verso=verso||(contrasto('#ffffff',su)>=contrasto('#000000',su)?'#ffffff':'#000000');var k=0,r=c;while(contrasto(r,su)<min&&k<1){k+=.05;r=mescola(c,verso,k)}return r}
/* ---------- disegni: riquadro da -50 a 50, A = colore, B = dettaglio ---------- */
function gira(n,f){var s='';for(var i=0;i<n;i++)s+='<g transform="rotate('+(360/n*i)+')">'+f+'</g>';return s}
function el(x,y,rx,ry,r,c){return'<ellipse cx="'+x+'" cy="'+y+'" rx="'+rx+'" ry="'+ry+'"'+(r?' transform="rotate('+r+' '+x+' '+y+')"':'')+' fill="'+(c||'A')+'"/>'}
function f(d,c){return'<path d="'+d+'" fill="'+(c||'A')+'"/>'}
function l(d,w,c){return'<path d="'+d+'" fill="none" stroke="'+(c||'A')+'" stroke-width="'+(w||4)+'" stroke-linecap="round" stroke-linejoin="round"/>'}
var CUORE='M0 40C-50 8-46-34-20-36C-8-37-2-28 0-22C2-28 8-37 20-36C46-34 50 8 0 40Z';
function stella(n,R,r){var d='';for(var i=0;i<n*2;i++){var a=Math.PI*i/n-Math.PI/2,k=i%2?r:R;d+=(i?'L':'M')+(Math.cos(a)*k).toFixed(1)+' '+(Math.sin(a)*k).toFixed(1)}return d+'Z'}
var M={
foglia:f('M0-46C30-24 32 16 0 44C-32 16-30-24 0-46Z')+l('M0-34V48M0-12L14-22M0-12L-14-22M0 8L17-4M0 8L-17-4',3,'B'),
ulivo:l('M-34 42C-10 20 10-6 26-44',3)+el(-22,14,6,17,-70)+el(-2,22,6,17,60)+el(0,-8,6,17,-65)+el(22,-4,6,17,55)+el(12,-30,6,16,-60)+el(34,-28,6,16,40)+el(-24,34,8,10,30)+el(14,12,8,10,30),
chicco:el(0,0,27,40,24)+l('M14-33C-10-14 10 12-14 33',5,'B'),
tazza:f('M-36-10H22V8C22 28 10 36-7 36S-36 28-36 8Z')+l('M22-4C44-8 44 20 20 18',6)+f('M-44 40H32C30 46 24 48-6 48S-42 46-44 40Z')+l('M-20-20C-28-30-12-34-20-46M-2-20C-10-30 6-34-2-46',4),
cornetto:f('M-46 22C-50-14-22-36 0-36S50-14 46 22C44 34 30 32 28 20C24 4 12-2 0-2S-24 4-28 20C-30 32-44 34-46 22Z')+l('M-12-35L-10-2M12-35L10-2M-35-20L-23 8M35-20L23 8',4,'B'),
pizza:f('M-38-28C-14-44 14-44 38-28L0 46Z')+l('M-33-20C-12-33 12-33 33-20',5,'B')+el(-8,-8,7,7,0,'B')+el(12,-4,6,6,0,'B')+el(1,16,6,6,0,'B'),
spiga:l('M0 48V-20',3)+el(0,-36,7,13)+[-22,-6,10,26].map(function(y){return el(-12,y,6,13,-32)+el(12,y,6,13,32)}).join(''),
uva:[[-22,-14],[0,-14],[22,-14],[-11,4],[11,4],[0,22],[-11,-30],[11,-30]].map(function(p){return el(p[0],p[1]+6,11,11)}).join('')+l('M0-32C0-42 6-46 12-48',4)+f('M-2-36C-14-50-32-46-34-38C-24-30-12-30-2-36Z'),
calice:f('M-22-46H22C26-18 18 2 0 2S-26-18-22-46Z')+l('M0 2V40M-18 44H18',5)+l('M-19-26C-8-32 8-20 20-27',3,'B'),
boccale:f('M-30-28H18V44H-30Z')+l('M18-14C44-18 44 30 18 24',7)+el(-24,-32,12,11)+el(-6,-37,14,12)+el(13,-32,12,11)+l('M-18-10V30M-6-10V30M6-10V30',4,'B'),
posate:l('M-20 46V-4M-32-44V-18C-32-8-8-8-8-18V-44M-20-44V-10',5)+f('M14 4V-44C32-40 36-12 28 6L22 6V46H14Z'),
pane:f('M-46 6C-50-24-24-32 0-32S50-24 46 6C44 28 30 30 0 30S-44 28-46 6Z')+l('M-26-18L-14 10M-4-20L8 8M18-18L30 8',5,'B'),
gelato:f('M-22 2H22L0 48Z')+el(0,-16,26,24)+l('M-12 8L6 34M12 8L-6 34',3,'B')+el(8,-42,7,7),
torta:f('M-42 6L30-26C44-16 46-4 44 6V34H-42Z')+l('M-42 6H44M-42 20H44',4,'B')+el(24,-36,8,8),
fungo:f('M-44 2C-42-30-20-42 0-42S42-30 44 2Z')+f('M-14 2H14C10 20 14 32 18 44H-18C-14 32-10 20-14 2Z')+el(-18,-16,6,6,0,'B')+el(8,-24,7,7,0,'B')+el(24,-8,5,5,0,'B'),
peperoncino:f('M22-28C40-8 16 40-40 44C-10 30-8 0 0-22C6-36 18-36 22-28Z')+l('M12-30C12-40 20-46 28-46',5),
limone:f('M-46 6C-40-22-20-32 4-32C24-32 34-20 38-14L48-14L40-4C38 22 18 32-4 32C-24 32-34 24-46 6Z')+l('M-24-8C-14-18-4-20 6-20',4,'B')+f('M16-32C18-46 34-50 44-44C40-32 28-28 16-32Z'),
agrume:el(0,0,42,42)+el(0,0,35,35,0,'B')+gira(8,'<path d="M0-4L-10-30C-4-34 4-34 10-30Z" fill="A"/>'),
ciliegia:el(-18,24,18,18)+el(20,18,18,18)+l('M-18 8C-14-16 0-34 14-44C14-24 16-10 20 2',4)+f('M14-44C28-50 42-42 44-34C32-28 18-32 14-44Z'),
fragola:f('M0 46C-34 22-44-6-30-20C-20-28-8-24 0-20C8-24 20-28 30-20C44-6 34 22 0 46Z')+f('M0-20L-22-30L-8-32L0-46L8-32L22-30Z')+[[-16,-4],[0,2],[16,-4],[-9,16],[9,16]].map(function(p){return el(p[0],p[1],2.5,4,0,'B')}).join(''),
pomodoro:el(0,8,40,34)+f(stella(5,24,7).replace(/^/,''),'B')+l('M0-6V-38',5),
fiore:gira(6,el(0,-27,12,20))+el(0,0,11,11,0,'B'),
margherita:gira(12,el(0,-30,5.5,17))+el(0,0,10,10),
rosa:gira(5,el(0,-22,20,22))+gira(5,'<path d="M-12-20C-4-32 8-30 14-20" fill="none" stroke="B" stroke-width="3"/>')+l('M-10 2C-12-14 12-14 10 0S-6 10-3 0',3.5,'B'),
tulipano:f('M-24-40L-10-26L0-44L10-26L24-40C30-10 18 4 0 4S-30-10-24-40Z')+l('M0 4V48',4)+f('M0 40C-28 34-30 14-30 10C-12 14-2 26 0 40Z'),
lavanda:l('M0 48V-10',3)+[-40,-28,-16,-4,8].map(function(y,i){return el(-7,y,6,8,-25)+el(7,y+4,6,8,25)}).join(''),
girasole:gira(14,'<path d="M0-46L8-24L-8-24Z" fill="A"/>')+el(0,0,22,22)+el(0,0,15,15,0,'B'),
palma:[-80,-50,-20,20,50,80].map(function(a){return'<g transform="translate(0 30) rotate('+a+')">'+f('M0 0C14-24 12-54 0-74C-12-54-14-24 0 0Z')+l('M0-6V-62',2.5,'B')+'</g>'}).join(''),
monstera:f('M0 46C-8 30-14 32-30 24L-20 14L-40 10C-44-2-42-14-36-22L-18-12L-28-32C-18-42-8-44 0-46C8-44 18-42 28-32L18-12L36-22C42-14 44-2 40 10L20 14L30 24C14 32 8 30 0 46Z')+l('M0 40V-34',3,'B'),
cactus:f('M-12 46V-30C-12-46 12-46 12-30V46Z')+l('M-12 14H-30V-8M12 4H30V-18',12)+l('M0-28V38',3,'B'),
abete:f('M0-48L20-20H10L28 6H14L34 34H-34L-14 6H-28L-10-20H-20Z')+f('M-6 34H6V48H-6Z'),
cipresso:f('M0-48C18-20 18 18 6 36H-6C-18 18-18-20 0-48Z')+l('M0 34V48',5),
albero:el(0,-14,34,32)+l('M0 14V48',8)+l('M0 10V-14M0 2L12-10M0-4L-12-16',3,'B'),
cuore:f(CUORE),
stella:f(stella(5,46,19)),
scintilla:f('M0-46C4-10 10-4 46 0C10 4 4 10 0 46C-4 10-10 4-46 0C-10-4-4-10 0-46Z'),
luna:f('M14-42C-18-40-38-16-34 10C-30 38 2 50 28 36C4 32-10 14-10-6S0-34 14-42Z'),
sole:el(0,0,20,20)+gira(12,l('M0-29V-43',5)),
fulmine:f('M10-48L-26 8H-4L-12 48L28-12H4Z'),
nuvola:f('M-28 24C-50 24-48-4-28-4C-28-28 4-34 12-14C34-22 50 0 38 14C34 22 28 24 22 24Z'),
goccia:f('M0-46C18-18 30-4 30 14C30 32 16 44 0 44S-30 32-30 14C-30-4-18-18 0-46Z')+l('M-16 14C-16 24-10 30-2 31',4,'B'),
fiocco:gira(6,l('M0 0V-44M0-28L-10-38M0-28L10-38M0-16L-7-23M0-16L7-23',4)),
onda:l('M-48-12C-36-28-24-28-12-12S12 4 24-12S42-24 48-16M-48 14C-36-2-24-2-12 14S12 30 24 14S42 2 48 10',6),
pesce:f('M-30 0C-10-28 22-26 40 0C22 26-10 28-30 0Z')+f('M-24 0L-48-20V20Z')+el(24,-5,4,4,0,'B')+l('M6-14C12-4 12 4 6 14',3,'B'),
conchiglia:f('M0 40C-14 40-12 30-18 24C-44 6-48-10-40-22C-34-34-22-30-20-38C-12-46-6-40 0-46C6-40 12-46 20-38C22-30 34-34 40-22C48-10 44 6 18 24C12 30 14 40 0 40Z')+l('M0 30V-34M-8 26L-24-26M8 26L24-26',3,'B'),
ancora:el(0,-36,9,9)+el(0,-36,4,4,0,'B')+l('M0-26V40M-16-14H16M-34 12C-32 32-16 40 0 40S32 32 34 12',7),
barca:f('M-44 18H44C36 38 26 42 0 42S-36 38-44 18Z')+f('M-4 10V-46C18-32 32-12 34 10Z')+f('M-12 10V-32C-26-20-32-6-34 10Z'),
montagna:f('M-48 36L-14-30L6 6L18-14L48 36Z')+f('M-14-30L-26-7L-16-12L-10-4L-2-9Z','B'),
colline:f('M-50 34C-36-6-10-10 4 18C16-8 38-4 50 34Z')+l('M-30 20C-20 4-8 6 0 24',3,'B'),
casa:f('M0-42L46-4H34V40H-34V-4H-46Z')+f('M-9 40V14H9V40Z','B'),
zampa:el(0,18,22,18)+el(-30,-6,9,13,-20)+el(-12,-26,9,14,-6)+el(12,-26,9,14,6)+el(30,-6,9,13,20),
gatto:f('M-34-40L-14-26H14L34-40C40-10 38 38 0 38S-40-10-34-40Z')+el(-13,2,4,6,0,'B')+el(13,2,4,6,0,'B')+l('M-5 16L0 20L5 16',3,'B'),
farfalla:f('M0-4C-14-44-48-42-44-16C-42 0-22 6-4 4C-34 10-34 42-16 38C-4 34 0 16 0 4C0 16 4 34 16 38C34 42 34 10 4 4C22 6 42 0 44-16C48-42 14-44 0-4Z')+l('M0-20V24',4,'B'),
rondine:f('M-48-20C-24-24-10-14-2-4C10-22 28-30 48-28C30-18 20-4 14 8L28 38L6 20L-10 40L-6 12C-16-4-30-14-48-20Z'),
ape:el(0,8,20,28)+l('M-18 2H18M-19 14H19M-14 25H14',5,'B')+el(-24,-16,11,20,-50)+el(24,-16,11,20,50),
gallo:f('M-6-30C-18-34-22-22-14-18C-24 0-40 0-48-14C-50 18-28 34-4 34C24 34 34 12 26-6C22-16 20-26 12-32L20-34C16-42 4-46-2-38Z')+el(8,-24,3,3,0,'B')+l('M-6 34V46M6 33V46',4),
forbici:el(-20,32,11,11)+el(20,32,11,11)+el(-20,32,5,5,0,'B')+el(20,32,5,5,0,'B')+f('M-15 23L14-46C22-40 20-30 16-22L-7 28Z')+f('M15 23L-14-46C-22-40-20-30-16-22L7 28Z')+el(0,0,3,3,0,'B'),
pettine:f('M-44-24H44V-6H-44Z')+[-40,-30,-20,-10,0,10,20,30,38].map(function(x){return f('M'+x+'-8h5V26h-5Z')}).join(''),
rossetto:f('M-14 0V-26L10-44V0Z')+f('M-18 4H14V44H-18Z')+l('M-18 16H14',4,'B'),
profumo:f('M-28-8H28V42H-28Z')+f('M-10-26H10V-10H-10Z')+f('M-16-42H16V-28H-16Z')+l('M-14 8H14M-14 20H6',4,'B'),
libro:f('M-46-28C-28-36-12-34 0-24C12-34 28-36 46-28V30C28 22 12 24 0 34C-12 24-28 22-46 30Z')+l('M0-22V32M-34-14C-26-17-18-16-10-12M10-12C18-16 26-17 34-14',3.5,'B'),
nota:el(-20,30,13,10,-20)+el(22,22,13,10,-20)+l('M-8 28V-32L34-40V20',5)+f('M-8-34L34-42V-28L-8-20Z'),
manubrio:f('M-46-18h10v36h-10ZM-34-28h12v56h-12ZM22-28h12v56h-12ZM36-18h10v36h-10Z')+l('M-22 0H22',9),
borsa:f('M-34-14H34L40 44H-40Z')+l('M-16-14C-16-50 16-50 16-14',6)+l('M-16-2V4M16-2V4',5,'B'),
diamante:f('M-28-34H28L46-8L0 42L-46-8Z')+l('M-44-8H44M-16-32L-14-8L0 38L14-8L16-32',3,'B'),
corona:f('M-44 28L-40-24L-18 0L0-36L18 0L40-24L44 28Z')+l('M-40 17H40',4,'B'),
bici:l('M-26 18L-10-14H16L26 18M-26 18H0L16-14M-10-14L0 18M-16-14H-4M16-14L12-26H22',4)+'<circle cx="-26" cy="18" r="19" fill="none" stroke="A" stroke-width="4"/><circle cx="26" cy="18" r="19" fill="none" stroke="A" stroke-width="4"/>',
auto:f('M-48 8C-46-4-34-6-28-8L-14-26H16L32-8C44-6 48 0 48 18H-48Z')+el(-26,20,11,11)+el(26,20,11,11)+el(-26,20,5,5,0,'B')+el(26,20,5,5,0,'B')+f('M-18-10L-10-20H0V-10ZM6-20H13L22-10H6Z','B'),
rombo:f('M0-46L32 0L0 46L-32 0Z')+f('M0-24L16 0L0 24L-16 0Z','B'),
cerchio:el(0,0,36,36)+el(0,0,22,22,0,'B')+el(0,0,10,10),
triangolo:f('M0-38L42 34H-42Z'),
arco:l('M-40 34V0C-40-54 40-54 40 0V34M-24 34V2C-24-30 24-30 24 2V34M-8 34V6C-8-8 8-8 8 6V34',7),
macchia:f('M-34-22C-20-50 22-46 36-20C50 6 34 24 18 38C-4 52-40 38-44 12C-46 0-40-10-34-22Z')
};
/* parole che chiamano un disegno (radici, già senza accenti) */
var PM={foglia:'fogli',ulivo:'uliv oliv olio frantoi',chicco:'chicc caffe torrefazion',tazza:'tazz cappuccin espress',cornetto:'cornett croissant brioche',pizza:'pizz',spiga:'spig gran forn farin',uva:'uva vigneto vite cantin enotec grappol',calice:'calic vino vini bicchier aperitiv',boccale:'birr boccal pub',posate:'posat forchett trattori ristorant osteri cucin',pane:'pane panin panetteri',gelato:'gelat',torta:'torta torte pasticcer dolci',fungo:'fungh tartuf',peperoncino:'peperonc piccant',limone:'limon',agrume:'aranc agrum pompelm mandarin',ciliegia:'cilieg',fragola:'fragol',pomodoro:'pomodor',fiore:'fior florea',margherita:'margherit',rosa:'rosa rose',tulipano:'tulipan',lavanda:'lavand provenza',girasole:'girasol',palma:'palm',monstera:'monster tropical giungl esotic',cactus:'cactus messic',abete:'abet bosc pino pini natal',cipresso:'cipress toscan',albero:'alber querc',cuore:'cuor cuoric',stella:'stell stelline',scintilla:'scintill brillantin glitter luccic',luna:'luna lune',sole:'sole soli solar',fulmine:'fulmin saett energi',nuvola:'nuvol',goccia:'gocc acqua lavanderi',fiocco:'neve fiocc',onda:'onda onde',pesce:'pesc',conchiglia:'conchigl spiaggi',ancora:'ancor',barca:'barc vela vele',montagna:'montagn mont',colline:'collin umbri campagn paesagg',casa:'casa case agriturism',zampa:'zamp cane cani veterinar toelett',gatto:'gatt',farfalla:'farfall',rondine:'rondin uccell',ape:'ape api miele',gallo:'gallo galli gallin',forbici:'forbic parrucchier barbier capell',pettine:'pettin',rossetto:'rossett trucc makeup',profumo:'profum',libro:'libr',nota:'music vinil note',manubrio:'palestr pesi fitness',borsa:'borsa borse abbigliament boutique shopping',diamante:'diamant gioiell',corona:'coron regal',bici:'bici ciclist',auto:'auto macchin officin autolavaggi',rombo:'romb',cerchio:'cerch',triangolo:'triangol',arco:'archi arco arcobalen',macchia:'macchi astratt'};
var NOMI={ulivo:'rami d’ulivo',chicco:'chicchi di caffè',tazza:'tazzine',cornetto:'cornetti',pizza:'spicchi di pizza',spiga:'spighe',uva:'grappoli d’uva',calice:'calici',boccale:'boccali',posate:'posate',pane:'pagnotte',gelato:'gelati',torta:'fette di torta',fungo:'funghi',peperoncino:'peperoncini',limone:'limoni',agrume:'agrumi',ciliegia:'ciliegie',fragola:'fragole',pomodoro:'pomodori',fiore:'fiori',margherita:'margherite',rosa:'rose',tulipano:'tulipani',lavanda:'lavanda',girasole:'girasoli',palma:'palme',monstera:'foglie tropicali',cactus:'cactus',abete:'abeti',cipresso:'cipressi',albero:'alberi',cuore:'cuori',stella:'stelle',scintilla:'scintille',luna:'lune',sole:'soli',fulmine:'fulmini',nuvola:'nuvole',goccia:'gocce',fiocco:'fiocchi di neve',onda:'onde',pesce:'pesci',conchiglia:'conchiglie',ancora:'ancore',barca:'barche',montagna:'montagne',colline:'colline',casa:'casette',zampa:'zampe',gatto:'gatti',farfalla:'farfalle',rondine:'rondini',ape:'api',gallo:'galli',forbici:'forbici',pettine:'pettini',rossetto:'rossetti',profumo:'profumi',libro:'libri',nota:'note musicali',manubrio:'manubri',borsa:'borse',diamante:'diamanti',corona:'corone',bici:'biciclette',auto:'auto',rombo:'rombi',cerchio:'cerchi',triangolo:'triangoli',arco:'archi',macchia:'forme astratte',foglia:'foglie'};
/* colori: radice -> valore */
var COL={nero:'#14120f',ner:'#14120f',bianc:'#fbf8f2',ross:'#b3231f',bordeaux:'#4a1420',bordo_:'#4a1420',granat:'#5e1224',amarant:'#8a1538',ros:'#e9a6b3',fucsi:'#d6257a',magent:'#c2186b',salmon:'#f0967d',corall:'#f0664f',arancion:'#e0701c',pesc_:'#f6b48f',albicocc:'#f2a65e',terracott:'#b4532f',cotto:'#9c4a2c',mattone:'#93391f',giall:'#f2c02e',senap:'#c8961e',ocra:'#c1892f',crem:'#f5ead3',panna:'#f7efe0',avori:'#f6f0e0',beige:'#dcc8a5',sabbi:'#d9c199',tortor:'#a2917d',marron:'#4d2f1e',cioccolat:'#3a2016',nocciol:'#9a6b42',verd:'#1f5a3a',salvi:'#8fa283',oliva:'#5b6130',smerald:'#0c6b50',mentin:'#a9dcc3',menta:'#a9dcc3',lime:'#b6d334',petrol:'#0f4450',ottani:'#0e5561',turches:'#1aa9a3',tiffany:'#81d2cb',azzurr:'#6db3dc',celest:'#a5d2ea',blu:'#14305e',navy:'#0f1d3d',indac:'#312a70',viol:'#5a2f8a',lill:'#c3a5dc',lavand_:'#a792cf',vinacci:'#4c1030',prugn:'#421a3a',grigi:'#6f7377',antracit:'#26292e',ardesi:'#333b44'};
var MET={oro:'#d8b56a',dorat:'#d8b56a',argent:'#cfd4d8',rame:'#c47e55',ramat:'#c47e55',bronz:'#a97843'};
var NC={bianc:'bianco',ross:'rosso',ros:'rosa',granat:'granata',amarant:'amaranto',fucsi:'fucsia',magent:'magenta',corall:'corallo',arancion:'arancione',albicocc:'albicocca',terracott:'terracotta',giall:'giallo',senap:'senape',crem:'crema',avori:'avorio',sabbi:'sabbia',tortor:'tortora',cioccolat:'cioccolato',nocciol:'nocciola',verd:'verde',salvi:'salvia',oliva:'verde oliva',smerald:'smeraldo',mentin:'menta',petrol:'petrolio',ottani:'ottanio',turches:'turchese',azzurr:'azzurro',celest:'celeste',navy:'blu navy',indac:'indaco',viol:'viola',lill:'lilla',lavand_:'lavanda',vinacci:'vinaccia',prugn:'prugna',grigi:'grigio',antracit:'antracite',ardesi:'ardesia',pesc_:'pesca',dorat:'oro',argent:'argento',ramat:'rame',bronz:'bronzo'};
function nomeCol(v){var k=Object.keys(COL).concat(Object.keys(MET)).filter(function(k){return(COL[k]||MET[k])===v})[0];return k?NC[k]||k:'scelto da te'}
/* scelte possibili, usate anche per controllare i dati che arrivano da un link */
var V={sfondo:['velluto','sfumato','piatto','carta','legno','marmo','metallo','righe','quadretti','raggi','colline','terrazzo','pois','notte'],
disp:['sparso','angolo','grande','bordo','trama','fascia','niente'],
font:['elegante','classico','moderno','forte','retro','mano'],
forma:['cerchio','quadrato','esagono','cuore','stella','fiore','sigillo','foglia','goccia'],
cornice:['filo','doppia','tratto','angoli','nessuna'],
posa:['classica','centrata','insegna']};
var BASE={c1:'#3a2520',c2:'#d8bc7e',sfondo:'velluto',motivo:'chicco',disp:'angolo',font:'elegante',forma:'cerchio',cornice:'filo',posa:'classica',forza:2,misura:2,dentro:'iniziale',seme:7};
var FONT={elegante:'italic 400 VAR "Bodoni Moda",Didot,Georgia,serif',classico:'600 VAR "Cormorant Garamond",Garamond,Georgia,serif',moderno:'700 VAR "Syne","Helvetica Neue",Arial,sans-serif',forte:'400 VAR "Anton",Impact,"Arial Narrow",sans-serif',retro:'400 VAR "Shrikhand","Cooper Black",Georgia,serif',mano:'700 VAR "Caveat","Bradley Hand",cursive'};
var SCALA={elegante:1,classico:1.12,moderno:.9,forte:1.05,retro:.98,mano:1.3};
function pulisci(g){var r={};g=g&&typeof g==='object'?g:{};
 ['c1','c2'].forEach(function(k){r[k]=/^#[0-9a-f]{6}$/i.test(g[k])?String(g[k]).toLowerCase():BASE[k]});
 Object.keys(V).forEach(function(k){r[k]=V[k].indexOf(g[k])>=0?g[k]:BASE[k]});
 r.motivo=Object.prototype.hasOwnProperty.call(M,g.motivo)?g.motivo:BASE.motivo;
 r.forza=[1,2,3].indexOf(+g.forza)>=0?+g.forza:2;r.misura=[1,2,3].indexOf(+g.misura)>=0?+g.misura:2;
 r.dentro=g.dentro==='disegno'?'disegno':'iniziale';r.seme=(Number.isFinite(+g.seme)?+g.seme:7)>>>0;return r}
/* ---------- disegno dello sfondo ---------- */
function pezzo(m,x,y,k,r,a,b,o){return'<g transform="translate('+x.toFixed(1)+' '+y.toFixed(1)+') rotate('+r.toFixed(0)+') scale('+k.toFixed(3)+')"'+(o?' opacity="'+o+'"':'')+'>'+M[m].replace(/"A"/g,'"'+a+'"').replace(/"B"/g,'"'+b+'"')+'</g>'}
function fondo(g){var R=caso(g.seme),W=400,H=300,a=g.c1,s='',chiaro=sfondoChiaro(a),c=leggibile(g.c2,a,1.25),i,x,y;
 var su=mescola(a,'#ffffff',chiaro?.35:schiarita(a)),giu=mescola(a,'#000000',chiaro?.1:.4),tono=mescola(a,g.c2,.28),id='g'+impronta(JSON.stringify(g)).toString(36);
 function rett(q){return'<rect width="400" height="300" fill="'+q+'"/>'}
 s+=rett(a);
 if(g.sfondo==='velluto')s+='<defs><radialGradient id="'+id+'" cx="'+(R()*.5).toFixed(2)+'" cy="0" r="1.15"><stop offset="0" stop-color="'+su+'"/><stop offset=".5" stop-color="'+a+'"/><stop offset="1" stop-color="'+giu+'"/></radialGradient></defs>'+rett('url(#'+id+')');
 if(g.sfondo==='sfumato')s+='<defs><linearGradient id="'+id+'" gradientTransform="rotate('+(20+R()*60).toFixed(0)+')"><stop offset="0" stop-color="'+su+'"/><stop offset="1" stop-color="'+mescola(a,g.c2,.22)+'"/></linearGradient></defs>'+rett('url(#'+id+')');
 if(g.sfondo==='carta')for(i=0;i<260;i++)s+='<circle cx="'+(R()*W).toFixed(0)+'" cy="'+(R()*H).toFixed(0)+'" r="'+(R()*1.1+.2).toFixed(1)+'" fill="'+(R()<.5?su:giu)+'" opacity=".5"/>';
 if(g.sfondo==='legno')for(y=-20;y<330;y+=9+R()*9){var z=R()*14-7;s+='<path d="M0 '+y.toFixed(0)+'C100 '+(y+z).toFixed(0)+' 250 '+(y-z*1.6).toFixed(0)+' 400 '+(y+z*.6).toFixed(0)+'" fill="none" stroke="'+(R()<.6?giu:su)+'" stroke-width="'+(R()*2.6+.5).toFixed(1)+'" opacity=".45"/>'}
 if(g.sfondo==='marmo')for(i=0;i<9;i++){x=R()*W;y=-10;var d='M'+x.toFixed(0)+' '+y;while(y<310){x+=R()*70-22;y+=18+R()*34;d+='L'+x.toFixed(0)+' '+y.toFixed(0)}s+='<path d="'+d+'" fill="none" stroke="'+(i%3?tono:c)+'" stroke-width="'+(R()*2+.4).toFixed(1)+'" opacity="'+(R()*.4+.2).toFixed(2)+'" stroke-linejoin="round"/>'}
 if(g.sfondo==='metallo'){s+='<defs><linearGradient id="'+id+'" x2="1" y2=".4"><stop offset="0" stop-color="'+giu+'"/><stop offset=".3" stop-color="'+su+'"/><stop offset=".5" stop-color="'+a+'"/><stop offset=".75" stop-color="'+su+'"/><stop offset="1" stop-color="'+giu+'"/></linearGradient></defs>'+rett('url(#'+id+')');for(y=0;y<300;y+=2.5)s+='<path d="M0 '+y+'H400" stroke="'+(R()<.5?su:giu)+'" stroke-width=".6" opacity=".3"/>'}
 if(g.sfondo==='righe'){var o=R()<.5,p=14+R()*16;s+='<g transform="rotate('+(o?0:45)+' 200 150)">';for(x=-150;x<560;x+=p*2)s+='<rect x="'+x.toFixed(1)+'" y="-150" width="'+p.toFixed(1)+'" height="620" fill="'+tono+'" opacity=".5"/>';s+='</g>'}
 if(g.sfondo==='quadretti'){p=22+R()*10;for(x=0;x<W;x+=p*2)s+='<rect x="'+x.toFixed(1)+'" width="'+p.toFixed(1)+'" height="300" fill="'+tono+'" opacity=".45"/>';for(y=0;y<H;y+=p*2)s+='<rect y="'+y.toFixed(1)+'" height="'+p.toFixed(1)+'" width="400" fill="'+tono+'" opacity=".45"/>'}
 if(g.sfondo==='raggi'){x=R()<.5?R()*120:280+R()*120;y=R()<.5?300:0;for(i=0;i<36;i+=2){var q=i*10*Math.PI/180,w=q+Math.PI/18;s+='<path d="M'+x.toFixed(0)+' '+y+'L'+(x+Math.cos(q)*700).toFixed(0)+' '+(y+Math.sin(q)*700).toFixed(0)+'L'+(x+Math.cos(w)*700).toFixed(0)+' '+(y+Math.sin(w)*700).toFixed(0)+'Z" fill="'+tono+'" opacity=".5"/>'}}
 if(g.sfondo==='colline')for(i=0;i<4;i++){y=140+i*42;s+='<path d="M0 '+(y+R()*30).toFixed(0)+'C'+(60+R()*60).toFixed(0)+' '+(y-40-R()*30).toFixed(0)+' '+(150+R()*40).toFixed(0)+' '+(y+50).toFixed(0)+' 240 '+(y+R()*20).toFixed(0)+'S360 '+(y-30-R()*30).toFixed(0)+' 400 '+(y+R()*30).toFixed(0)+'V300H0Z" fill="'+mescola(a,g.c2,.06+i*.05)+'"/>'}
 if(g.sfondo==='terrazzo')for(i=0;i<70;i++){x=R()*W;y=R()*H;var n=4+Math.floor(R()*3),t='';for(var j=0;j<n;j++){var u=j/n*6.283+R()*.6,v=4+R()*9;t+=(j?'L':'M')+(x+Math.cos(u)*v).toFixed(0)+' '+(y+Math.sin(u)*v).toFixed(0)}s+='<path d="'+t+'Z" fill="'+[tono,su,c,giu][Math.floor(R()*4)]+'" opacity=".5"/>'}
 if(g.sfondo==='pois'){p=24+R()*10;j=0;for(y=0;y<H+p;y+=p*.86,j++)for(x=j%2?p/2:0;x<W+p;x+=p)s+='<circle cx="'+x.toFixed(1)+'" cy="'+y.toFixed(1)+'" r="'+(p*.17).toFixed(1)+'" fill="'+tono+'" opacity=".8"/>'}
 if(g.sfondo==='notte'){s+='<defs><linearGradient id="'+id+'" x2="0" y2="1"><stop offset="0" stop-color="'+giu+'"/><stop offset="1" stop-color="'+su+'"/></linearGradient></defs>'+rett('url(#'+id+')');for(i=0;i<90;i++)s+='<circle cx="'+(R()*W).toFixed(0)+'" cy="'+(R()*H).toFixed(0)+'" r="'+(Math.pow(R(),3)*2.2+.4).toFixed(1)+'" fill="'+c+'" opacity="'+(R()*.7+.25).toFixed(2)+'"/>'}
 /* disegni sopra lo sfondo */
 var m=g.motivo,F=[0,.13,.24,.4][g.forza]*Math.max(1,Math.min(2.4,3.2/contrasto(c,a))),K=[0,.72,1,1.4][g.misura],b=a;
 function met(x,y,k,r,o){s+=pezzo(m,x,y,k,r,c,b,Math.min(.95,o||F).toFixed(2))}
 if(g.disp==='sparso'){var pt=[],giri=0,dist=62*K;while(pt.length<60&&giri++<900){x=R()*W;y=R()*H;if(pt.every(function(q){return Math.hypot(q[0]-x,q[1]-y)>dist})){pt.push([x,y]);met(x,y,(.36+R()*.2)*K,R()*360)}}}
 if(g.disp==='trama'){p=56*K;j=0;var gr=R()*50-25;for(y=p*.2;y<H+p;y+=p*.82,j++)for(x=j%2?p/2:0;x<W+p;x+=p)met(x,y,.36*K,j%2?gr:-gr)}
 if(g.disp==='grande')met(R()<.5?70+R()*50:290+R()*50,120+R()*90,(2.5+R()*.7)*Math.sqrt(K),R()*50-25,F*.95);
 if(g.disp==='angolo'){var sx=R()<.5,gi=R()<.65,cx=sx?0:W,cy=gi?H:0;for(i=0;i<7;i++){var an=(R()*90)*Math.PI/180,ra=20+i*22+R()*18;met(cx+(sx?1:-1)*Math.cos(an)*ra,cy+(gi?-1:1)*Math.sin(an)*ra,(1.35-i*.12)*K,R()*360,F*(1.25-i*.09))}for(i=0;i<3;i++)met((sx?W:0)+(sx?-1:1)*(10+R()*70),(gi?0:H)+(gi?1:-1)*(R()*46),(.4+R()*.35)*K,R()*360)}
 if(g.disp==='bordo'){p=40*K;for(x=p/2;x<W;x+=p){met(x,8,.38*K,R()*40-20,F*1.6);met(x,H-8,.38*K,180+R()*40-20,F*1.6)}for(y=p;y<H-p/2;y+=p){met(6,y,.38*K,90,F*1.6);met(W-6,y,.38*K,-90,F*1.6)}}
 if(g.disp==='fascia'){var in_=R()*24-12;s+='<g transform="rotate('+in_.toFixed(0)+' 200 150)">';y=60+R()*170;for(x=-40,i=0;x<460;x+=52*K,i++)met(x,y+(i%2?10:-10)*K,.6*K,R()*50-25,F*1.3);s+='</g>'}
 return'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 300" preserveAspectRatio="xMidYMid slice">'+s+'</svg>'}
/* ---------- timbri ---------- */
var FORME={cerchio:'<circle r="46"/>',quadrato:'<rect x="-43" y="-43" width="86" height="86" rx="20"/>',esagono:'<path d="M0-48L42-24V24L0 48L-42 24V-24Z" stroke-linejoin="round"/>',cuore:'<path d="'+CUORE+'" transform="scale(1.14)"/>',stella:'<path d="'+stella(5,50,28)+'" stroke-linejoin="round"/>',fiore:'<path d="'+(function(){var d='';for(var i=0;i<=80;i++){var a=i/80*6.2832,r=41+7*Math.cos(6*a);d+=(i?'L':'M')+(Math.cos(a)*r).toFixed(1)+' '+(Math.sin(a)*r).toFixed(1)}return d+'Z'})()+'"/>',sigillo:'<path d="'+stella(18,48,42)+'" stroke-linejoin="round"/>',foglia:'<path d="M-42-42H8C30-42 42-30 42-8V42H-8C-30 42-42 30-42 8Z"/>',goccia:'<path d="M0-49C20-24 38-8 38 12C38 34 20 46 0 46S-38 34-38 12C-38-8-20-24 0-49Z"/>'};
function timbro(g,on,testo,tappa){var c=leggibile(g.c2,g.c1,on?1.25:3),scuro=leggibile(g.c1,c,4.5),orlo=contrasto(c,g.c1)<3?leggibile(c,g.c1,3.2):mescola(c,'#ffffff',.5),forma=FORME[g.forma];
 if(!on)return'<svg viewBox="-54 -54 108 108" aria-hidden="true"><g fill="'+c+'" fill-opacity=".08" stroke="'+c+'" stroke-opacity="'+(tappa?1:.6)+'" stroke-width="3"'+(tappa?' stroke-dasharray="8 6"':'')+'>'+forma+'</g>'+(tappa?'<g transform="scale(.42)" opacity=".9">'+M.stella.replace(/"A"/g,'"'+c+'"')+'</g>':'')+'</svg>';
 return'<svg viewBox="-54 -54 108 108" aria-hidden="true"><g fill="'+mescola(c,'#000000',.35)+'" transform="translate(0 4)">'+forma+'</g><g fill="'+c+'" stroke="'+orlo+'" stroke-width="2.5">'+forma+'</g>'+(g.dentro==='disegno'?'<g transform="scale(.56)">'+M[g.motivo].replace(/"A"/g,'"'+scuro+'"').replace(/"B"/g,'"'+c+'"')+'</g>':'<text text-anchor="middle" y="17" fill="'+scuro+'" style="font:'+FONT[g.font].replace('VAR','48px').replace(/"/g,"'")+'">'+testo+'</text>')+'</svg>'}
/* applica la grafica a una .card che contiene .sfondo */
function sfondoChiaro(a){return luce(a)>=.35||contrasto('#ffffff',a)<=5&&luce(a)>.18}
function schiarita(a){return contrasto('#ffffff',mescola(a,'#ffffff',.16))<4.5?.03:.16}
/* i toni che lo sfondo può raggiungere: le scritte devono leggersi su tutti */
function toni(g){var a=g.c1,ch=sfondoChiaro(a),t=[a];if(/velluto|sfumato|metallo|notte/.test(g.sfondo))t.push(mescola(a,'#ffffff',ch?.35:schiarita(a)),mescola(a,'#000000',ch?.1:.4));if(/colline|sfumato|righe|quadretti|raggi/.test(g.sfondo))t.push(mescola(a,g.c2,.2));return t}
function scritta(c,g,min){return toni(g).reduce(function(x,s){return leggibile(x,s,min,sfondoChiaro(g.c1)?'#000000':'#ffffff')},c)}
function vesti(card,g0){var g=pulisci(g0),st=card.style;
 st.setProperty('--c1',g.c1);st.setProperty('--c2',g.c2);st.setProperty('--acc',scritta(g.c2,g,4.5));st.setProperty('--tx',scritta(sfondoChiaro(g.c1)?'#1c1714':'#ffffff',g,4.5));
 st.setProperty('--fnome',FONT[g.font].replace('VAR','calc(var(--gn,26px)*'+SCALA[g.font]+')/1.12'));
 card.dataset.cornice=g.cornice;card.dataset.posa=g.posa;card.dataset.font=g.font;
 card.querySelector('.sfondo').innerHTML=fondo(g);return g}
var CSS='.gcard{--gn:26px;position:relative;isolation:isolate;border-radius:22px;padding:22px;overflow:hidden;color:var(--tx);background:var(--c1);box-shadow:0 26px 50px -12px rgba(20,14,10,.45)}\n.gcard .sfondo{position:absolute;inset:0;z-index:-1}.gcard .sfondo svg{width:100%;height:100%;display:block}\n.gcard::after{content:"";position:absolute;inset:9px;border:1px solid var(--acc);border-radius:15px;pointer-events:none;opacity:.55}\n.gcard[data-cornice=nessuna]::after{display:none}\n.gcard[data-cornice=doppia]::after{border:4px double var(--acc);opacity:.75}\n.gcard[data-cornice=tratto]::after{border:2px dashed var(--acc);opacity:.6}\n.gcard[data-cornice=angoli]::after{border:0;border-radius:0;opacity:.9;--k:linear-gradient(var(--acc),var(--acc));background:var(--k) 0 0/22px 2px,var(--k) 0 0/2px 22px,var(--k) 100% 0/22px 2px,var(--k) 100% 0/2px 22px,var(--k) 0 100%/22px 2px,var(--k) 0 100%/2px 22px,var(--k) 100% 100%/22px 2px,var(--k) 100% 100%/2px 22px;background-repeat:no-repeat}\n.gcard .galto{display:flex;justify-content:space-between;align-items:center;gap:14px}\n.gcard .glogo{width:46px;height:46px;flex:none;border-radius:12px;display:grid;place-items:center;overflow:hidden;color:var(--acc);font:var(--fnome)}\n.gcard .glogo img{width:100%;height:100%;object-fit:contain}\n.gcard .gnome{font:var(--fnome);color:var(--acc);text-align:right;overflow-wrap:anywhere;text-wrap:balance}\n.gcard[data-font=forte] .gnome{text-transform:uppercase;letter-spacing:.02em}\n.gcard[data-posa=centrata] .galto{flex-direction:column;gap:4px}.gcard[data-posa=centrata] .gnome,.gcard[data-posa=centrata] .gstato{text-align:center}\n.gcard[data-posa=insegna]{--gn:36px}.gcard[data-posa=insegna] .galto{flex-direction:row-reverse;align-items:flex-start}.gcard[data-posa=insegna] .gnome{text-align:left}\n.gcard .gtimbri{display:grid;gap:8px;margin:20px 0 10px}.gcard .gtimbri span{display:block;line-height:0}.gcard .gtimbri svg{width:100%;height:auto;overflow:visible}\n.gcard .gtimbri .nuovo svg{animation:gpop .5s cubic-bezier(.34,1.56,.64,1)}@keyframes gpop{0%{transform:scale(.2)}100%{transform:scale(1)}}\n.gcard .gstato{font-size:15px;line-height:1.4}.gcard .gstato b{color:var(--acc)}\n.gcard .gbasso{display:flex;justify-content:space-between;align-items:end;margin-top:12px;font-size:13px}.gcard .gbasso b{display:block;font-size:16px;font-weight:600}\n@media(prefers-reduced-motion:reduce){.gcard *{animation:none!important}}';
function facce(base){return[['Bodoni Moda','bodoni','400','italic'],['Cormorant Garamond','cormorant','600','normal'],['Syne','syne','700','normal'],['Anton','anton','400','normal'],['Shrikhand','shrikhand','400','normal'],['Caveat','caveat','700','normal'],['Hanken Grotesk','hanken','400 700','normal']].map(function(x){return'@font-face{font-family:"'+x[0]+'";src:url('+base+x[1]+'.woff2) format("woff2");font-weight:'+x[2]+';font-style:'+x[3]+';font-display:swap}'}).join('')}
function sicuro(t){return String(t).replace(/[&<>"']/g,function(c){return'&#'+c.charCodeAt(0)+';'})}
/* disegna tutta la parte alta della card: nome, logo, timbri. d = {nome, logo, n, timbri, nuovo} */
function monta(card,g0,d){var g=pulisci(g0),ini=sicuro((d.nome.trim()||'A').charAt(0).toUpperCase()),h='',i;
 for(i=1;i<=d.n;i++)h+='<span'+(d.nuovo&&i===d.timbri?' class="nuovo"':'')+'>'+timbro(g,i<=d.timbri,ini,i===d.n)+'</span>';
 card.classList.add('gcard');
 card.querySelector('.gnome').textContent=d.nome.trim()||'La tua attività';
 var lg=card.querySelector('.glogo');lg.textContent='';
 if(d.logo){var im=new Image();im.alt='';im.src=d.logo;lg.appendChild(im)}else if(g.dentro==='disegno'){lg.innerHTML='<svg viewBox="-54 -54 108 108" width="40" height="40">'+M[g.motivo].replace(/"A"/g,'"'+leggibile(g.c2,g.c1,3)+'"').replace(/"B"/g,'"'+g.c1+'"')+'</svg>'}else lg.innerHTML=ini;
 var t=card.querySelector('.gtimbri');t.style.gridTemplateColumns='repeat('+(d.n<=6?d.n:Math.ceil(d.n/2))+',1fr)';t.innerHTML=h;
 return vesti(card,g)}
/* ---------- capire le parole ---------- */
function piano(t){return t.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[’'`]/g,' ').replace(/[^a-z0-9#., ]/g,' ')}
var UMORI={
elegant:{font:['elegante','classico'],sfondo:['velluto','marmo'],cornice:['filo','doppia'],posa:['classica','centrata'],forza:[1,2],n:'elegante'},
lusso:{c:[['#14120f','#d8b56a'],['#0f1d3d','#d8b56a'],['#14342b','#d8b56a']],font:['elegante','classico'],sfondo:['velluto','marmo'],cornice:['doppia','angoli'],posa:['centrata'],forza:[1],n:'di lusso'},
raffinat:'elegant',chic:'elegant',classic:{font:['classico'],sfondo:['velluto','carta'],cornice:['doppia'],posa:['centrata'],n:'classica'},
modern:{font:['moderno'],sfondo:['sfumato','piatto'],cornice:['nessuna'],posa:['insegna'],forma:['quadrato','esagono','cerchio'],disp:['grande'],n:'moderna'},
giovan:'modern',tecnologic:'modern',
minimal:{font:['moderno','classico'],sfondo:['piatto'],cornice:['nessuna'],disp:['niente','grande'],forza:[1],n:'essenziale'},
semplic:'minimal',pulit:'minimal',essenzial:'minimal',sobri:'minimal',
allegr:{c:[['#f0664f','#fff3d6'],['#f2c02e','#b3231f'],['#1aa9a3','#fff1c9'],['#d6257a','#ffe08a']],font:['retro','mano'],sfondo:['pois','raggi','terrazzo'],cornice:['nessuna','tratto'],disp:['sparso'],forza:[2,3],forma:['fiore','stella','cuore'],n:'allegra'},
colorat:'allegr',divertent:'allegr',simpatic:'allegr',bambin:'allegr',vivac:'allegr',festos:'allegr',
vintage:{c:[['#f5ead3','#93391f'],['#0f4450','#f6b48f'],['#93391f','#f5ead3'],['#c1892f','#3a2016']],font:['retro','forte'],sfondo:['raggi','righe'],cornice:['doppia','angoli'],posa:['centrata'],forma:['sigillo'],n:'in stile vintage'},
retro:'vintage',antic:'vintage',
rustic:{c:[['#4d2f1e','#f5ead3'],['#5b6130','#f5ead3'],['#dcc8a5','#4d2f1e']],font:['mano','classico'],sfondo:['legno','carta'],cornice:['tratto'],n:'rustica'},
artigianal:'rustic',casarecci:'rustic',natural:{c:[['#1f5a3a','#f5ead3'],['#8fa283','#24361f'],['#f5ead3','#5b6130']],font:['classico'],sfondo:['carta','colline'],cornice:['nessuna','filo'],m:['foglia','ulivo'],n:'naturale'},
romantic:{c:[['#f3d3d6','#8a1538'],['#5e1224','#f3c9c9'],['#f7efe0','#c2657a']],font:['mano','elegante'],sfondo:['velluto','sfumato'],m:['rosa','cuore','fiore'],forma:['cuore','fiore'],n:'romantica'},
dolce:'romantic',delicat:'romantic',femminil:'romantic',
mare:{c:[['#0f4450','#f2d9a0'],['#a5d2ea','#14305e'],['#1aa9a3','#fff3d6']],font:['mano','classico'],sfondo:['colline','sfumato'],m:['onda','conchiglia','barca','pesce'],n:'di mare'},
marin:'mare',estat:{c:[['#f2c02e','#c2186b'],['#1aa9a3','#ffe08a'],['#f0664f','#fff3d6']],font:['retro','mano'],sfondo:['raggi','sfumato'],m:['sole','limone','palma'],n:'estiva'},estiv:'estat',
primaver:{c:[['#a9dcc3','#a3325e'],['#f3d3d6','#1f5a3a'],['#c3a5dc','#3a1d5c']],font:['mano','classico'],sfondo:['sfumato','pois'],m:['fiore','tulipano','farfalla'],n:'primaverile'},
autunn:{c:[['#7a2f12','#f2c02e'],['#4d2f1e','#e0701c'],['#c1892f','#421a10']],font:['classico'],sfondo:['velluto','legno'],m:['foglia','fungo','uva'],n:'autunnale'},
invern:{c:[['#14305e','#e8f1f7'],['#dfeaf1','#14305e']],font:['classico','elegante'],sfondo:['notte','sfumato'],m:['fiocco','abete'],n:'invernale'},
natal:{c:[['#6d1118','#e8cf8f'],['#123a2a','#e8cf8f']],font:['elegante','retro'],sfondo:['notte','velluto'],m:['abete','fiocco','stella'],forma:['stella'],n:'natalizia'},
notturn:{c:[['#0f1d3d','#f0d999'],['#14120f','#cfd4d8']],sfondo:['notte'],m:['luna','stella'],n:'notturna'},notte:'notturn',
esotic:{c:[['#0c4a38','#f2c02e'],['#0c6b50','#f6b48f']],font:['retro','moderno'],sfondo:['sfumato','piatto'],m:['monstera','palma'],disp:['angolo','bordo'],forza:[3],n:'tropicale'},tropical:'esotic',
aggressiv:{c:[['#14120f','#e0301e'],['#14120f','#f2c02e']],font:['forte'],sfondo:['metallo','righe'],cornice:['nessuna'],posa:['insegna'],forma:['esagono','quadrato'],n:'grintosa'},grintos:'aggressiv',sportiv:'aggressiv',industrial:'aggressiv',rock:'aggressiv'};
Object.keys(UMORI).forEach(function(k){if(typeof UMORI[k]==='string')UMORI[k]=UMORI[UMORI[k]]});
var PS={velluto:'vellut',sfumato:'sfumat sfumatur gradient',piatto:'tinta unita uniform piatt',carta:'carta cartoncin pergamen',legno:'legn',marmo:'marm',metallo:'metall acciai',righe:'righ striat strisc',quadretti:'quadrett tovagli scacch',raggi:'ragg',colline:'colline_',terrazzo:'terrazz coriandol grani',pois:'pois puntin pallin',notte:'stellat'};
var PF={elegante:'corsiv',classico:'graziat',moderno:'geometric linear',forte:'grassett maiuscol stampatell',retro:'bombat',mano:'mano calligraf manoscritt'};
var PC={doppia:'doppi',tratto:'tratteggiat cucitur',angoli:'angolett'};
var PO={centrata:'centrat',insegna:'insegn'};
var PD={sparso:'sparsi sparse sparso sparpagliat dappertutto ovunque',angolo:'angol',grande:'gigant',trama:'trama pattern ripetut fitt',fascia:'fascia nastro striscia'};
var VUOTE=(' il lo la i gli le un uno una di da in su con per tra fra e ed o a al allo alla ai agli alle del dello della dei degli delle nel nella nei nelle sul sulla sui sulle che si non mi ci vi ti me te mia mio miei mie nostra nostro nostri tuo tua sua suo loro questo questa questi queste quello quella come anche ma se cosi molto tanto poco tutto tutta tutti tutte ancora sia sono sei essere avere ho hai ha abbiamo voglio vorrei vogliamo vorremmo fai fammi fare metti mettimi mettici mettere metterei usa usare aggiungi aggiungere rendi rendila rendilo crea creami disegna disegnami prova provare puoi puo potresti possibile card carta_ tessera fidelity grafica disegno disegni disegnino disegnini immagine immagini colore colori sfondo base timbro timbri bollini scritta scritte nome testo carattere font lettere bordo bordi cornice dettagli stile stili tipo forma forme effetto aspetto tema motivo motivi decorazione decorazioni dentro sopra sotto lato lati basso alto centro destra sinistra piu meno piccolo piccola piccoli piccole grande grandi scuro scura scuri scure chiaro chiara chiari chiare pastello acceso accesa accesi forte caldo calda freddo fredda bello bella belli belle bellissima carino carina grazie ciao buongiorno perfetto perfetta ok va bene no nuova nuovo cambia cambiare cambiami altra altro altri altre diversa diverso diversi versione senza togli togliere leva levare elimina rimuovi via solo invece mix poi magari qualche qualcosa bar caffe locale negozio attivita azienda studio salone centro posto ristorante pizzeria sfondi tanti tante pochi poche ogni lettera iniziale logo tono toni tinta sfumature leggero leggera leggeri delicati angoli tradizionale umbro umbra perugia italiano italiana sembri sembra deve faccia ricordi ricordare atmosfera sapore vetrina sorprendimi indietro annulla torna mezzo po pò oppure uguale stesso stessa quasi abbastanza vera vero unita color rami ramo spicchi rametti piace piacciono piacerebbe abbia avesse ci sia sembrare tutto tipica tipico nostre ricorda dare idea ').split(' ');
var VUOTO={};VUOTE.forEach(function(p){if(p)VUOTO[p]=1});
function cerca(mappa,p){var tr=null,lun=0;Object.keys(mappa).forEach(function(k){mappa[k].split(' ').forEach(function(r){r=r.replace(/_$/,'');if(p.indexOf(r)===0&&r.length>lun&&(r.length>3||p.length<=r.length+1)){tr=k;lun=r.length}})});return tr}
function colore(p){if(/^#[0-9a-f]{6}$/.test(p))return{v:p};var tr=null;Object.keys(MET).forEach(function(k){if(p.indexOf(k)===0&&(k!=='oro'||p==='oro'))tr={v:MET[k],met:1}});if(tr)return tr;
 if(/^ros(a|e|ata|ate|ato|ati)$/.test(p))return{v:COL.ros,rosa:p==='rose'||p==='rosa'};
 var lun=0;Object.keys(COL).forEach(function(k){var r=k.replace(/_$/,'');if(k==='ros'||k==='ner'||k==='pesc_'||k==='lavand_'||k==='bordo_')return;if(p.indexOf(r)===0&&r.length>lun&&p.length<=r.length+3){tr={v:COL[k]};lun=r.length}});if(/^ner[oaie]$/.test(p))tr={v:COL.nero};if(p==='pesca')tr={v:COL.pesc_};return tr}
function vicini(a,b){a=rgb(a);b=rgb(b);return Math.abs(a[0]-b[0])+Math.abs(a[1]-b[1])+Math.abs(a[2]-b[2])<170}
function scegli(R,a){return a[Math.floor(R()*a.length)]}
function compagno(R,c){var chiaro=luce(c)>.35;return chiaro?scegli(R,[mescola(c,'#1a0f0a',.82),'#4a1420','#14305e','#1f4030']):scegli(R,['#e6cf9a','#f5ead3','#f3c9b8','#d9e3c4','#f2c96b'])}
function interpreta(testo,g0){
 var g=pulisci(g0),prima=JSON.stringify(g),R=caso((g.seme*31+impronta(testo)+Math.floor(Math.random()*1e9))>>>0),t=piano(testo),w=t.replace(/[.,]/g,' , ').split(/\s+/).filter(Boolean),fatto=[],ignote=[],usati={},no=false,target=null,cUsati={},disSet=false,colSet=false,fino=-1,i,p;
 if(/\b(torna indietro|indietro|annulla|come prima)\b/.test(t))return{g:g,azione:'indietro',capito:true,risposta:''};
 function dire(x){if(fatto.indexOf(x)<0)fatto.push(x)}
 /* prima gli umori: danno la base, poi le richieste precise la correggono */
 var umore=null;w.forEach(function(p,i){Object.keys(UMORI).forEach(function(k){if(p.indexOf(k)===0&&!/^(senza|non|meno)$/.test(w[i-1]||'')){usati[i]=1;if(/(font|caratter|scritt|lettere)/.test(w.slice(Math.max(0,i-2),i).join(' '))&&UMORI[k].font){g.font=scegli(R,UMORI[k].font);dire('un carattere diverso');return}umore=UMORI[k];
  if(umore.c){var q=scegli(R,umore.c);g.c1=q[0];g.c2=q[1]}
  ['font','sfondo','cornice','posa','disp','forma','forza'].forEach(function(x){if(umore[x])g[x]=scegli(R,umore[x])});
  if(umore.m){g.motivo=scegli(R,umore.m);if(g.disp==='niente')g.disp='angolo'}dire(umore.n)}})});
 var nuovo=/\b(sorprendimi|sorpresa|altra versione|un altra|altra idea|casuale|a caso|fai tu)\b/.test(t);
 for(i=0;i<w.length;i++){p=w[i];var dopo=w[i+1]||'',c,k;
  if(p===','){no=false;target=null;continue}
  if(fino>=0&&i>fino){target=null;fino=-1}
  if(/^(senza|togli|toglimi|togliere|leva|levami|elimina|rimuovi|via|niente|non)$/.test(p)){no=true;usati[i]=1;continue}
  if(/^(con|ma|metti|mettici|aggiungi|invece|e)$/.test(p)){if(p!=='e')no=false;if(p==='con')target=null}
  if(/^(sfondo|sfondi|base|card|tessera|su|sulla|sul|fondo)$/.test(p)){target='c1';usati[i]=1}
  if(/^(timbr|bollin|scritt|dettagl|disegn|decor|bordo|bordi|cornic|nome|letter|motiv)/.test(p)){target='c2';fino=-1;usati[i]=1}
  if(no&&/^(bordo|bordi|cornic)/.test(p)){g.cornice='nessuna';dire('senza bordo');continue}
  if(no&&/^(disegn|decor|motiv|immagin)/.test(p)){g.disp='niente';disSet=true;dire('senza disegni');continue}
  /* colori */
  c=colore(p);var mot=cerca(PM,p);
  if(c&&c.rosa&&(p==='rose'||/^(ross|bianc|una|le|delle)$/.test(w[i-1]||'')&&p==='rosa'&&w[i-1]==='una'))c=null;else if(c&&c.rosa)mot=null;
  if(c&&mot&&/^(arancion|oliva|lavand|limon)/.test(p)&&p!=='arance'&&p!=='olive')mot=p.indexOf('arancion')===0?null:mot;
  if(c&&!mot||c&&/^(oliva|salvia|menta)$/.test(p)){usati[i]=1;if(no){var via=c.v,q0,gi=0;do{q0=scegli(R,PALETTE)}while(gi++<30&&(vicini(q0[0],via)||vicini(q0[1],via)));g.c1=q0[0];g.c2=q0[1];colSet=true;dire('colori nuovi, senza quello');continue}var v=c.v,tono_='',co=p==='verde'&&dopo?colore(dopo):null;var nc=0;if(co&&/^(oliva|salvia|menta|smerald|petrol|lime)/.test(dopo)){v=co.v;usati[i+1]=1;i++;dopo=w[i+1]||''}
   if(/^scur|^notte|^bottigl|^intens/.test(dopo)){nc=nomeCol(v);v=mescola(v,'#000000',.42);tono_=' scuro';usati[i+1]=1}else if(/^chiar|^pastell|^tenu|^palli/.test(dopo)){nc=nomeCol(v);v=mescola(v,'#ffffff',.55);tono_=' chiaro';usati[i+1]=1}else if(/^acces|^brillant|^fluo/.test(dopo)){usati[i+1]=1}
   var dove=target||(c.met?'c2':cUsati.c1?'c2':'c1');g[dove]=v;cUsati[dove]=1;colSet=true;if(c.met&&target!=='c1'&&!cUsati.c1)cUsati.solo2=1;target=null;dire((dove==='c1'?'card color ':'dettagli color ')+(nc||nomeCol(v))+tono_);continue}
  /* forme dei timbri: "timbri a stella", "timbri a forma di cuore" */
  var indietro=w.slice(Math.max(0,i-5),i).join(' ');
  if(/(timbr|bollin)[a-z]*( (a|di|con|la|le|i|gli|l|forma|come|dei|delle|degli|un|una))*$/.test(indietro)&&!no){var fo=cerca({cerchio:'tond cerch rotond',quadrato:'quadrat',esagono:'esagon',cuore:'cuor',stella:'stell',fiore:'fior',sigillo:'sigill ceralacc',foglia:'fogli',goccia:'gocc'},p);
   if(fo){g.forma=fo;usati[i]=1;dire('la forma dei timbri');continue}
   if(mot){g.motivo=mot;g.dentro='disegno';usati[i]=1;dire(NOMI[mot]+' nei timbri');disSet=true;continue}}
  if(/^inizial/.test(p)){g.dentro='iniziale';usati[i]=1;dire('l’iniziale nei timbri');continue}
  /* sfondo, carattere, cornice, disposizione */
  k=cerca(PS,p);if(k){usati[i]=1;if(no){if(g.sfondo===k)g.sfondo='velluto';dire('uno sfondo diverso')}else{g.sfondo=k;dire({velluto:'sfondo di velluto',sfumato:'sfondo sfumato',piatto:'sfondo a tinta unita',carta:'sfondo effetto carta',legno:'sfondo effetto legno',marmo:'sfondo effetto marmo',metallo:'sfondo effetto metallo',righe:'sfondo a righe',quadretti:'sfondo a quadretti',raggi:'sfondo a raggi',colline:'colline sullo sfondo',terrazzo:'sfondo a graniglia',pois:'sfondo a pois',notte:'cielo stellato'}[k])}continue}
  k=cerca(PF,p);if(k&&!no){g.font=k;usati[i]=1;dire('un altro carattere');continue}
  k=cerca(PC,p);if(k&&!no){g.cornice=k;usati[i]=1;dire('un altro bordo');continue}
  k=cerca(PO,p);if(k&&!no){g.posa=k;usati[i]=1;dire('un’altra disposizione');continue}
  k=cerca(PD,p);if(k&&!no){g.disp=k;disSet=true;usati[i]=1;dire('un’altra disposizione');continue}
  /* disegni */
  if(mot){usati[i]=1;if(no){if(g.motivo===mot||p){g.disp='niente';if(g.dentro==='disegno'&&g.motivo===mot)g.dentro='iniziale';disSet=true;dire('senza '+NOMI[mot])}continue}
   if(!disSet||g.motivo!==mot){g.motivo=mot;if(g.disp==='niente')g.disp='sparso';if(!disSet)g.disp=scegli(R,['sparso','angolo','grande','bordo','fascia','trama']);disSet=true}target='c2';fino=i+1;dire(NOMI[mot]);
   if(/timbr/.test(t)&&/(nei|dentro( ai| i)?) timbr/.test(t)){g.dentro='disegno'}continue}
  if(!usati[i]&&!VUOTO[p]&&p.length>3&&!/^\d+$/.test(p))ignote.push(p)}
 if(cUsati.c1&&!cUsati.c2)g.c2=contrasto(g.c2,g.c1)>4&&!umore&&R()<.4?g.c2:compagno(R,g.c1);
 if(cUsati.c2&&!cUsati.c1&&contrasto(g.c2,g.c1)<2.2){g.c1=mescola(g.c1,luce(g.c2)>.3?'#000000':'#ffffff',.75)}
 /* più / meno */
 var tocco=/(piu|meno) /.test(t);
 if(/piu scur/.test(t)&&!cUsati.c1){g.c1=mescola(g.c1,'#000000',.35);colSet=true;dire('più scura')}
 if(/piu chiar|meno scur|schiarisci/.test(t)&&!cUsati.c1){g.c1=mescola(g.c1,'#ffffff',.35);colSet=true;dire('più chiara')}
 if(/(piu grand|ingrandisci)/.test(t)){g.misura=Math.min(3,g.misura+1);dire('disegni più grandi')}
 if(/(piu piccol|rimpicciolisci)/.test(t)){g.misura=Math.max(1,g.misura-1);dire('disegni più piccoli')}
 if(/(piu (evident|visibil|disegn|fort|marcat)|si vede poco|si vedono poco)/.test(t)){g.forza=Math.min(3,g.forza+1);if(g.disp==='niente')g.disp='sparso';dire('disegni più visibili');ignote=ignote.filter(function(x){return!/^(evident|visibil|marcat|vede|vedono)/.test(x)})}
 if(/(meno (evident|visibil|disegn|fort|marcat)|piu (legger|discret)|troppo)/.test(t)){g.forza=Math.max(1,g.forza-1);dire('disegni più leggeri');ignote=ignote.filter(function(x){return!/^(evident|visibil|marcat|discret|troppo)/.test(x)})}
 if(/(cambia|altri|diversi|altre) (i |dei |le )?color/.test(t)&&!colSet){var q=scegli(R,PALETTE);g.c1=q[0];g.c2=q[1];dire('colori nuovi')}
 if(/(cambia|altro|altra|diverso) (il |la |lo )?(font|caratter|scritt)/.test(t)&&fatto.indexOf('un altro carattere')<0){g.font=scegli(R,V.font.filter(function(x){return x!==g.font}));dire('un altro carattere')}
 if(/(cambia|altro|diverso) (il |lo |uno )?(sfond)/.test(t)&&!fatto.some(function(x){return/sfondo/.test(x)})){g.sfondo=scegli(R,V.sfondo.filter(function(x){return x!==g.sfondo}));dire('un altro sfondo')}
 if(/(cambia|altro|altri|diverso) (il |i |un )?(disegn|motiv)/.test(t)&&!disSet){g.disp=scegli(R,V.disp.filter(function(x){return x!==g.disp&&x!=='niente'}));dire('i disegni messi in un altro modo')}
 if(nuovo&&!fatto.length){q=scegli(R,PALETTE);g.c1=q[0];g.c2=q[1];['sfondo','font','forma','cornice','posa'].forEach(function(k){g[k]=scegli(R,V[k])});g.disp=scegli(R,V.disp.slice(0,6));g.forza=2;g.misura=scegli(R,[1,2,3]);g.dentro=R()<.4?'disegno':'iniziale';dire('una versione tutta nuova')}
 ignote=ignote.filter(function(x,i,a){return a.indexOf(x)===i}).slice(0,3);
 var capito=fatto.length>0;if(capito)g.seme=Math.floor(R()*4294967295);
 return{g:pulisci(g),capito:capito,fatto:fatto,ignote:ignote,cambiato:JSON.stringify(g)!==prima}}
var PALETTE=[['#3a2520','#d8bc7e'],['#14213d','#e5c07b'],['#2f3b2a','#c9cf9e'],['#4a1420','#e8b4a0'],['#26292e','#d9d4c7'],['#0f3b47','#f2c14e'],['#f5ead3','#93391f'],['#f3d3d6','#8a1538'],['#a9dcc3','#1f4030'],['#c3a5dc','#3a1d5c'],['#f2c02e','#3a2016'],['#e0701c','#fff3d6'],['#0c6b50','#f6b48f'],['#a5d2ea','#14305e'],['#93391f','#f5ead3'],['#5a2f8a','#f2c96b'],['#dcc8a5','#4a1420'],['#d6257a','#ffe9c4']];
function numero(g){return('0000'+impronta(JSON.stringify(pulisci(g))).toString(36).toUpperCase()).slice(-6)}
function scurisci(c){return leggibile(c,'#ffffff',5,'#000000')}
G.Grafica={scurisci:scurisci,BASE:BASE,PALETTE:PALETTE,V:V,M:M,NOMI:NOMI,pulisci:pulisci,fondo:fondo,timbro:timbro,vesti:vesti,monta:monta,CSS:CSS,facce:facce,interpreta:interpreta,numero:numero,impronta:impronta,contrasto:contrasto};
})(typeof window!=='undefined'?window:globalThis);
