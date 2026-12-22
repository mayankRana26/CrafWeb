// Scroll-in "fly" animation: elements arrive from left, right, top and bottom.
const TARGETS = [
  'main h2',
  'main .eyebrow',
  'main .panel',
  'main .card',
  'main .classcard',
  'main .pcard',
  'main .logocard',
  'main .faq',
  'main .modules li',
  'main article',
].join(',')
const SIDES = ['l', 'r', 't', 'b']
// vertical offset (in screen heights) used by the hidden state, see styles.css
const DY = { l: 0, r: 0, t: -0.45, b: 0.45 }

export function flyIn() {
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return
  const pending = new Set()
  function show(el) {
    el.setAttribute('data-in', '')
    setTimeout(() => {
      el.removeAttribute('data-fly')
      el.removeAttribute('data-in')
      el.removeAttribute('data-d')
    }, 1900)
  }
  let queued = false
  function check() {
    queued = false
    const vh = innerHeight
    pending.forEach((el) => {
      // position the element would have WITHOUT the hidden-state offset
      const top = el.getBoundingClientRect().top - DY[el.dataset.fly] * vh
      if (top < vh * 0.92) {
        pending.delete(el)
        show(el)
      }
    })
    if (!pending.size) {
      removeEventListener('scroll', request)
      removeEventListener('resize', request)
    }
  }
  function request() {
    if (!queued) {
      queued = true
      requestAnimationFrame(check)
    }
  }
  document.documentElement.classList.add('fly')
  document.querySelectorAll(TARGETS).forEach((el) => {
    if (el.closest('.cartbox, .logoloop, header, footer')) return
    if (el.parentElement.closest('[data-fly]')) return
    const i = [...el.parentElement.children].indexOf(el)
    el.setAttribute('data-fly', SIDES[i % 4])
    el.setAttribute('data-d', String(i % 4))
    pending.add(el)
  })
  addEventListener('scroll', request, { passive: true })
  addEventListener('resize', request)
  request()
}