import img from '../images'

function Research() {
  return (
    <section className="section research" id="lab">
      <div className="container research__grid">
        <div className="research__text">
          <p className="eyebrow eyebrow--left">Inside our lab</p>
          <h2 className="title title--lg">
            Ten years of <em>lens science</em> in every pair.
          </h2>
          <p className="muted">
            Our opticians test thousands of lens shapes every season, measuring how light
            bends at each edge so your vision stays crisp from corner to corner. The result:
            thinner lenses, less eye strain, and frames you forget you're wearing.
          </p>
        </div>

        <div className="research__media">
          <figure className="research__main">
            <img src={img.researchMain} alt="Man wearing Ourlens glasses" data-zoom />
            <figcaption>
              <strong>Why it matters</strong>
              <span>Ultra-thin 1.74 lenses — up to 40% slimmer than basic ones</span>
            </figcaption>
          </figure>
          <img className="research__side" src={img.researchSide} alt="Man in round glasses" data-zoom />
          <img className="research__float" src={img.floatingGlasses} alt="" />
        </div>
      </div>
    </section>
  )
}

export default Research
