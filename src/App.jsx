import { useCallback, useMemo, useState } from 'react'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Research from './components/Research'
import Products from './components/Products'
import FitCheck from './components/FitCheck'
import Process from './components/Process'
import Reviews from './components/Reviews'
import Trending from './components/Trending'
import Footer from './components/Footer'
import Lightbox from './components/Lightbox'
import CartDrawer from './components/CartDrawer'
import { CartContext, lensOptions } from './cart'
import useReveal from './useReveal'
import './App.css'

function App() {
  useReveal()

  const [items, setItems] = useState([])
  const [isOpen, setIsOpen] = useState(false)

  const add = useCallback((product, lens = lensOptions[0], qty = 1) => {
    const key = `${product.id}-${lens.id}`
    setItems((list) => {
      const found = list.find((i) => i.key === key)
      if (found) return list.map((i) => (i.key === key ? { ...i, qty: i.qty + qty } : i))
      return [...list, { key, name: product.name, image: product.image, lens, unit: product.price + lens.extra, qty }]
    })
    setIsOpen(true)
  }, [])

  const setQty = useCallback((key, qty) => {
    setItems((list) =>
      qty < 1 ? list.filter((i) => i.key !== key) : list.map((i) => (i.key === key ? { ...i, qty } : i)),
    )
  }, [])

  const remove = useCallback((key) => setItems((list) => list.filter((i) => i.key !== key)), [])
  const open = useCallback(() => setIsOpen(true), [])
  const close = useCallback(() => setIsOpen(false), [])

  const cart = useMemo(
    () => ({
      items,
      count: items.reduce((n, i) => n + i.qty, 0),
      total: items.reduce((n, i) => n + i.unit * i.qty, 0),
      isOpen,
      add,
      setQty,
      remove,
      open,
      close,
    }),
    [items, isOpen, add, setQty, remove, open, close],
  )

  return (
    <CartContext.Provider value={cart}>
      <Navbar />
      <main>
        <Hero />
        <Research />
        <Products />
        <FitCheck />
        <Process />
        <Reviews />
        <Trending />
      </main>
      <Footer />
      <Lightbox />
      <CartDrawer />
    </CartContext.Provider>
  )
}

export default App
