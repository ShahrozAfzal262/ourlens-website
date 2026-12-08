import { useEffect } from 'react'
import { useCart } from '../cart'
import { BagIcon, CloseIcon } from './Icons'

function CartDrawer() {
  const { items, isOpen, close, setQty, remove, total } = useCart()

  useEffect(() => {
    if (!isOpen) return
    const onKey = (e) => e.key === 'Escape' && close()
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [isOpen, close])

  return (
    <div className={`drawer ${isOpen ? 'is-open' : ''}`} aria-hidden={!isOpen}>
      <div className="drawer__backdrop" onClick={close} />
      <aside className="drawer__panel" role="dialog" aria-label="Your bag">
        <div className="drawer__head">
          <h3>Your Bag ({items.reduce((n, i) => n + i.qty, 0)})</h3>
          <button className="modal__close modal__close--static" onClick={close} aria-label="Close bag">
            <CloseIcon />
          </button>
        </div>

        {items.length === 0 ? (
          <div className="drawer__empty">
            <BagIcon width={40} height={40} />
            <p>Your bag is empty.</p>
            <a href="#shop" className="btn btn--lime" onClick={close}>Browse Frames</a>
          </div>
        ) : (
          <>
            <ul className="drawer__list">
              {items.map((it) => (
                <li key={it.key} className="cart-item">
                  <img src={it.image} alt="" />
                  <div className="cart-item__info">
                    <strong>{it.name}</strong>
                    <span>{it.lens.label} lenses</span>
                    <div className="qty qty--sm">
                      <button onClick={() => setQty(it.key, it.qty - 1)} aria-label="Less">−</button>
                      <span>{it.qty}</span>
                      <button onClick={() => setQty(it.key, it.qty + 1)} aria-label="More">+</button>
                    </div>
                  </div>
                  <div className="cart-item__side">
                    <strong>${it.unit * it.qty}</strong>
                    <button onClick={() => remove(it.key)}>Remove</button>
                  </div>
                </li>
              ))}
            </ul>

            <div className="drawer__foot">
              <div className="drawer__total">
                <span>Subtotal</span>
                <strong>${total}</strong>
              </div>
              <p className="muted">Shipping is free. Taxes calculated at checkout.</p>
              <button className="btn btn--lime drawer__checkout">Checkout</button>
            </div>
          </>
        )}
      </aside>
    </div>
  )
}

export default CartDrawer
