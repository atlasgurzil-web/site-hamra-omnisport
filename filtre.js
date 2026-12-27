document.querySelector('#mode').hidden=false
document.querySelector('#filter').onchange=e=>{
 const idx=e.target.selectedIndex
 document.querySelectorAll('details').forEach(d=>d.hidden=idx!==0 && +d.dataset.mode!==idx)
}
