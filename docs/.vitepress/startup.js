// Runs before the SSR body is parsed. Only remember the last tap on a known
// control. Native links, details, forms and clipboard actions keep their defaults.
(() => {
  let pending, field, query
  const controls = [
    '.VPLocalNav button', '.VPNavBarSearch button', '.VPNavBarHamburger',
    '.VPSidebar .item[role="button"]', '.rt-trigger', '.lesson-start button',
    '.watch-brief nav button', '.study-bar button', '.visual button', '.atlas button',
    '.vp-doc img:not([data-no-zoom])'
  ].join(',')

  function reset() {
    pending?.removeAttribute('data-wkb-wait')
    pending = null
  }
  function tap(event) {
    reset()
    if (!event.isTrusted || !(event.target instanceof Element) || event.target.closest('a, summary, form')) return
    // The outline's button is replaced once VitePress knows the article headings.
    pending = event.target.closest('.VPLocalNavOutlineDropdown') || event.target.closest(controls)
    pending?.setAttribute('data-wkb-wait', '')
  }
  function edit(event) {
    if (!(event.target instanceof HTMLInputElement) || !event.target.matches('.finder input[type="search"]')) return
    reset()
    field = event.target
    query = field.value
  }
  function cancel(event) {
    if (event.key === 'Escape') reset()
  }
  function finish(event) {
    document.removeEventListener('click', tap, true)
    document.removeEventListener('input', edit, true)
    document.removeEventListener('keydown', cancel)
    document.removeEventListener('wkb:ready', finish)
    window.removeEventListener('pagehide', finish)
    const target = pending
    reset()
    if (event.type !== 'wkb:ready') return
    if (field?.isConnected && !field.composing) {
      field.value = query
      field.dispatchEvent(new Event('input', { bubbles: true }))
    }
    if (!target?.isConnected) return
    if (target.matches('.VPLocalNavOutlineDropdown')) target.querySelector('button')?.click()
    else target.click()
  }
  document.addEventListener('click', tap, true)
  document.addEventListener('input', edit, true)
  document.addEventListener('keydown', cancel)
  document.addEventListener('wkb:ready', finish)
  window.addEventListener('pagehide', finish)
})()
