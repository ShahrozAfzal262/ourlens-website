import { useEffect, useState } from 'react'
import { useCart } from '../cart'
import { BagIcon, GlassesIcon, MenuIcon, CloseIcon } from './Icons'

const links = [
  { label: 'Collection', href: '#shop' },
  { label: 'Our Lab', href: '#lab' },
  { label: 'Try-On', href: '#try-on' },
  { label: 'Stories', href: '#reviews' },
  { label: 'Impact', href: '#impact' },
]

function Navbar() {
  const cart = useCart()
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <header className={`nav ${scrolled ? 'is-scrolled' : ''}`}>
      <div className="container nav__inner">
        <a href="#" className="nav__logo">Ourlens</a>

        <nav className={`nav__links ${open ? 'is-open' : ''}`}>
          {links.map((l) => (
            <a key={l.label} href={l.href} onClick={() => setOpen(false)}>
              {l.label}
            </a>
          ))}
        </nav>

        <div className="nav__actions">
          <button className="pill pill--pink" aria-label="Open bag" onClick={cart.open}>
            <BagIcon width={15} height={15} /> (<span key={cart.count} className="pill__count">{cart.count}</span>)
          </button>
          <a href="#shop" className="btn btn--lime btn--sm">
            <span className="btn__icon"><GlassesIcon width={16} height={16} /></span>
            Buy Now
          </a>
          <button className="nav__toggle" onClick={() => setOpen(!open)} aria-label="Menu">
            {open ? <CloseIcon /> : <MenuIcon />}
          </button>
        </div>
      </div>
    </header>
  )
}

export default Navbar
