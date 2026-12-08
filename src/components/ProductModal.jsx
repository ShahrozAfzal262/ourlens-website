import { useEffect, useState } from 'react'
import { useCart, lensOptions } from '../cart'
import { BagIcon, CloseIcon, StarIcon } from './Icons'

function ProductModal({ product, onClose }) {
  const { add } = useCart()
  const [lens, setLens] = useState(lensOptions[0])
  const [qty, setQty] = useState(1)

  useEffect(() => {
    const onKey = (e) => e.key === 'Escape' && onClose()
    document.body.style.overflow = 'hidden'
    window.addEventListener('keydown', onKey)
    return () => {
      document.body.style.overflow = ''
      window.removeEventListener('keydown', onKey)
    }
  }, [onClose])

  const price = product.price + lens.extra

  const addToBag = () => {
    add(product, lens, qty)
    onClose()
  }

  return (
    <div className="modal" onClick={onClose} role="dialog" aria-modal="true" aria-label={product.name}>
      <div className="modal__box" onClick={(e) => e.stopPropagation()}>
        <button className="modal__close" onClick={onClose} aria-label="Close">
          <CloseIcon />
        </button>

        <div className="modal__media">
          <img src={product.image.replace(/w=\d+/, 'w=1200')} alt={product.name} />
        </div>

        <div className="modal__body">
          <span className="rating rating--dark"><StarIcon width={12} height={12} /> {product.rating} · 2k+ reviews</span>
          <h3 className="modal__title">{product.name}</h3>
          <p className="modal__price">${price}</p>
          <p className="muted">{product.info}</p>
          <p className="modal__desc">{product.description}</p>

          <p className="modal__label">Lens type</p>
          <div className="chips">
            {lensOptions.map((o) => (
              <button
                key={o.id}
                className={`chip ${lens.id === o.id ? 'is-active' : ''}`}
                onClick={() => setLens(o)}
              >
                {o.label}
                <small>{o.extra ? `+$${o.extra}` : 'Free'}</small>
              </button>
            ))}
          </div>

          <p className="modal__label">Quantity</p>
          <div className="modal__actions">
            <div className="qty">
              <button onClick={() => setQty(Math.max(1, qty - 1))} aria-label="Less">−</button>
              <span>{qty}</span>
              <button onClick={() => setQty(qty + 1)} aria-label="More">+</button>
            </div>
            <button className="btn btn--lime modal__add" onClick={addToBag}>
              <BagIcon width={16} height={16} /> Add to Bag — ${price * qty}
            </button>
          </div>

          <ul className="modal__perks">
            <li>Free shipping &amp; 30-day returns</li>
            <li>Prescription lenses fitted in our lab</li>
          </ul>
        </div>
      </div>
    </div>
  )
}

export default ProductModal
