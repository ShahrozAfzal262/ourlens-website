import img from '../images'
import Slider from './Slider'
import { StarIcon } from './Icons'

const quotes = [
  {
    text: 'I work on screens all day and my eyes finally feel rested in the evening. Wish I had switched sooner.',
    who: 'Hamza R., 31 · Nova Square',
  },
  {
    text: 'Dropped them twice on a hiking trip and not a single scratch. They look as good as day one.',
    who: 'Ayesha M., 26 · Luna Cat-Eye',
  },
  {
    text: 'The try-on was spot on. What I saw on my phone is exactly what arrived two days later.',
    who: 'Fatima K., 24 · Aurora Round',
  },
]

function Reviews() {
  return (
    <section className="section" id="reviews">
      <div className="container section__head">
        <p className="eyebrow">Real stories</p>
        <h2 className="title title--lg">
          9,800+ happy faces <em>and counting.</em>
        </h2>
      </div>

      <Slider>
        {quotes.map((q, i) => (
          <div className="review-pair" key={q.who}>
            <div className="review-photo">
              <img src={img.reviews[i]} alt="" data-zoom />
              <span className="rating rating--light"><StarIcon width={12} height={12} /> 4.9</span>
            </div>
            <div className="review-card">
              <span className="review-card__mark">“</span>
              <p>{q.text}</p>
              <div className="review-card__who">
                <img src={img.avatars[i]} alt="" />
                <span>{q.who}</span>
              </div>
            </div>
          </div>
        ))}
      </Slider>
    </section>
  )
}

export default Reviews
