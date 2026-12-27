const $=s=>document.querySelector(s), all=s=>[...document.querySelectorAll(s)]
const paths={
 user:'M14 21v-2a5 5 0 0 0-5-5H7a5 5 0 0 0-5 5v2M12 7a4 4 0 1 1-8 0 4 4 0 1 1 8 0M19 7v8m-4-4h8',
 people:'M15 21v-2a5 5 0 0 0-5-5H7a5 5 0 0 0-5 5v2M12.5 7a4 4 0 1 1-8 0 4 4 0 1 1 8 0M16 3a4 4 0 0 1 0 8m1 3a5 5 0 0 1 5 5v2',
 shield:'M12 2Q7 5 3 5v6q0 7 9 11 9-4 9-11V5q-4 0-9-3Z',
 cup:'M6 3h12v5q0 7-6 7T6 8ZM6 5H2q0 7 5 7m11-7h4q0 7-5 7m-5 3v3q0 3-5 3h10q-5 0-5-3',
 calendar:'M5 5h14q2 0 2 2v12q0 2-2 2H5q-2 0-2-2V7q0-2 2-2M8 3v4m8-4v4M3 10h18M8 14h.1m4 0h.1m4 0h.1M8 17h.1m4 0h.1',
 menu:'M2 5h20M2 12h20M2 19h20',chevron:'M9 5l7 7-7 7'}
const icon=k=>'<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.65"><path d="'+paths[k]+'"/></svg>'
all('[data-icon]').forEach(el=>el.innerHTML=icon(el.dataset.icon))
function menu(open){$('#nav').classList.toggle('open',open);$('#menu').setAttribute('aria-expanded',open)}
$('#menu').onclick=()=>menu(!$('#nav').classList.contains('open'))
document.addEventListener('click',e=>{if(!e.target.closest('#menu'))menu(false)})
document.addEventListener('keydown',e=>{if(e.key==='Escape')menu(false)})
function active(){
 const links=all('nav a')
 let current=links.filter(a=>$(a.hash).getBoundingClientRect().top<155).pop()
 if(innerHeight+scrollY>=document.body.scrollHeight-3)current=links.at(-1)
 links.forEach(a=>a.classList.toggle('active',a===current))
}
addEventListener('scroll',active);active()
const modal=$('dialog')
function show(html){$('#content').innerHTML=html;modal.showModal();modal.scrollTop=0}
$('#close').onclick=()=>modal.close()
modal.onclick=e=>{if(e.target===modal&&!modal.matches(':hover'))modal.close()}
all('[data-join]').forEach(b=>b.onclick=()=>show($('#join').innerHTML))
function detail(e){
 show('<div class="label">'+e.date+'</div><h2 id="title">'+e.name+'</h2><p>'+e.place+' · '+e.n+' participants<br>'+e.fmt+'</p><h3>Résultat</h3><p>'+e.result+'</p>'+
 (e.url?'<a target="_blank" rel="noopener" class="link" href="'+e.url+'">Consulter '+(e.online?'Lichess':'Chess-Results')+'</a>':'')+
 (e.rank.length?'<h3>Classement final</h3><table><tr><th>Rang</th><th>Joueur</th><th>Pts</th></tr>'+e.rank.map(([name,pts],i)=>'<tr><td>'+(i+1)+'</td><td>'+name+'</td><td>'+pts+'</td></tr>').join('')+'</table>':''))
}
$('#may').onclick=()=>detail(events.find(e=>e.key===20260501))
let filter=0,count=5
function render(){
 const list=events.filter(e=>!filter||e.online===(filter===2))
 $('#results').replaceChildren(...list.slice(0,count).map(e=>{
 const b=document.createElement('button');b.className='event'
 b.innerHTML='<span>'+e.date+'</span><b>'+e.name+'</b><span>'+e.place+'</span><span>'+e.n+' joueurs</span><i>'+icon('chevron')+'</i>'
 b.onclick=()=>detail(e);return b}))
 $('#more').textContent=count>=list.length?'Réduire la liste':'Voir plus de tournois'
}
all('.filters button').forEach((el,i)=>el.onclick=()=>{filter=i;count=5;all('.filters button').forEach(b=>b.setAttribute('aria-pressed',b===el));render()})
$('#more').onclick=()=>{if(count>=events.filter(e=>!filter||e.online===(filter===2)).length){count=5;$('#tournois').scrollIntoView()}else count+=8;render()}
render()
const pieces={g8:'♚',f7:'♟',g7:'♟',h7:'♟',g1:'♚',a1:'♜'}
let solved=false
function draw(){
 $('#board').replaceChildren()
 for(let i=0;i<64;i++){
 const sq='abcdefgh'[i%8]+(8-Math.floor(i/8)),b=document.createElement('button')
 b.className=((i+Math.floor(i/8))%2?'dark ':'')+(sq.endsWith('1')||solved&&sq==='a8'?'white ':'')+(sq===(solved?'a8':'a1')?'sel':'')
 b.textContent=pieces[sq]||''
 b.setAttribute('aria-label',sq+' '+({'♚':'roi','♜':'tour','♟':'pion'}[pieces[sq]]||'')+(pieces[sq]?(b.classList.contains('white')?(sq.startsWith('a')?' blanche':' blanc'):' noir'):''))
 b.onclick=()=>{if(solved)return
 if(sq!=='a8'){$('#feedback').textContent='Essayez encore. La tour se déplace en ligne droite.';return}
 solved=true;delete pieces.a1;pieces.a8='♜';draw()
 $('#feedback').textContent='Bravo ! Ta8 mat. Les trois pions bloquent la fuite du roi noir.'
 $('#hint').textContent='Rejouer'}
 $('#board').append(b)}
}
$('#hint').onclick=()=>{if(solved){solved=false;delete pieces.a8;pieces.a1='♜';draw();$('#feedback').textContent='Les blancs jouent. Où déplacer la tour pour faire mat ?';$('#hint').textContent='Afficher un indice'}else $('#feedback').textContent='Visez la dernière rangée, celle du roi noir.'}
draw()
