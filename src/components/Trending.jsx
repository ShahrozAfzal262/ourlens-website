import img from '../images'
import Slider from './Slider'
import { PlayIcon } from './Icons'

const names = ['Aurora Round', 'Luna Cat-Eye', 'Nova Square', 'Orbit Oval', 'Atlas Browline', 'Vega Rectangle']

function Trending() {
  return (
    <section className="section section--tight-bottom">
      <div className="container section__head">
        <p className="eyebrow">Spotted on @ourlens</p>
        <h2 className="title title--lg">
          Worn by people <em>we adore.</em>
        </h2>
      </div>

      <Slider>
        {img.trending.map(([back, front], i) => (
          <article className="reel" key={back}>
            <img className="reel__back" src={back} alt={names[i]} data-zoom />
            <img className="reel__front" src={front} alt={names[i]} data-zoom />
            <span className="reel__play" aria-hidden="true">
              <PlayIcon width={16} height={16} />
            </span>
            <span className="reel__name">{names[i]}</span>
          </article>
        ))}
      </Slider>
    </section>
  )
}

export default Trending
