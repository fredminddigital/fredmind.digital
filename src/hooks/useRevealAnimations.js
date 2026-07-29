import { useEffect } from 'react'

export function useRevealAnimations() {
  useEffect(() => {
    const revealElements = document.querySelectorAll('[data-reveal]')
    const staggerElements = document.querySelectorAll('[data-reveal-stagger]')

    revealElements.forEach((element) => element.classList.add('reveal'))
    staggerElements.forEach((element) => element.classList.add('reveal-stagger'))

    if (!('IntersectionObserver' in window)) {
      revealElements.forEach((element) => element.classList.add('in-view'))
      staggerElements.forEach((element) => element.classList.add('in-view'))
      return undefined
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('in-view')
            observer.unobserve(entry.target)
          }
        })
      },
      { threshold: 0.12, rootMargin: '0px 0px -50px' },
    )

    revealElements.forEach((element) => observer.observe(element))
    staggerElements.forEach((element) => observer.observe(element))

    return () => observer.disconnect()
  }, [])
}
