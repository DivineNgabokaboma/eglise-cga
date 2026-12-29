'use strict';
const q = (selector, node=document) => node.querySelector(selector);
const qa = (selector, node=document) => Array.from(node.querySelectorAll(selector));
const icon = name => '<svg class="ico" aria-hidden="true"><use href="#'+name+'"/></svg>';
const external = 'target="_blank" rel="noopener noreferrer"';

// Les textes et les listes modifiables se trouvent dans contenu.js.
const localFile = window.location.protocol === 'file:';
const escapeText = value => String(value ?? '').replaceAll('&', '&amp;').replaceAll('<', '&lt;')
  .replaceAll('>', '&gt;').replaceAll('"','&quot;').replaceAll("'", '&#39;');
for (const part of ['vision','mission']) {
  const block = q('#' + part);
  block.textContent = intro[part];
  block.previousElementSibling.hidden = intro[part + 'Validee'];
}
if (intro.ministeresValides) q('#infoMinisteres').textContent = 'Découvrez les équipes et les possibilités de service à la CGA.';
const nav = q('#nav'), header = q('#head'), burger=q('.burger');
function menu(isOpen){
  header.classList.toggle('open',isOpen);
  burger.setAttribute('aria-expanded',String(isOpen));
  burger.setAttribute('aria-label',isOpen?'Fermer le menu':'Ouvrir le menu');
  q('use',burger).setAttribute('href',isOpen?'#close':'#menu');
}
burger.onclick = ()=>menu(!header.classList.contains('open'));
document.addEventListener('click',e=>{if(!burger.contains(e.target))menu(false)});
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&header.classList.contains('open')){menu(false);burger.focus()}});
header.addEventListener('focusout',e=>{if(!header.contains(e.relatedTarget))menu(false)});
const navLinks=qa('a',nav);
function highlight(){
  header.classList.toggle('scrolled',window.scrollY>25);
  let current=navLinks[0], y=header.offsetHeight+55;
  for(const a of navLinks){
    let r=q(a.hash).getBoundingClientRect();
    if(r.top<=y && r.bottom>y)current=a;
  }
  if(Math.ceil(window.innerHeight+window.scrollY)>=document.documentElement.scrollHeight-4)current=navLinks[navLinks.length-1];
  navLinks.forEach(a=>{a.classList.toggle('current',a===current); if(a===current)a.setAttribute('aria-current','location');else a.removeAttribute('aria-current')});
}
window.addEventListener('scroll',highlight,{passive:true});
window.addEventListener('resize',()=>{if(innerWidth>935)menu(false);highlight()});
const scenes=qa('.scene');
let slide=0;
function selectSlide(idx){
  slide=(idx+scenes.length)%scenes.length;
  const image=scenes[slide];
  if(!image.hasAttribute('src'))image.src=image.dataset.src;
  const show=()=>{
    if(scenes[slide]!==image)return;
    scenes.forEach((s,i)=>{s.classList.toggle('active',i===slide);s.setAttribute('aria-hidden',String(i!==slide))});
    qa('[data-slide]').forEach((b,i)=>b.setAttribute('aria-pressed',String(i===slide)));
  };
  if(image.complete)show();else image.onload=show;
}
let touchX,touchY;
q('.hero').addEventListener('touchstart',e=>{touchX=e.touches[0].clientX;touchY=e.touches[0].clientY},{passive:true});
q('.hero').addEventListener('touchend',e=>{const x=e.changedTouches[0].clientX-touchX,y=e.changedTouches[0].clientY-touchY;if(Math.abs(x)>65&&Math.abs(y)<45)selectSlide(slide+(x>0?-1:1))},{passive:true});
const fb='https://www.facebook.com/eglisecga/';
const yt='https://www.youtube.com/@eglisecga8179/streams';
const mail=(subject,body)=>'mailto:eglisecga@gmail.com?subject='+encodeURIComponent(subject)+'&body='+encodeURIComponent('Bonjour,\n\n'+body+'\n\nMerci et à bientôt.');
const mapURL=city=>'https://www.google.com/maps/search/?api=1&query='+encodeURIComponent(city.map+', '+city.name+', République du Congo');

// Les rencontres sont classées par date. Le premier rendez-vous encore actif est mis en avant.
const agenda = rencontres.filter(e => Number.isFinite(Date.parse(e.debut)) && Number.isFinite(Date.parse(e.archivage)))
  .sort((a,b) => Date.parse(a.debut) - Date.parse(b.debut));
const archived = (event, now = Date.now()) => now >= Date.parse(event.archivage);
const activeIndex = (list, now) => {
  const i = list.findIndex(event => !archived(event,now));
  return i < 0 ? list.length - 1 : i;
};
const dateFormat = (e,format) => new Date(e.debut).toLocaleDateString('fr-FR', { timeZone:'Africa/Brazzaville', ...format });
const capital = text => text[0].toUpperCase()+text.slice(1);
function eventLabel(){
  const event = agenda[activeIndex(agenda,Date.now())];
  if (!event) {
    q('#agenda .ribbon').innerHTML = '<div class="eventTitle"><p class="eyebrow">Agenda</p><h2>Les annonces de la CGA</h2></div><a class="btn navy" href="'+fb+'" '+external+'>Voir sur Facebook</a>';
    return;
  }
  const done=archived(event);
  q('#eventStatus').textContent=done?'Dans les archives':Date.now()>=Date.parse(event.debut)?'À l’affiche':'Prochain événement';
  const date = event.debut.slice(0,10).split('-');
  q('.date').innerHTML='<b>'+date[2]+'</b><span>'+capital(dateFormat(event,{month:'short'}))+'<small>'+date[0]+'</small></span>';
  q('.eventTitle h2').textContent=event.titre;
  q('.eventMeta').innerHTML='<span>'+icon('time')+escapeText(event.heure)+'</span><span>'+icon('pin')+escapeText(event.lieu)+'</span>';
  q('[data-action="agenda"]').textContent=done?'Voir les archives':'Voir l’événement';
}
eventLabel();
document.addEventListener('visibilitychange',eventLabel);
setInterval(eventLabel,60000);
q('#ministries').innerHTML=ministries.map((m,i)=>`<button class="ministry" data-ministry="${i}"><img src="assets/${escapeText(m.img)}" alt="" loading="lazy"><span class="minName">${escapeText(m.name)}<span class="round">${icon('plus')}</span></span></button>`).join('');
q('#videos').innerHTML=videos.map((v,i)=>`<button class="video" data-video="${i}"><span class="poster"><img src="assets/${escapeText(v.img)}" loading="lazy" alt=""><span class="play">${icon('play')}</span><span class="duration">${escapeText(v.duration)}</span></span><span class="eyebrow">${escapeText(v.type)}</span><span class="vt">${escapeText(v.title)}</span></button>`).join('');
q('#locations').innerHTML=locationsCGA.map((l,i)=>`<article class="location"><h3>${icon('pin')}${escapeText(l.name)}</h3><p>${escapeText(l.address)}<br>${escapeText(l.landmark)}</p><button class="textLink" aria-label="Préparer ma visite à ${escapeText(l.name)}" data-visit="${i}">Préparer ma visite</button></article>`).join('');
const panel=q('#panel'),inside=q('#bodyPanel');
const pad=(kicker,title,html)=>`<div class="dialogPad"><p class="eyebrow">${kicker}</p><h2 id="modalTitle">${escapeText(title)}</h2>${html}</div>`;
let mode='', photo=0, opener;
function openPanel(type,html,wide=false){
  mode=type;
  panel.classList.toggle('wide',wide);
  inside.innerHTML=html;
  if(!panel.open){opener=document.activeElement;panel.showModal()}
  panel.scrollTop=0;
  q('.shut').focus({preventScroll:true});
}
panel.addEventListener('close',()=>{inside.replaceChildren();mode='';opener?.focus({preventScroll:true})});
q('.shut').onclick=()=>panel.close();
panel.addEventListener('click',e=>{
  if(e.target!==panel)return;
  const rect=panel.getBoundingClientRect();
  if(e.clientX<rect.left||e.clientX>rect.right||e.clientY<rect.top||e.clientY>rect.bottom)panel.close();
});
function presentVisit(i){
  openPanel('visit',pad('Nos trois sites','Préparer ma visite',`
    <div class="tabs" role="group" aria-label="Choisir la ville">${locationsCGA.map((city,j)=>`<button data-city="${j}">${escapeText(city.name)}</button>`).join('')}</div>
    <div id="cityDetails" aria-live="polite"></div>`));
  changeCity(i);
}
function changeCity(index){
  const c=locationsCGA[index];
  qa('[data-city]').forEach((b,i)=>b.setAttribute('aria-pressed',String(index===i)));
  q('#cityDetails').innerHTML=`
    <h3>CGA ${escapeText(c.name)}</h3>
    <div class="infoRow">${icon('pin')}<div>${escapeText(c.address)}<br>${escapeText(c.landmark)}</div></div>
    <div class="infoRow">${icon('time')}<div>${escapeText(c.horaires || 'Horaires des cultes à confirmer auprès de l’église.')}</div></div>
    <div class="actions"><a class="btn navy" href="${mapURL(c)}" ${external}>${icon('map')}Chercher sur la carte</a>
    <button class="btn line" data-copy="${index}">${icon('copy')}Copier l’adresse</button></div>
    <div id="copyStatus" role="status"></div>
    <p class="tiny">La carte lance une recherche par adresse. Vérifiez le repère avec la CGA avant le trajet.</p>
    <h3>Un premier contact</h3>
    <p class="tiny">Écrivez à <a href="mailto:eglisecga@gmail.com">eglisecga@gmail.com</a> pour préparer votre venue à ${escapeText(c.name)}.</p>
    <a class="textLink" href="${mail('Première visite à '+c.name,'Je souhaite assister à un culte de la CGA à '+c.name+'. Pouvez-vous me confirmer le jour, l’heure et le lieu du prochain culte ?')}">Demander les horaires par courriel</a>`;
}
async function copyCity(index){
  const c=locationsCGA[index],status=q('#copyStatus');
  const str=c.address+', '+c.landmark+', '+c.name+', République du Congo';
  try{await navigator.clipboard.writeText(str);status.textContent='Adresse copiée.'}
  catch{const input=document.createElement('textarea');input.value=str;input.readOnly=true;input.style.width='100%';input.setAttribute('aria-label','Adresse à copier');status.textContent='Sélectionnez et copiez cette adresse.';status.append(input);input.select()}
}
function showMin(i){
  const m=ministries[i];
  openPanel('ministry',`<img class="banner" src="assets/${escapeText(m.img)}" alt="${escapeText(m.alt)}">`+pad(intro.ministeresValides?'Ministères de la CGA':'Présentation proposée à valider',m.name,`<p>${escapeText(m.text)}</p><p>${escapeText(m.invite)}</p><div class="actions"><a class="btn navy" href="${mail('Ministère – '+m.name,'Pourriez-vous me renseigner sur les possibilités de participation dans le domaine « '+m.name+' » ?')}">${icon('mail')}Écrire à la CGA</a></div>`));
}
function showPhoto(i){
  photo=(i+gallery.length)%gallery.length;
  const [img,title]=gallery[photo];
  if(mode==='photo'){
    q('.lightbox img').src='assets/'+img;q('.lightbox img').alt=title;q('#modalTitle').textContent=title;
  }else openPanel('photo',`<div class="lightbox"><img src="assets/${escapeText(img)}" alt="${escapeText(title)}"><div class="controls"><button aria-label="Photo précédente" class="round" data-step="-1">${icon('prev')}</button><h2 id="modalTitle" aria-live="polite">${escapeText(title)}</h2><button aria-label="Photo suivante" class="round" data-step="1">${icon('next')}</button></div></div>`,true);
}
panel.addEventListener('keydown',e=>{if(mode==='photo'&&['ArrowLeft','ArrowRight'].includes(e.key))showPhoto(photo+(e.key==='ArrowRight'?1:-1))});

function showVideo(i){
  const v=videos[i];
  const youtube='https://www.youtube.com/watch?v='+encodeURIComponent(v.id);
  // Un fichier ouvert directement sur l’ordinateur n’envoie pas l’origine HTTPS du site.
  const primary=localFile
    ? `<a class="btn gold openPlayer" href="${youtube}" ${external}>${icon('play')}Voir sur YouTube</a>`
    : `<button class="btn gold openPlayer" data-load="${i}">${icon('play')}Charger le lecteur YouTube</button>`;
  const link=localFile?'':`<a class="textLink" href="${youtube}" ${external}>Ouvrir sur YouTube</a>`;
  const facebook=v.facebook?.startsWith('https://www.facebook.com/')?
    `<a class="textLink ${localFile?'':'altReplay'}" href="${escapeText(v.facebook)}" ${external}>Revoir sur Facebook</a>`:'';
  openPanel('video',`<div class="movie"><img src="assets/${escapeText(v.img)}" alt="">${primary}</div>
    <div class="dialogPad playerText"><h2 id="modalTitle">${escapeText(v.title)}</h2>
    <p class="tiny">Archive de la chaîne Église CGA. ${localFile?'La vidéo s’ouvre sur YouTube avec une connexion Internet.':'Le lecteur YouTube se charge à votre demande.'} Les horaires des anciennes vidéos peuvent avoir changé.</p>
    ${link}${facebook}</div>`,true);
}
function loadMovie(i){
  const video=videos[i],frame=document.createElement('iframe');
  frame.title=video.title;frame.allow='autoplay; encrypted-media; picture-in-picture; fullscreen';
  frame.allowFullscreen=true;frame.referrerPolicy='strict-origin-when-cross-origin';
  frame.src='https://www.youtube-nocookie.com/embed/'+video.id+'?rel=0';
  q('.movie').replaceChildren(frame);frame.focus();
}
function showLive(){
  openPanel('live',pad('Église CGA','Suivre un direct',`<p>Retrouvez les retransmissions de l’église sur YouTube et Facebook. Si aucun culte n’est en cours, vous y trouverez les derniers enregistrements.</p>
    <div class="actions"><a class="btn navy" href="${yt}" ${external}>${icon('yt')}Sur YouTube</a><a class="btn line" href="${fb}" ${external}>${icon('fb')}Sur Facebook</a></div>
    <button class="textLink" data-video="0">Revoir la vidéo à la une</button>`));
}

function showAgenda(){
  const tabs=agenda.map((e,i)=>({e,i})).sort((a,b)=>{
    const am=archived(a.e), bm=archived(b.e);
    return am===bm?(am?b.i-a.i:a.i-b.i):Number(am)-Number(bm);
  }).map(({e,i})=>`<button data-event="${i}">${escapeText(e.titre)}</button>`).join('');
  openPanel('agenda',pad('Agenda de la CGA','Les rendez-vous',`
    <div class="tabs" role="group" aria-label="Choisir un événement">${tabs}</div>
    <div id="eventContent" aria-live="polite"></div>`),true);
  changeEvent(activeIndex(agenda,Date.now()));
}
function changeEvent(i){
  const e=agenda[i], past=archived(e);
  qa('[data-event]').forEach(b=>b.setAttribute('aria-pressed',String(Number(b.dataset.event)===i)));
  const when=capital(dateFormat(e, {day:'numeric', month:'long',year:'numeric',weekday:'long'}));
  const digits=String(e.telephone || '').replace(/[^0-9]/g,'');
  const poster=e.affiche ? `<a href="assets/${escapeText(e.affiche)}" ${external}>
    <img src="assets/${escapeText(e.affiche)}" alt="Affiche de l’événement ${escapeText(e.titre)}">
    <span class="textLink">Voir l’affiche originale</span></a>`:'';
  const cal=!past && e.calendrier ? `<div class="actions"><a class="btn navy" href="${escapeText(e.calendrier)}" download>${icon('calendar')}Ajouter au calendrier</a></div>
    <p class="tiny">Le fichier indique l’heure de début de la rencontre.</p>`:'';
  const phone=!past && digits ? `<p class="tiny">Contact de l’événement <a href="tel:+${digits.startsWith('242')?digits:'242'+digits}">${escapeText(e.telephone)}</a></p>`:'';
  const source=e.source?.startsWith('https://')?`<a class="textLink" href="${escapeText(e.source)}" ${external}>Voir la publication</a>`:'';
  q('#eventContent').innerHTML=`<div class="${poster?'archive':'eventText'}">${poster}
    <div><h3>${escapeText(e.titre)}</h3><p>${past?'Archive du '+when.toLowerCase():when}</p>
    <div class="infoRow">${icon('time')}${escapeText(e.heure)}, heure de Brazzaville</div>
    <div class="infoRow">${icon('pin')}<span>${escapeText(e.adresse)}</span></div>
    <p>${escapeText(e.description)}</p>${e.references?`<p class="tiny">${escapeText(e.references)}</p>`:''}
    ${cal}${phone}${source}</div></div>`;
}
function credits(){
  openPanel('credits',pad('Cité Grâce Abondante','Crédits et confidentialité',`
   <p>Les photographies et les affiches proviennent de la <a href="${fb}" ${external}>page Facebook Église CGA</a>. Les miniatures et les replays sont issus de <a href="${yt}" ${external}>la chaîne YouTube de l’église</a>.</p>
   <p>Le symbole de l’en-tête est une adaptation graphique du motif de la CGA. ${intro.visionValidee && intro.missionValidee && intro.ministeresValides?'':'Les contenus signalés comme exemples sont en attente de validation.'}</p>
   <p>Ce site ne comporte ni formulaire de collecte ni outil d’analyse d’audience. Les liens externes et le lecteur vidéo vous mettent en relation avec les plateformes concernées à votre demande.</p>
   <p>Contact pour toute correction ou demande concernant une image <a href="mailto:eglisecga@gmail.com">eglisecga@gmail.com</a>.</p>`));
}
const handlers={action:key=>({credits,live:showLive,agenda:showAgenda})[key](),slide:i=>selectSlide(+i),move:d=>selectSlide(slide+Number(d)),photo:i=>showPhoto(+i),step:d=>showPhoto(photo+Number(d)),visit:i=>presentVisit(+i),city:i=>changeCity(+i),copy:i=>copyCity(+i),ministry:i=>showMin(+i),video:i=>showVideo(+i),load:i=>loadMovie(+i),event:i=>changeEvent(+i)};
document.addEventListener('click',e=>{
  const button=e.target.closest('button');
  if(!button)return;
  for(const key of Object.keys(handlers))if(button.dataset[key]!=null){handlers[key](button.dataset[key]);break}
});
highlight();
