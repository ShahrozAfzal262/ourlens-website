import { useState } from 'react'
import products from '../products'
import { useCart } from '../cart'
import ProductModal from './ProductModal'
import { BagIcon, StarIcon } from './Icons'

function Products() {
  const [active, setActive] = useState(null)
  const { add } = useCart()

  const quickAdd = (e, p) => {
    e.stopPropagation() // don't open the product window
    add(p)
  }

  return (
    <section className="section" id="shop">
      <div className="container">
        <div className="section__head">
          <p className="eyebrow">Bestsellers</p>
          <h2 className="title title--lg">
            Find the frame that <em>feels like you.</em>
          </h2>
          <p className="muted">
            Every pair arrives ready for your prescription — pick clear, blue-light or tinted
            lenses at checkout.
          </p>
        </div>

        <div className="products">
          {products.map((p) => (
            <article
              className="product"
              key={p.id}
              onClick={() => setActive(p)}
              tabIndex={0}
              onKeyDown={(e) => e.key === 'Enter' && setActive(p)}
            >
              <img src={p.image} alt={p.name} />
              <button className="product__bag" onClick={(e) => quickAdd(e, p)} aria-label={`Add ${p.name} to bag`}>
                <BagIcon width={16} height={16} />
              </button>
              <span className="product__view">Quick view</span>
              <div className="product__info">
                <span className="rating"><StarIcon width={12} height={12} /> {p.rating}</span>
                <div className="product__row">
                  <h3>{p.name}</h3>
                  <span className="product__price">${p.price}</span>
                </div>
                <p>{p.info}</p>
              </div>
            </article>
          ))}
        </div>

        <div className="center">
          <a href="#" className="btn btn--lime">View All Frames</a>
        </div>
      </div>

      {active && <ProductModal product={active} onClose={() => setActive(null)} />}
    </section>
  )
}

export default Products
