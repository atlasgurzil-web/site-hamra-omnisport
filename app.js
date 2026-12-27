const $=s=>document.querySelector(s),all=s=>[...document.querySelectorAll(s)]
const modal=$('dialog[aria-labelledby=title]'),cards=$('#cards')
function menu(v){$('#nav').classList.toggle('open',v);$('#menu').setAttribute('aria-expanded',v)}
$('#menu').onclick=()=>{
 const expanding=!$('#nav').classList.contains('open')
 menu(expanding)
 if(expanding) $('#nav a').focus()
}
$('#nav').addEventListener('focusout',e=>{if(e.relatedTarget&&!$('#nav').contains(e.relatedTarget)&&e.relatedTarget!==$('#menu'))menu(false)})
document.addEventListener('click',e=>{if(!e.target.closest('#menu'))menu(false)})
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&$('#nav').classList.contains('open')){menu(false);$('#menu').focus()}})
function active(){
 const links=all('#nav a')
 let current=links.filter(a=>$(a.hash).getBoundingClientRect().top<150).pop()
 if(innerHeight+scrollY>=document.body.scrollHeight-2) current=links.at(-1)
 links.forEach(a=>{a.classList.toggle('active',a===current);if(a===current)a.setAttribute('aria-current','location');else a.removeAttribute('aria-current')})
}
addEventListener('scroll',active);active()
const photo=id=>'<img loading="lazy" src="sports/'+id+'.jpg" alt="">'
const link=(url,t)=>'<a href="'+url+'" target="_blank" rel="noopener">'+t+'</a>'
function show(title,html,id='',label='HAMRA Annaba'){
 $('#content').innerHTML=(id?'<div class="cover">'+photo(id)+'</div>':'')+'<div class="copy"><div class="category">'+label+'</div><h2 id="title">'+title+'</h2>'+html+'</div>'
 if(!modal.open)modal.showModal()
 modal.scrollTop=0;$('#close').focus({preventScroll:true})
}
$('#close').onclick=()=>modal.close()
modal.onclick=e=>{if(e.target===modal&&!$('#content').contains(e.target)){const r=modal.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)modal.close()}}
const enroll='<h3>École d’échecs</h3><p>Mardi dès 17 h et samedi dès 10 h. Salle Set & Match, Tennis Club d’Annaba, face au Consulat de France.</p><p>2 000 DA par mois, sans engagement. Prévoyez un extrait de naissance et des photos d’identité. Contactez M. Bentboula au 0669 54 66 80.</p><a class="red" href="tel:+213669546680">Appeler</a> <a href="sms:+213669546680">Envoyer un SMS</a><p>'+link('https://maps.google.com/?q=Tennis+Club+Annaba','Localiser la salle')+' · '+link('https://www.instagram.com/hamra_chessclub/','Instagram Échecs')+'</p>'
function archives(){
 return '<h3>Résultats des 29 tournois</h3><select id="filter" aria-label="Lieu des tournois"><option>Tous</option><option>En salle</option><option>En ligne</option></select>'+events.map(e=>'<details data-mode="'+(e.online?2:1)+'"><summary>'+e.date+' · '+e.name+'</summary><p>'+e.place+' · '+e.n+' joueurs<br>'+e.fmt+'</p><p>'+e.result+'</p>'+(e.rank.length?'<ol>'+e.rank.map(([n,p])=>'<li>'+n+' · '+p+' pts</li>').join('')+'</ol>':'')+(e.url?link(e.url,'Résultats complets'):'')+'</details>').join('')
}

const arabic=t=>'<bdi lang="ar" dir="rtl">'+t+'</bdi>'
const person=s=>'<div class="person"><span>Responsable de section</span>'+arabic(s.person)+'</div>'
const reference=s=>s.url?link(s.url,s.ref)+' · ':''
function detail(id){
 const s=sections.find(s=>s.id===id)
 show(s.name,'<div class="arabic">'+arabic(s.ar)+'</div>'+person(s)+(s.title?'<h3>'+s.title+'</h3>':'')+'<p>'+s.p+'</p>'+(s.q?'<p>'+s.q+'</p>':'')+'<small>'+reference(s)+'Photo d’illustration · '+link(s.photo,'Pexels')+'</small>'+(id==='echecs'?enroll+archives():'')+'<div class="buttons"><button class="red" id="more">Annuaire des sections</button></div>',id,'HAMRA Annaba')
 $('#more').onclick=search
 if($('#filter'))$('#filter').onchange=e=>all('details').forEach(d=>d.hidden=!!e.target.selectedIndex&&+d.dataset.mode!==e.target.selectedIndex)
}
function sportButton(id,html,cls,parent){
 const b=document.createElement('button');b.className=cls;b.innerHTML=photo(id)+html;b.onclick=()=>openSection(id);parent.append(b)
}

const sportLinks=new Map(all('#cards [data-sport]').map(a=>[a.dataset.sport,a]))
function openSection(id){
 if(location.protocol==='file:'||document.body.hasAttribute('data-offline')) return detail(id)
 location.assign(sportLinks.get(id).href)
}
if(location.protocol==='file:'||document.body.hasAttribute('data-offline')){
 all('[data-sport]').forEach(a=>a.onclick=e=>{e.preventDefault();detail(a.dataset.sport)})
}
function slide(dir){
 const max=cards.scrollWidth-cards.clientWidth
 const step=cards.children[1].offsetLeft-cards.children[0].offsetLeft
 cards.scrollTo({left:dir>0&&cards.scrollLeft>=max-2?0:dir<0&&cards.scrollLeft<2?max:cards.scrollLeft+dir*step*2,behavior:document.documentElement.classList.contains('read-motion')||matchMedia('(prefers-reduced-motion:reduce)').matches?'auto':'smooth'})
}
$('#prev').onclick=()=>slide(-1);$('#next').onclick=()=>slide(1)
$('#expand').onclick=e=>{
 const full=cards.classList.toggle('all')
 e.target.textContent=full?'Réduire':'Tout voir';e.target.setAttribute('aria-expanded',full)
 $('#prev').hidden=$('#next').hidden=full;cards.scrollLeft=0
}

function search(){
 show('Annuaire des 23 sections','<input id="query" dir="auto" type="search" placeholder="Sport ou responsable · ابحث هنا" aria-label="Rechercher un sport ou un responsable"><div id="match-count" role="status"></div><div id="matches"></div>')
 const norm=t=>t.toLowerCase().normalize('NFD').replace(/[^a-z0-9ء-ي]/g,'').replace(/ـ/g,'')
 function list(){
  const box=$('#matches');box.replaceChildren()
  const query=norm($('#query').value)
  sections.filter(s=>[s.name,s.ar,s.person].some(t=>norm(t).includes(query))).forEach(s=>sportButton(s.id,'<div><strong>'+s.name+'</strong> '+arabic(s.ar)+'<small>Responsable · '+arabic(s.person)+'</small></div><span>+</span>','item',box))
  $('#match-count').textContent=box.childElementCount+' résultat'+(box.childElementCount===1?'':'s')
  if(!box.childElementCount)box.textContent='Aucun résultat. Essayez un autre nom.'
 }
 $('#query').oninput=list;list();$('#query').focus()
}
$('#directory').onclick=search
$('#search').onclick=search
$('#join').onclick=$('#info').onclick=()=>{
 show('Rejoindre le club','<p>Les inscriptions se font auprès de chaque section. Choisissez votre discipline pour consulter les informations disponibles.</p><select id="pick" aria-label="Discipline"><option value="">Choisir une discipline</option>'+sections.map(({id,name,ar})=>'<option value="'+id+'">'+name+' · '+ar+'</option>').join('')+'</select><div id="where" aria-live="polite"></div>')
 $('#pick').onchange=e=>{
 const id=e.target.value

 const section=sections.find(s=>s.id===id)
 $('#where').innerHTML=!section?'':person(section)+(id==='echecs'?enroll:'<p>Les dates et coordonnées d’inscription de cette section ne sont pas encore publiées.</p>')+'<button class="link" id="read">Consulter la fiche de la section</button>'
 if($('#read'))$('#read').onclick=()=>openSection(id)
 }
}
$('#credits').onclick=()=>show('Sources et crédits','<p>Le club a fourni le blason, la liste des 23 sections et de leurs responsables, ainsi que les résultats d’échecs.</p><p>Le visuel d’accueil est une création par IA représentant des sportifs fictifs. Les photos de section illustrent les disciplines et ne représentent pas les membres du HAMRA. Elles sont utilisées sous '+link('https://www.pexels.com/license/','licence Pexels')+'.</p>'+sections.map(s=>'<p><b>'+s.name+'</b><br>'+reference(s)+link(s.photo,'Photographie')+'</p>').join('')+'<p>Barlow Condensed · Jeremy Tribby · SIL Open Font License</p>')
