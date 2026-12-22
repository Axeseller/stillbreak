/* Behaviour shared by every page. Text and prices live in src/ and are written into the HTML by tools/build.mjs. */
{
const $=id=>document.getElementById(id);
const lang=document.documentElement.lang==='en'?'en':'es';
const LAUNCH={es:'31 de enero de 2027',en:'January 31, 2027'};

/* only one reel plays at a time */
document.addEventListener('play',e=>{document.querySelectorAll('video').forEach(v=>{if(v!==e.target&&!v.muted)v.pause()})},true);
const io=new IntersectionObserver(es=>es.forEach(({target:v,isIntersecting})=>{if(isIntersecting)v.play().catch(()=>{});else v.pause()}),{threshold:.4});
document.querySelectorAll('video[data-auto]').forEach(v=>io.observe(v));

/* photo galleries: thumbnails swap the main photo; the impact-point buttons jump to their photo */
const main=document.querySelector('#pr-main,#p-img img');
const thumbs=document.querySelectorAll('[data-ph]');
function pick(n){const t=[...thumbs].find(b=>b.dataset.ph===n);main.src=`/img/${n}.jpg`;if(t)main.alt=t.querySelector('img').alt;thumbs.forEach(b=>b.setAttribute('aria-pressed',b===t))}
thumbs.forEach(b=>b.onclick=()=>pick(b.dataset.ph));
document.querySelectorAll('[data-tip]').forEach(b=>b.onclick=()=>{pick(b.dataset.tip==='r'?'goma-4':'metal-4');document.querySelectorAll('[data-tip]').forEach(x=>x.setAttribute('aria-pressed',x===b))});

/* product page: gun model switches page, quantities update the total */
if($('buy')){
  document.querySelectorAll('[name=gun]').forEach(r=>{r.checked=r.defaultChecked;r.onchange=()=>location.href=r.dataset.href});
  const PRICE=2250,EXTRA=390,clamp=(v,lo,hi)=>Math.min(hi,Math.max(lo,parseInt(v)||lo));
  const calc=()=>{
    const q=$('q').value=clamp($('q').value,1,20),m=$('x-m').value=clamp($('x-m').value,0,10),r=$('x-r').value=clamp($('x-r').value,0,10);
    $('tot').textContent='$'+(q*PRICE+(+m+ +r)*EXTRA).toLocaleString('en-US')+' MXN';
  };
  const step=(id,d)=>{$(id).value=+$(id).value+d;calc()};
  $('q-dn').onclick=()=>step('q',-1);$('q-up').onclick=()=>step('q',1);
  document.querySelectorAll('[data-x]').forEach(b=>b.onclick=()=>step('x-'+b.dataset.x,+b.dataset.d));
  ['q','x-m','x-r'].forEach(id=>$(id).onchange=calc);calc();
  $('buy').addEventListener('submit',e=>{e.preventDefault();show('buy')});
}

/* ---------- pre-launch pop-up + registration ---------- */
const promo=document.getElementById('promo');
const views={offer:'pv-offer',buy:'pv-buy',form:'pv-form',ok:'pv-ok'};
function show(v){Object.entries(views).forEach(([k,id])=>document.getElementById(id).hidden=k!==v);if(!promo.open)promo.showModal?promo.showModal():promo.setAttribute('open','');if(v==='form')setTimeout(()=>document.getElementById('r-name').focus(),30)}
function closePromo(){promo.close?promo.close():promo.removeAttribute('open');try{sessionStorage.setItem('sb-promo','1')}catch(e){}}
promo.addEventListener('click',e=>{if(e.target.closest('[data-close]'))closePromo();const s=e.target.closest('[data-step]');if(s)show(s.dataset.step);if(e.target===promo)closePromo()});
promo.addEventListener('cancel',()=>{try{sessionStorage.setItem('sb-promo','1')}catch(e){}});
document.querySelectorAll('[data-open]').forEach(b=>b.onclick=()=>show(b.dataset.open));

/* Sign-ups go to a Google Sheet through a Google Apps Script web app (see google-apps-script/Code.gs).
   Paste the web app URL (ends in /exec) here. */
const SHEET_URL='https://script.google.com/macros/s/AKfycbz37JpbwiD5oC0hSbzwXuPH78I9AlMXXXPf8IMcpWJkLjya8unoo4eo1sgVj5XVrcY2ig/exec';

/* countries (ISO 3166 alpha-3) */
const C=[['MEX','México','Mexico'],['USA','Estados Unidos','United States'],['CAN','Canadá','Canada'],['GTM','Guatemala','Guatemala'],['BLZ','Belice','Belize'],['HND','Honduras','Honduras'],['SLV','El Salvador','El Salvador'],['NIC','Nicaragua','Nicaragua'],['CRI','Costa Rica','Costa Rica'],['PAN','Panamá','Panama'],['CUB','Cuba','Cuba'],['DOM','República Dominicana','Dominican Republic'],['PRI','Puerto Rico','Puerto Rico'],['COL','Colombia','Colombia'],['VEN','Venezuela','Venezuela'],['ECU','Ecuador','Ecuador'],['PER','Perú','Peru'],['BOL','Bolivia','Bolivia'],['CHL','Chile','Chile'],['ARG','Argentina','Argentina'],['URY','Uruguay','Uruguay'],['PRY','Paraguay','Paraguay'],['BRA','Brasil','Brazil'],['ABW','Aruba','Aruba'],['ESP','España','Spain'],['PRT','Portugal','Portugal'],['FRA','Francia','France'],['DEU','Alemania','Germany'],['ITA','Italia','Italy'],['GBR','Reino Unido','United Kingdom'],['CZE','República Checa','Czech Republic'],['AUT','Austria','Austria'],['CHE','Suiza','Switzerland'],['POL','Polonia','Poland'],['SWE','Suecia','Sweden'],['NOR','Noruega','Norway'],['FIN','Finlandia','Finland'],['DNK','Dinamarca','Denmark'],['NLD','Países Bajos','Netherlands'],['BEL','Bélgica','Belgium'],['HUN','Hungría','Hungary'],['GRC','Grecia','Greece'],['ZAF','Sudáfrica','South Africa'],['AUS','Australia','Australia'],['NZL','Nueva Zelanda','New Zealand'],['PHL','Filipinas','Philippines'],['JPN','Japón','Japan'],['THA','Tailandia','Thailand'],['ISR','Israel','Israel']];
const csel=document.getElementById('r-country');
function fillCountries(){const v=csel.value||'MEX';csel.innerHTML=C.map(([c,es,en])=>`<option value="${c}">${lang==='en'?en:es}</option>`).join('');csel.value=v}

/* live match checks */
const pairs=[['r-email','r-email2','mm-email',v=>v.trim().toLowerCase()],['r-phone','r-phone2','mm-phone',v=>v.replace(/\D/g,'')]];
function checkPair([a,b,m,norm],force){const A=document.getElementById(a),B=document.getElementById(b),M=document.getElementById(m);const show=(force||B.value)&&norm(A.value)!==norm(B.value);M.hidden=!show;B.classList.toggle('bad',!!show);return !show}
pairs.forEach(p=>{['input','blur'].forEach(ev=>{document.getElementById(p[0]).addEventListener(ev,()=>checkPair(p));document.getElementById(p[1]).addEventListener(ev,()=>checkPair(p))})});


const reg=document.getElementById('reg'),msg=document.getElementById('r-msg'),goBtn=document.getElementById('r-go');
const tx=(es,en)=>lang==='en'?en:es;
reg.addEventListener('submit',async e=>{
  e.preventDefault();
  const name=document.getElementById('r-name').value.trim();
  const email=document.getElementById('r-email').value.trim().toLowerCase();
  const phone=document.getElementById('r-phone').value.trim();
  const digits=phone.replace(/\D/g,'');
  const country=csel.value;
  msg.className='msg';
  const err=t=>{msg.className='msg err';msg.textContent=t};
  if(name.length<2)return err(tx('Escribe tu nombre.','Enter your name.'));
  if(!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email))return err(tx('Revisa tu correo electrónico.','Check your email address.'));
  if(!checkPair(pairs[0],true))return err(tx('Los correos electrónicos no son iguales.','The email addresses don\'t match.'));
  if(digits.length<10)return err(tx('Escribe tu número de WhatsApp con lada.','Enter your WhatsApp number with country code.'));
  if(!checkPair(pairs[1],true))return err(tx('Los teléfonos no son iguales.','The phone numbers don\'t match.'));
  if(!document.getElementById('r-ok').checked)return err(tx('Marca la casilla para que podamos contactarte.','Tick the box so we can contact you.'));
  goBtn.disabled=true;msg.textContent=tx('Registrando…','Signing you up…');
  let code=null,problem=null;
  try{
    if(!SHEET_URL)throw new Error('nourl');
    const ctl=new AbortController(),tm=setTimeout(()=>ctl.abort(),20000);
    const r=await fetch(SHEET_URL,{method:'POST',headers:{'Content-Type':'text/plain;charset=utf-8'},body:JSON.stringify({name,email,phone,country,lang,website:document.getElementById('r-web').value}),signal:ctl.signal});
    clearTimeout(tm);
    const j=await r.json();
    if(j.ok)code=j.code;
    else if(j.error==='email')problem=tx('Este correo electrónico ya está registrado.','This email address is already registered.');
    else if(j.error==='phone')problem=tx('Este teléfono ya está registrado.','This phone number is already registered.');
    else problem='save';
  }catch(x){code=null;problem='save'}
  goBtn.disabled=false;msg.textContent='';
  if(problem==='save')return err(tx('No pudimos completar tu registro. Intenta de nuevo en un momento.','We couldn\'t complete your sign-up. Please try again in a moment.'));
  if(problem)return err(problem);
  const mx=country==='MEX';
  document.getElementById('ok-t').innerHTML=mx?tx('Ya estás <em>dentro.</em>','You\'re <em>in.</em>'):tx('Tendrás la <em>primicia.</em>','You\'ll be <em>first.</em>');
  const cEl=document.getElementById('ok-code');cEl.hidden=!code;cEl.textContent=code||'';
  document.getElementById('ok-cl').textContent=code?tx('Tu código de registro:','Your sign-up code:'):'';
  document.getElementById('ok-p').textContent=(mx
    ?tx(`Gracias, ${name}. Te enviaremos este código por correo a ${email}. Antes del lanzamiento oficial del ${LAUNCH.es} te escribiremos con los detalles de tu regalo en tu primer pedido y, si quedaste entre los primeros 25, tu 12% de descuento.`,`Thanks, ${name}. We'll email this code to ${email}. Before the official launch on ${LAUNCH.en} we'll reach you with details of the gift on your first order and, if you made the first 25, your 12% discount.`)
    :tx(`Gracias, ${name}. Te enviaremos este código por correo a ${email} y te avisaremos antes que a nadie cuando Stillbreak se lance en tu región.`,`Thanks, ${name}. We'll email this code to ${email} and tell you first when Stillbreak launches in your region.`));
  document.getElementById('ok-n').textContent=code?tx('Guarda tu código: lo necesitarás para tu promoción.','Keep your code: you\'ll need it for your offer.'):'';
  reg.reset();csel.value='MEX';pairs.forEach(p=>{document.getElementById(p[2]).hidden=true;document.getElementById(p[1]).classList.remove('bad')});show('ok');
});

fillCountries();
/* the offer opens by itself once per visit, but never over a guide */
let seen=false;try{seen=sessionStorage.getItem('sb-promo')==='1'}catch(e){}
if(!seen&&!document.body.hasAttribute('data-guide'))setTimeout(()=>{if(!promo.open)show('offer')},700);
}
