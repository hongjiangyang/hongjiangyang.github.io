const media = document.querySelector('.hero-media')
const art = media.querySelector('svg')
const control = document.querySelector('.motion')
const reduce = matchMedia('(prefers-reduced-motion: reduce)')
let playing = !reduce.matches
let inView = true

// Match the cover crop of the unmodified background at every breakpoint.
function alignArt() {
  const scale = Math.max(media.clientWidth / 1902, media.clientHeight / 827)
  const x = parseFloat(getComputedStyle(media).backgroundPositionX.split(',')[1]) / 100
  Object.assign(art.style, {
    width: 1902 * scale + 'px', height: 827 * scale + 'px',
    left: (media.clientWidth - 1902 * scale) * x + 'px',
    top: (media.clientHeight - 827 * scale) / 2 + 'px'
  })
}
function updateMotion() {
  control.textContent = playing ? 'Ⅱ  Pause motion' : '▷  Play motion'
  art.toggleAttribute('hidden', !playing || !inView || document.hidden)
}
new ResizeObserver(alignArt).observe(media)
new IntersectionObserver(([entry]) => {
  inView = entry.isIntersecting
  updateMotion()
}).observe(media)
control.onclick = () => { playing = !playing; updateMotion() }
reduce.onchange = () => { playing = !reduce.matches; updateMotion() }
document.addEventListener('visibilitychange', updateMotion)
control.hidden = false
alignArt()
updateMotion()

const sections = [...document.querySelectorAll('main > section[id]')]
const links = document.querySelectorAll('nav a')
function highlight() {
  const active = sections.filter(section => section.getBoundingClientRect().top <= innerHeight * .35).pop()
  const id = innerHeight + scrollY >= document.documentElement.scrollHeight - 2 ? 'contact' : active?.id
  for (const link of links) {
    if (link.hash === '#' + id || (id === 'brain-atlas' && link.getAttribute('href') === 'brain-atlas/')) link.setAttribute('aria-current', 'location')
    else link.removeAttribute('aria-current')
  }
}
addEventListener('scroll', highlight, {passive:true})
highlight()
