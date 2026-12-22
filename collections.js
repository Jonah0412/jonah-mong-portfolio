// Start with a mix of sectors. Without JavaScript, all the links remain visible.
const directory = document.querySelector('.web-directory')
const filters = [...directory.querySelectorAll('[data-filter]')]
const entries = [...directory.querySelectorAll('[data-sector]')]
const toggle = directory.querySelector('#web-toggle')
const summary = directory.querySelector('#web-count')
const narrow = matchMedia('(max-width: 600px)')
let sector = 'all'
let expanded = false

function showSites() {
  const limit = narrow.matches ? 3 : 6
  let total = 0
  for (const entry of entries) {
    const matches = sector === 'all' || entry.dataset.sector === sector
    if (matches) total++
    entry.hidden = !matches || (!expanded && total > limit)
  }
  for (const button of filters) {
    button.setAttribute('aria-pressed', button.dataset.filter === sector)
  }
  summary.textContent = (expanded ? total : Math.min(limit, total)) + ' of ' + total + ' websites'
  toggle.textContent = expanded ? 'Show fewer' : 'Show all ' + total
  toggle.hidden = total <= limit
  toggle.setAttribute('aria-expanded', expanded)
}

for (const button of filters) {
  button.addEventListener('click', () => {
    sector = button.dataset.filter
    expanded = false
    showSites()
  })
}
toggle.addEventListener('click', () => {
  expanded = !expanded
  showSites()
  if (expanded) {
    const firstExtra = directory.querySelectorAll('li:not([hidden])')[narrow.matches ? 3 : 6]
    if (firstExtra) {
      firstExtra.tabIndex = -1
      const target = firstExtra.querySelector('a') || firstExtra
      target.focus({preventScroll: true})
      target.scrollIntoView({block: 'nearest', behavior: 'instant'})
    }
  } else {
    directory.scrollIntoView({block: 'start', behavior: 'instant'})
    directory.querySelector('[aria-pressed="true"]').focus({preventScroll: true})
  }
})
narrow.addEventListener('change', showSites)
showSites()

const episodes = document.querySelector('#episode-list')
const [back, forward] = document.querySelectorAll('.reel-tools button')
const reduced = matchMedia('(prefers-reduced-motion: reduce)')
function updateArrows() {
  back.disabled = episodes.scrollLeft < 2
  forward.disabled = episodes.scrollWidth - episodes.clientWidth - episodes.scrollLeft < 2
}
function move(direction) {
  const [first, second] = episodes.children
  const step = second.offsetLeft - first.offsetLeft
  const count = Math.max(1, Math.floor(episodes.clientWidth / step))
  episodes.scrollBy({left: step * count * direction, behavior: reduced.matches ? 'instant' : 'smooth'})
}
back.addEventListener('click', () => move(-1))
forward.addEventListener('click', () => move(1))
episodes.addEventListener('scroll', updateArrows, {passive:true})
episodes.addEventListener('keydown', event => {
  if (!['ArrowLeft', 'ArrowRight', 'Home', 'End'].includes(event.key)) return
  const current = event.target.closest('li')
  if (!current) return
  event.preventDefault()
  const target = {ArrowLeft: current.previousElementSibling, ArrowRight: current.nextElementSibling,
    Home: episodes.firstElementChild, End: episodes.lastElementChild}[event.key]
  target?.querySelector('a').focus({preventScroll:true})
  target?.scrollIntoView({inline:'nearest', block:'nearest', behavior:reduced.matches?'instant':'smooth'})
})
new ResizeObserver(updateArrows).observe(episodes)
updateArrows()
