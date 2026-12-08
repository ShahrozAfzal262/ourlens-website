import { useEffect } from 'react'

// Elements that fade + slide up the first time they scroll into view
const SELECTOR = [
  '.section__head',
  '.research__text',
  '.research__media',
  '.product',
  '.fit__visual',
  '.step',
  '.review-pair',
  '.reel',
  '.quiz__content',
  '.footer__logo',
  '.footer__cols > div',
  '.center',
].join(',')

export default function useReveal() {
  useEffect(() => {
    const els = [...document.querySelectorAll(SELECTOR)]

    els.forEach((el) => {
      el.classList.add('reveal')
      // small stagger for items that sit side by side
      const siblings = [...el.parentElement.children].filter((c) => c.matches(SELECTOR))
      const i = siblings.indexOf(el)
      el.style.transitionDelay = `${Math.min(i, 5) * 90}ms`
    })

    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible')
            io.unobserve(entry.target)
          }
        })
      },
      { threshold: 0.12, rootMargin: '0px 0px -40px 0px' },
    )

    els.forEach((el) => io.observe(el))
    return () => io.disconnect()
  }, [])
}
