import img from '../images'
import { GlassesIcon, PinIcon, StarIcon, ShieldIcon } from './Icons'

function Hero() {
  return (
    <section className="hero">
      <div className="hero__visual">
        <img src={img.hero} alt="Man wearing Ourlens glasses" data-zoom />

        <span className="tag tag--1 tag--line-right">
          <span className="tag__icon tag__icon--lime"><GlassesIcon width={14} height={14} /></span>
          Featherlight Titanium
        </span>
        <span className="tag tag--2 tag--line-left">
          <span className="tag__icon tag__icon--pink"><ShieldIcon width={14} height={14} /></span>
          Anti-glare coating
        </span>
        <span className="tag tag--3 tag--line-right">
          <span className="tag__icon tag__icon--yellow"><StarIcon width={14} height={14} /></span>
          4.9 from 9,800+ buyers
        </span>
      </div>

      <div className="hero__blob" />

      <div className="container hero__content">
        <p className="eyebrow">Handmade frames · Lab-made lenses</p>
        <h1 className="title title--xl">
          Frames that bring <em>your world</em>{' '}
          <br />
          back into <em>focus.</em>
        </h1>
        <div className="hero__btns">
          <a href="#shop" className="btn btn--lime btn--lg">
            <span className="btn__icon"><GlassesIcon width={16} height={16} /></span>
            <span>Explore Frames</span>
          </a>
          <a href="#quiz" className="btn btn--outline btn--lg">
            <PinIcon width={16} height={16} /> Find your fit in 60 seconds
          </a>
        </div>
      </div>
    </section>
  )
}

export default Hero
