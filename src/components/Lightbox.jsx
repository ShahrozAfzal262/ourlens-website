import { useCallback, useEffect, useState } from 'react'
import { ArrowLeft, ArrowRight, CloseIcon } from './Icons'

// Bigger version of an Unsplash URL (local images stay as they are)
const large = (src) => src.replace(/w=\d+/, 'w=1800')

// Click any <img data-zoom> on the page to open it full screen.
function Lightbox() {
  const [list, setList] = useState([])
  const [index, setIndex] = useState(-1)
  const open = index >= 0

  useEffect(() => {
    const onClick = (e) => {
      const target = e.target.closest('img[data-zoom]')
      if (!target) return
      const all = [...document.querySelectorAll('img[data-zoom]')]
      setList(all.map((el) => ({ src: large(el.currentSrc || el.src), alt: el.alt })))
      setIndex(all.indexOf(target))
    }
    document.addEventListener('click', onClick)
    return () => document.removeEventListener('click', onClick)
  }, [])

  const close = useCallback(() => setIndex(-1), [])
  const go = useCallback(
    (dir) => setIndex((i) => (i + dir + list.length) % list.length),
    [list.length],
  )

  useEffect(() => {
    if (!open) return
    const onKey = (e) => {
      if (e.key === 'Escape') close()
      if (e.key === 'ArrowRight') go(1)
      if (e.key === 'ArrowLeft') go(-1)
    }
    document.body.style.overflow = 'hidden'
    window.addEventListener('keydown', onKey)
    return () => {
      document.body.style.overflow = ''
      window.removeEventListener('keydown', onKey)
    }
  }, [open, close, go])

  if (!open) return null
  const item = list[index]

  return (
    <div className="lightbox" onClick={close} role="dialog" aria-modal="true">
      <img key={item.src} className="lightbox__img" src={item.src} alt={item.alt} onClick={(e) => e.stopPropagation()} />

      <button className="lightbox__close" onClick={close} aria-label="Close">
        <CloseIcon />
      </button>
      <button className="lightbox__nav lightbox__nav--prev" onClick={(e) => { e.stopPropagation(); go(-1) }} aria-label="Previous image">
        <ArrowLeft />
      </button>
      <button className="lightbox__nav lightbox__nav--next" onClick={(e) => { e.stopPropagation(); go(1) }} aria-label="Next image">
        <ArrowRight />
      </button>
      <span className="lightbox__count">{index + 1} / {list.length}</span>
    </div>
  )
}

export default Lightbox
