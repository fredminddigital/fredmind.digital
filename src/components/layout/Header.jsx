import { useEffect, useState } from 'react'
import { ArrowRight, Menu, X } from 'lucide-react'
import { navLinks } from '../../data/siteData'
import { Logo } from '../ui/Logo'

export function Header() {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [visible, setVisible] = useState(true)
  const [active, setActive] = useState('home')

  useEffect(() => {
    let lastScrollPosition = window.scrollY

    const handleScroll = () => {
      const currentScrollPosition = window.scrollY
      setScrolled(currentScrollPosition > 24)
      setVisible(currentScrollPosition < 90 || currentScrollPosition < lastScrollPosition || open)
      lastScrollPosition = currentScrollPosition

      let currentSection = 'home'
      const sectionIds = ['home', ...navLinks.map(({ id }) => id)]

      sectionIds.forEach((id) => {
        const section = document.getElementById(id)
        if (section && section.getBoundingClientRect().top <= 150) currentSection = id
      })

      setActive(currentSection)
    }

    handleScroll()
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [open])

  const closeMenu = () => setOpen(false)

  return (
    <header
      className={`dynamic-header sticky top-0 z-50 ${scrolled ? 'is-scrolled' : ''} ${visible ? 'is-visible' : 'is-hidden'}`}
    >
      <div className={`mx-auto flex max-w-7xl items-center justify-between px-5 lg:px-8 ${scrolled ? 'py-2.5' : 'py-4'}`}>
        <a href="#home" onClick={closeMenu} aria-label="Fredmind Digital home">
          <Logo compact={scrolled} />
        </a>

        <nav className="hidden items-center gap-8 text-sm font-semibold text-ink md:flex" aria-label="Main navigation">
          {navLinks.map(({ label, id }) => (
            <a key={id} href={`#${id}`} className={active === id ? 'active text-mint' : 'hover:text-mint'}>
              {label}
            </a>
          ))}
        </nav>

        <a
          href="#contact"
          className={`hidden items-center gap-1 rounded-lg bg-ink text-sm font-bold text-white md:inline-flex ${scrolled ? 'px-4 py-2.5' : 'px-5 py-3'}`}
        >
          Start Onboarding <ArrowRight size={16} />
        </a>

        <button
          type="button"
          className="menu-button grid h-10 w-10 place-items-center rounded-lg md:hidden"
          aria-expanded={open}
          aria-controls="mobile-navigation"
          aria-label="Toggle navigation"
          onClick={() => setOpen((current) => !current)}
        >
          <span className={open ? 'rotate-90' : ''}>{open ? <X /> : <Menu />}</span>
        </button>
      </div>

      <div id="mobile-navigation" className={`mobile-menu md:hidden ${open ? 'open' : ''}`}>
        <nav className="border-t border-line bg-paper/95 px-5 py-3 shadow-xl" aria-label="Mobile navigation">
          {navLinks.map(({ label, id }, index) => (
            <a
              key={id}
              href={`#${id}`}
              style={{ transitionDelay: `${index * 45}ms` }}
              onClick={closeMenu}
              className={`mobile-link block rounded-lg px-3 py-3 font-semibold ${active === id ? 'bg-mist text-mint' : 'text-ink'}`}
            >
              {label}
            </a>
          ))}
          <a
            href="#contact"
            onClick={closeMenu}
            className="mt-2 flex items-center justify-center gap-1 rounded-lg bg-ink px-5 py-3 font-bold text-white"
          >
            Start Onboarding <ArrowRight size={16} />
          </a>
        </nav>
      </div>
    </header>
  )
}
