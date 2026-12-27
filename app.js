const $=s=>document.querySelector(s),all=s=>[...document.querySelectorAll(s)]
const modal=$('dialog'),cards=$('#cards')
function menu(v){$('#nav').classList.toggle('open',v);$('#menu').setAttribute('aria-expanded',v)}
$('#menu').onclick=()=>menu(!$('#nav').classList.contains('open'))
document.addEventListener('click',e=>{if(!e.target.closest('#menu'))menu(false)})
document.addEventListener('keydown',e=>{if(e.key==='Escape')menu(false)})
function active(){
 const links=all('nav a')
 let current=links.filter(a=>$(a.hash).getBoundingClientRect().top<150).pop()
 if(innerHeight+scrollY>=document.body.scrollHeight-2) current=links.at(-1)
 links.forEach(a=>a.classList.toggle('active',a===current))
}
addEventListener('scroll',active);active()
const photo=id=>'<img src="sports/'+id+'.jpg" alt="">'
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
function detail(id){
 const [,name,title,p,q,source]=sports.find(s=>s[0]===id)
 show(title,'<p>'+p+'</p><p>'+q+'</p>'+link(sources[id],source)+'<small>Photo d’illustration · '+link(photos[id],'Pexels')+'</small>'+(id==='echecs'?enroll+archives():'<div class="buttons"><button class="red" id="more">Autres disciplines</button></div>'),id,name)
 if($('#more'))$('#more').onclick=search
 if($('#filter'))$('#filter').onchange=e=>all('details').forEach(d=>d.hidden=!!e.target.selectedIndex&&+d.dataset.mode!==e.target.selectedIndex)
}
function sportButton(id,html,cls,parent){
 const b=document.createElement('button');b.className=cls;b.innerHTML=photo(id)+html;b.onclick=()=>detail(id);parent.append(b)
}
sports.forEach(([id,name])=>sportButton(id,'<b>'+name+'</b><span aria-hidden="true">+</span>','card',cards))
function slide(dir){
 const max=cards.scrollWidth-cards.clientWidth
 const step=cards.children[1].offsetLeft-cards.children[0].offsetLeft
 cards.scrollTo({left:dir>0&&cards.scrollLeft>=max-2?0:dir<0&&cards.scrollLeft<2?max:cards.scrollLeft+dir*step*2,behavior:matchMedia('(prefers-reduced-motion:reduce)').matches?'auto':'smooth'})
}
$('#prev').onclick=()=>slide(-1);$('#next').onclick=()=>slide(1)
$('#expand').onclick=e=>{
 const full=cards.classList.toggle('all')
 e.target.textContent=full?'Réduire':'Tout voir';e.target.setAttribute('aria-expanded',full)
 $('#prev').hidden=$('#next').hidden=full;cards.scrollLeft=0
}
function search(){
 show('Nos sections','<input id="query" type="search" placeholder="Rechercher une discipline" aria-label="Rechercher une discipline"><div id="matches"></div>')
 const norm=t=>t.toLowerCase().normalize('NFD').replace(/[^a-z0-9]/g,'')
 function list(){
  const box=$('#matches');box.replaceChildren()
  sports.filter(s=>norm(s[1]).includes(norm($('#query').value))).forEach(([id,name])=>sportButton(id,name+'<span>+</span>','item',box))
  if(!box.childElementCount)box.textContent='Aucune discipline trouvée. Essayez un autre nom.'
 }
 $('#query').oninput=list;list();$('#query').focus()
}
$('#search').onclick=search
$('#join').onclick=$('#info').onclick=()=>{
 show('Rejoindre le club','<p>Les inscriptions se font auprès de chaque section. Choisissez votre discipline pour consulter les informations disponibles.</p><select id="pick" aria-label="Discipline"><option value="">Choisir une discipline</option>'+sports.map(([id,n])=>'<option value="'+id+'">'+n+'</option>').join('')+'</select><div id="where"></div>')
 $('#pick').onchange=e=>{
 const id=e.target.value
 $('#where').innerHTML=!id?'':id==='echecs'?enroll:'<p>'+(id==='basket'?'La fermeture de cette section a été annoncée en 2022.':'Les dates et coordonnées d’inscription pour cette discipline ne sont pas encore publiées.')+'</p><button class="link" id="read">Consulter la fiche de la section</button>'
 if($('#read'))$('#read').onclick=()=>detail(id)
 }
}
for(const [id,date,title] of [['echecs','Octobre 2026','Le Cercle des Rois IV réunit 34 joueurs'],['tennis','21 août 2025','Les jeunes du HAMRA au championnat national à Alger'],['nage','13 octobre 2024','Natation, les indispensables pour la piscine']]){
 const name=sports.find(s=>s[0]===id)[1]
 sportButton(id,'<div class="category">'+name+' · '+date+'</div><h3>'+title+'</h3>','article',$('#news'))
}
$('#credits').onclick=()=>show('Sources et crédits','<p>Le blason et les résultats d’échecs proviennent du dossier du club. Les disciplines présentées couvrent plusieurs époques. Leur présence ne garantit pas une activité cette saison.</p><p>Le visuel d’accueil est une création par IA représentant des sportifs fictifs. Les photos de section illustrent les disciplines et ne représentent pas les membres du HAMRA. Elles sont utilisées sous '+link('https://www.pexels.com/license/','licence Pexels')+'.</p>'+sports.map(([id,name,,,,src])=>'<p><b>'+name+'</b><br>'+link(sources[id],src)+' · '+link(photos[id],'Photographie')+'</p>').join('')+'<p>Barlow Condensed · Jeremy Tribby · SIL Open Font License</p>')
