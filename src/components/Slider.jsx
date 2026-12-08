import { useRef } from 'react'
import { ArrowLeft, ArrowRight } from './Icons'

// Horizontal scroll row with lime prev / next buttons (used by Reviews and Trending)
function Slider({ children, className = '' }) {
  const track = useRef(null)

  const move = (dir) => {
    const el = track.current
    el.scrollBy({ left: dir * el.clientWidth * 0.6, behavior: 'smooth' })
  }

  return (
    <>
      <div className={`slider ${className}`} ref={track}>
        {children}
      </div>
      <div className="slider__btns">
        <button className="square-btn" onClick={() => move(-1)} aria-label="Previous">
          <ArrowLeft width={16} height={16} />
        </button>
        <button className="square-btn" onClick={() => move(1)} aria-label="Next">
          <ArrowRight width={16} height={16} />
        </button>
      </div>
    </>
  )
}

export default Slider
