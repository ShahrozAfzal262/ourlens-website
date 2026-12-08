import img from '../images'

const steps = [
  { title: 'Answer a quick quiz', size: 'sm' },
  {
    title: 'Choose frame & lenses',
    text: 'Clear, blue-light, tinted or light-adaptive — mix and match without the guesswork.',
    size: 'lg',
  },
  { title: 'We craft them in-house', size: 'md' },
  { title: 'At your door in 2 days', size: 'sm' },
]

function Process() {
  return (
    <section className="section">
      <div className="container">
        <div className="section__head">
          <p className="eyebrow">How it works</p>
          <h2 className="title title--lg">
            Your new glasses in <em>four easy steps.</em>
          </h2>
        </div>

        <ol className="process">
          {steps.map((s, i) => (
            <li className={`step step--${s.size}`} key={s.title}>
              <div className="step__pics">
                <span className="step__num">0{i + 1}</span>
                {img.process[i].map((src) => (
                  <img key={src} src={src} alt="" data-zoom />
                ))}
              </div>
              <span className="step__brace">{'}'}</span>
              <div className="step__text">
                <h3>{s.title}</h3>
                {s.text && <p className="muted">{s.text}</p>}
              </div>
            </li>
          ))}
        </ol>

        <div className="center">
          <a href="#quiz" className="btn btn--lime">Start the Quiz</a>
        </div>
      </div>
    </section>
  )
}

export default Process
