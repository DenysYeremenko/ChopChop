(() => {
  const $ = id => document.getElementById(id)
  const host = window.webkit?.messageHandlers?.app
  const send = msg => host?.postMessage(msg)
  const batches = 32
  const total = recipe => batches * recipe.ingredients.reduce((n, [, cuts]) => n + cuts, 0)
  const key = 'chopchop.v1'
  let saved
  try { saved = JSON.parse(localStorage.getItem(key)) } catch {}
  const scale = saved?.strokes === batches ? 1 : batches
  const progress = recipes.map((r, i) => {
    const n = saved?.progress?.[i]
    return Number.isSafeInteger(n) && n >= 0 && n < total(r) / scale ? n * scale : 0
  })
  let index = recipes[saved?.index] && Number.isInteger(saved.index) ? saved.index : 0
  let completed = recipes.map((_, i) => saved?.completed?.[i] === true)
  let pin = saved?.pin === true
  let mode = 'local', resume = 'local', timer
  function save() {
    try { localStorage.setItem(key, JSON.stringify({index, strokes: batches, progress, completed, pin})) } catch {}
  }
  window.addEventListener('pagehide', save)
  document.addEventListener('visibilitychange', save)
  kitchen.mount($('art'))
  function render(animate = false) {
    const r = recipes[index]
    $('position').textContent = 'Salad ' + (index + 1) + ' / ' + recipes.length
    $('name').textContent = r.name
    let n = progress[index], current
    $('track').replaceChildren(...r.ingredients.map(([food, cuts, cut]) => {
      const budget = cuts * batches
      if (!current && n < budget) {
        current = food
        kitchen.show(food, cut, n % cuts, cuts, animate)
        $('batch').style.setProperty('--fill', (n % cuts) / cuts * 100 + '%')
      }
      const bar = document.createElement('i')
      bar.style.flex = cuts
      bar.style.setProperty('--fill', Math.max(0, Math.min(1, n / budget)) * 100 + '%')
      n -= budget
      return bar
    }))
    $('food').textContent = current.replace(/[-_]/g, ' ')
    $('count').textContent = progress[index] + ' / ' + total(r) + ' strokes'
  }
  function select(i) {
    index = i
    showCollection()
    render()
    save()
  }
  function dismiss() {
    clearTimeout(timer)
    $('celebration').hidden = true
    document.querySelector('main').inert = false
    document.activeElement?.blur()
  }
  $('skip').onclick = dismiss
  function celebrate(i) {
    dismiss()
    $('winner').textContent = recipes[i].name
    $('platter').replaceChildren(plate(i))
    $('openRecipe').onclick = () => { dismiss(); showRecipe(i) }
    $('celebration').hidden = false
    document.querySelector('main').inert = true
    $('celebration').focus()
    timer = setTimeout(dismiss, 5000)
  }
  window.nativeChop = (count = 1) => {
    if (mode === 'paused' || $('panel').open || !Number.isSafeInteger(count) || count < 1) return
    while (count > 0) {
      const remaining = total(recipes[index]) - progress[index]
      // Animate small input bursts individually. Skip stale frames after a long backlog.
      const step = count <= 4 ? 1 : Math.min(count, remaining)
      progress[index] += step
      count -= step
      if (step === remaining) {
        completed[index] = true
        progress[index] = 0
        celebrate(index)
        const next = completed.indexOf(false)
        index = next < 0 ? (index + 1) % recipes.length : next
        showCollection()
        render()
      } else render(step === 1)
    }
    save()
  }
  window.nativeStatus = status => {
    if (status !== 'paused') resume = status
    mode = document.body.dataset.mode = status
    $('mode').textContent = ({local:'Type or click here', global:'Listening across apps', paused:'Paused', denied:'Local only · Check access'})[mode]
    if (panel.open && $('welcome')) welcomeActions()
    $('pause').textContent = mode === 'paused' ? 'Resume' : 'Pause'
  }
  $('pause').onclick = () => {
    const target = mode === 'paused' ? resume : 'paused'
    if (host) send(({paused:'pause',global:'enable'})[target] || 'local')
    else nativeStatus(target)
    $('pause').blur()
  }
  const panel = $('panel')
  function openPanel(title) {
    $('title').textContent = title
    $('content').replaceChildren()
    if (!panel.open) panel.showModal()
    panel.scrollTop = 0
  }
  function option(label, action, active) {
    const b = document.createElement('button')
    b.textContent = label
    b.classList.toggle('active', !!active)
    b.onclick = () => { closePanel(); action() }
    $('content').append(b)
  }
  const plates = []
  function plate(i) {
    const image = new Image()
    image.alt = recipes[i].name
    image.src = plates[i] ??= kitchen.plate(recipes[i])
    return image
  }
  window.nativeWelcome = () => {
    openPanel('Welcome to ChopChop')
    const welcome = document.createElement('div')
    welcome.id = 'welcome'
    welcome.innerHTML = '<div></div><h3>Type. Click. Chop.</h3><p>Each key press or click cuts a piece. Finish a salad to unlock its recipe. Collect all 24!</p><p>Allow <b>Input Monitoring</b> to chop while you work in other apps. Only counts reach the game. Your text and click positions stay private.</p>'
    welcome.firstChild.append(plate(1),plate(0),plate(17))
    $('content').append(welcome)
    requestAnimationFrame(() => requestAnimationFrame(() => {
      send(panel.open && $('welcome') ? 'welcomeReady' : 'local')
    }))
  }
  function welcomeActions() {
    $('content').querySelectorAll('button').forEach(button => button.remove())
    if (mode === 'global') option('Start chopping across apps', () => {}, true)
    else option('Open Input Monitoring settings', () => send('settings'), true)
    option('Only in this window', () => send('local'))
  }
  function showRecipe(i, fromBook = panel.open) {
    if (!completed[i]) return
    const recipe = recipes[i]
    openPanel(recipe.name)
    const dish = plate(i)
    dish.className = 'dish'
    const card = document.createElement('article')
    card.innerHTML = '<h3>Ingredients <small>Serves 2</small></h3><dl></dl><h3>Directions</h3><ol></ol>'
    for (const [ingredient, amount] of recipe.servesTwo) {
      const term = document.createElement('dt')
      const quantity = document.createElement('dd')
      term.textContent = ingredient
      quantity.textContent = amount
      card.querySelector('dl').append(term,quantity)
    }
    for (const step of recipe.steps) {
      const li = document.createElement('li')
      li.textContent = step
      card.querySelector('ol').append(li)
    }
    const preview = document.createElement('div')
    preview.className = 'preview'
    preview.append(dish)
    const earned = recipes.map((_, j) => j).filter(j => completed[j])
    const at = earned.indexOf(i)
    if (at >= 0 && earned.length > 1) {
      for (const direction of [-1, 1]) {
        const button = document.createElement('button')
        button.textContent = direction < 0 ? '‹' : '›'
        const label = direction < 0 ? 'Previous salad' : 'Next salad'
        button.setAttribute('aria-label', label)
        button.onclick = () => {
          showRecipe(earned[(at + direction + earned.length) % earned.length], fromBook)
          previewButton(direction).focus({preventScroll:true})
        }
        if (direction < 0) preview.prepend(button)
        else preview.append(button)
      }
    }
    $('content').append(preview,card)
    if (fromBook) option('Back to recipes', () => $('book').click())
    if (i !== index) option('Chop again', () => select(i))
  }
  function previewButton(direction) {
    return panel.querySelector(direction < 0 ? '.preview button:first-child' : '.preview button:last-child')
  }
  function thumbnail(i, caption) {
    const button = document.createElement('button')
    const name = recipes[i].name
    button.append(plate(i), String(i + 1).padStart(2, '0'))
    button.setAttribute('aria-label', (i + 1) + '. ' + name + (completed[i] ? '' : ', locked'))
    if (i === index) button.setAttribute('aria-current', 'step')
    if (completed[i]) {
      button.title = 'View ' + name
      button.onclick = () => showRecipe(i)
    } else {
      button.setAttribute('aria-disabled', 'true')
      const lock = document.createElement('span')
      lock.className = 'lock'
      button.append(lock)
      button.onclick = () => button.blur()
    }
    if (caption) {
      button.onmouseenter = button.onfocus = () => { caption.textContent = name }
      button.onmouseleave = button.onblur = () => { caption.textContent = 'Chopping · ' + recipes[index].name }
    } else if (!completed[i]) button.title = name
    return button
  }
  function showCollection() {
    const strip = $('served')
    strip.replaceChildren(...recipes.map((_, i) => thumbnail(i)))
    const active = strip.children[index]
    strip.scrollLeft = active.offsetLeft - strip.clientWidth / 2 + active.offsetWidth / 2
  }
  showCollection()
  function closePanel() {
    panel.close()
    document.activeElement?.blur()
  }
  $('close').onclick = closePanel
  panel.oncancel = event => { event.preventDefault(); closePanel() }
  $('book').onclick = () => {
    openPanel('Recipes · ' + completed.filter(Boolean).length + '/' + recipes.length)
    const gallery = document.createElement('div')
    gallery.className = 'gallery'
    const caption = document.createElement('div')
    caption.className = 'caption'
    caption.textContent = 'Chopping · ' + recipes[index].name
    recipes.forEach((_, i) => gallery.append(thumbnail(i, caption)))
    $('content').append(caption, gallery)
  }
  $('options').onclick = $('mode').onclick = () => {
    openPanel('Settings')
    $('content').textContent = host ?
      'Across apps requires macOS Input Monitoring. Only the number of presses reaches the game. Progress stays on this Mac.' :
      'Browser demo · Type or click in this tab to chop. The macOS app also works while you use other apps.'
    if (host) {
      option('Only in this window', () => send('local'), mode === 'local')
      option('Enable across apps', () => send('enable'), mode === 'global')
      option('Open Input Monitoring settings', () => send('settings'))
      option(pin ? 'Unpin window' : 'Keep window on top', () => { pin = !pin; send(pin ? 'pin' : 'unpin'); save() })
    }
    option('Restart this salad', () => { progress[index] = 0; select(index) })
  }
  window.addEventListener('keydown', e => {
    if (e.metaKey || e.ctrlKey) return
    if (panel.open && ['ArrowLeft','ArrowRight'].includes(e.key)) {
      e.preventDefault()
      if (!e.repeat) previewButton(e.key === 'ArrowLeft' ? -1 : 1)?.click()
      return
    }
    if (!$('celebration').hidden && e.key === 'Escape') {
      dismiss()
      return
    }
    if (e.repeat || e.target.closest('button')) return
    if (!['Shift','Control','Meta','Alt','CapsLock','Fn'].includes(e.key)) nativeChop()
  })
  window.addEventListener('mousedown', e => {
    if (!e.target.closest('button')) nativeChop()
  })
  window.smokeTest = () => {
    if ($('welcome')) closePanel()
    select(0)
    progress[0] = 0
    const board = $('art')
    board.dispatchEvent(new KeyboardEvent('keydown', {bubbles:true}))
    board.dispatchEvent(new KeyboardEvent('keydown', {bubbles:true, repeat:true}))
    board.dispatchEvent(new MouseEvent('mousedown', {bubbles:true}))
    $('pause').dispatchEvent(new MouseEvent('mousedown', {bubbles:true}))
    return progress[0] === 2 && !!$('art').querySelector('svg') && $('count').textContent.startsWith('2 /')
  }
  render()
  nativeStatus('local')
  if (pin) send('pin')
  send('ready')
})()
