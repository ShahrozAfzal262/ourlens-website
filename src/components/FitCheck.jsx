import img from '../images'
import { TrophyIcon, DropIcon, GlassesIcon } from './Icons'

function FitCheck() {
  return (
    <section className="fit" id="try-on">
      <div className="container section__head">
        <p className="eyebrow">Virtual try-on</p>
        <h2 className="title title--lg">
          Try every frame <em>without leaving</em> your sofa.
        </h2>
        <p className="muted">
          Turn on your camera, tap a frame and see the real size on your face — instantly, in
          your browser, nothing to download.
        </p>
      </div>

      <div className="fit__visual">
        <div className="group">
          {img.fitGroup.map((src) => (
            <img key={src} src={src} alt="Ourlens customer" data-zoom />
          ))}
        </div>
        <span className="tag tag--a">
          <span className="tag__icon tag__icon--lime"><GlassesIcon width={14} height={14} /></span>
          Perfect Fit
        </span>
        <span className="tag tag--b">
          <span className="tag__icon tag__icon--yellow"><TrophyIcon width={14} height={14} /></span>
          All-day Comfort
        </span>
        <span className="tag tag--c">
          <span className="tag__icon tag__icon--pink"><DropIcon width={14} height={14} /></span>
          Scratch Resistant
        </span>
      </div>
    </section>
  )
}

export default FitCheck
