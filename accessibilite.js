(() => {
  const root = document.documentElement
  const key = 'hamra-accessibilite-v1'
  const defaults = {size: 100, contrast: false, links: false, motion: false, spacing: false}
  const prefs = {...defaults}
  try {
    const saved = JSON.parse(localStorage.getItem(key))
    if (saved) for (const name of Object.keys(defaults)) {
      if (name === 'size' ? [100,125,150,175,200].includes(saved.size) : typeof saved[name] === 'boolean') prefs[name] = saved[name]
    }
  } catch {} // Storage is optional, including for the local presentation.
  const panel = document.querySelector('#access-panel')
  const open = document.querySelector('#access-open')
  const down = panel.querySelector('#smaller')
  const up = panel.querySelector('#larger')
  const inputs = panel.querySelectorAll('input')
  function apply(save=true) {
    root.dataset.size = prefs.size
    for (const input of inputs) {
      input.checked = prefs[input.name]
      root.classList.toggle('read-'+input.name, input.checked)
    }
    panel.querySelector('output').textContent = prefs.size+' %'
    down.setAttribute('aria-disabled',String(prefs.size === 100))
    up.setAttribute('aria-disabled',String(prefs.size === 200))
    if (save) {
      try { localStorage.setItem(key, JSON.stringify(prefs)) }
      catch { panel.querySelector('small').textContent = 'Ces réglages restent actifs sur cette page.' }
    }
  }
  apply(false)
  open.hidden = false
  open.onclick = () => panel.showModal()
  panel.querySelector('.dismiss').onclick = () => panel.close()
  panel.querySelector('.done').onclick = () => panel.close()
  panel.querySelector('.reset').onclick = () => {Object.assign(prefs, defaults);apply()}
  down.onclick = () => {if(prefs.size>100){prefs.size-=25;apply()}}
  up.onclick = () => {if(prefs.size<200){prefs.size+=25;apply()}}
  inputs.forEach(input => input.onchange = () => {prefs[input.name]=input.checked;apply()})
  panel.addEventListener('close',()=>open.focus({preventScroll:true}))
})()
