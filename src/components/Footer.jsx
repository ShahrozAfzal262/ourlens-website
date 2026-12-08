import { useState } from 'react'
import img from '../images'
import { MailIcon, PhoneIcon, PinIcon } from './Icons'

const socials = [
  { name: 'YouTube', d: 'M3 8a3 3 0 0 1 3-3h12a3 3 0 0 1 3 3v8a3 3 0 0 1-3 3H6a3 3 0 0 1-3-3V8Zm7 1v6l5-3-5-3Z' },
  { name: 'Instagram', d: 'M4 8a4 4 0 0 1 4-4h8a4 4 0 0 1 4 4v8a4 4 0 0 1-4 4H8a4 4 0 0 1-4-4V8Zm8 8a4 4 0 1 0 0-8 4 4 0 0 0 0 8Zm5-9.5v.01' },
  { name: 'LinkedIn', d: 'M4 4h16v16H4V4Zm4 6v6m0-8.5v.01M12 16v-6m0 2.5a2.5 2.5 0 0 1 5 0V16' },
  { name: 'Facebook', d: 'M4 4h16v16H4V4Zm10 16v-7h2.5M14 20V9.5A2.5 2.5 0 0 1 16.5 7H17m-5 6h5' },
  { name: 'X', d: 'M5 4l14 16M19 4 5 20' },
]

const nav = ['Collection', 'Our Lab', 'Try-On', 'Stories', 'Impact']
const shop = ['Screen glasses', 'Sunglasses', 'Reading glasses', 'New arrivals', 'Gift cards']
const pay = ['VISA', 'Mastercard', 'Amex', 'PayPal', 'Apple Pay']

function Footer() {
  const [email, setEmail] = useState('')
  const [sent, setSent] = useState(false)

  const submit = (e) => {
    e.preventDefault()
    if (email) setSent(true)
  }

  return (
    <footer className="footer" id="impact">
      {/* Quiz banner */}
      <div className="quiz" id="quiz">
        <div className="group">
          {img.quizGroup.map((src) => (
            <img key={src} src={src} alt="" />
          ))}
        </div>
        <div className="quiz__content">
          <h2 className="title title--lg">
            Not sure what suits you? <em>Let us pick.</em>
          </h2>
          <p>
            Tell us about your face shape, style and screen time — we'll suggest three frames
            made for you, plus 15% off your first pair.
          </p>
          {sent ? (
            <p className="quiz__thanks">Done! Your 15% code is waiting in your inbox.</p>
          ) : (
            <form className="quiz__form" onSubmit={submit}>
              <label className="input">
                <MailIcon width={16} height={16} />
                <input
                  type="email"
                  placeholder="you@email.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                />
              </label>
              <button className="btn btn--lime">Claim 15% off</button>
            </form>
          )}
        </div>
      </div>

      <div className="container">
        <h2 className="footer__logo">Ourlens</h2>
        <div className="footer__socials">
          {socials.map((s) => (
            <a key={s.name} href="#" aria-label={s.name}>
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
                <path d={s.d} />
              </svg>
            </a>
          ))}
        </div>

        <div className="footer__cols">
          <div>
            <h4>Explore</h4>
            {nav.map((l) => <a key={l} href="#">{l}</a>)}
          </div>
          <div>
            <h4>Shop</h4>
            {shop.map((l) => <a key={l} href="#">{l}</a>)}
          </div>
          <div className="footer__contact">
            <h4><PhoneIcon width={15} height={15} /> Call or WhatsApp</h4>
            <p>+1 (555) 014-2290</p>
            <h4><MailIcon width={15} height={15} /> Email</h4>
            <p>hello@ourlens.com</p>
            <h4><PinIcon width={15} height={15} /> Location</h4>
            <p>12 Optic Lane, Austin, TX</p>
          </div>
        </div>

        {/* Glasses resting on a white display tray */}
        <div className="tray">
          <svg width="0" height="0" aria-hidden="true" style={{ position: 'absolute' }}>
            {/* turns the near-white photo background transparent, keeps frames and tinted lenses */}
            <filter id="knockout" colorInterpolationFilters="sRGB">
              <feColorMatrix
                type="matrix"
                values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  -6 -6 -6 17 0"
              />
            </filter>
          </svg>
          <div className="tray__pair">
            {img.footerGlasses.map((src, i) => (
              <img
                key={src}
                className={`tray__glasses tray__glasses--${i + 1}`}
                src={src}
                alt="Ourlens frame on a display tray"
                data-zoom
              />
            ))}
          </div>
          <div className="tray__plate">
            <span className="tray__top" />
            <span className="tray__edge" />
          </div>
          <span className="tray__shadow" />
        </div>

        <div className="footer__bottom">
          <span>© 2026 Ourlens. All rights reserved.</span>
          <div className="footer__legal">
            <a href="#">Privacy</a>
            <a href="#">Terms</a>
            <a href="#">Accessibility</a>
          </div>
          <div className="footer__pay">
            {pay.map((p) => <span key={p}>{p}</span>)}
          </div>
        </div>
      </div>
    </footer>
  )
}

export default Footer
