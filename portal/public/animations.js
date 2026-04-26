;(function () {
  // Activate JS-driven animation system
  document.body.classList.add('js-anim')

  // Elements that reveal on scroll
  var targets = document.querySelectorAll(
    '.card, .stat, h2, .timeline-item, .bio-block, .buttons'
  )

  targets.forEach(function (el) {
    el.classList.add('anim-target')
  })

  // Stagger direct children of multi-column containers
  document.querySelectorAll('.grid-2, .grid-3, .about-grid, .stats, .video-grid').forEach(function (container) {
    Array.from(container.querySelectorAll(':scope > *')).forEach(function (child, i) {
      child.style.setProperty('--anim-delay', (i * 80) + 'ms')
    })
  })

  // Observe and reveal
  var observer = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (entry.isIntersecting) {
        entry.target.classList.add('anim-in')
        observer.unobserve(entry.target)
      }
    })
  }, { threshold: 0.08, rootMargin: '0px 0px -30px 0px' })

  targets.forEach(function (el) {
    observer.observe(el)
  })
})()
