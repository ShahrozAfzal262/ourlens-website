import img from './images'

const products = [
  { id: 'aurora', name: 'Aurora Round', price: 64, rating: 4.9, info: 'Honey tortoise · Blue-light ready' },
  { id: 'nova', name: 'Nova Square', price: 72, rating: 4.8, info: 'Jet black · Prescription ready' },
  { id: 'luna', name: 'Luna Cat-Eye', price: 69, rating: 4.9, info: 'Rose amber · Anti-glare' },
  { id: 'orbit', name: 'Orbit Oval', price: 58, rating: 4.7, info: 'Crystal clear · Ultra light' },
  { id: 'vega', name: 'Vega Rectangle', price: 75, rating: 4.8, info: 'Smoke grey · Polarized option' },
  { id: 'atlas', name: 'Atlas Browline', price: 79, rating: 4.9, info: 'Gold & black · Titanium hinge' },
].map((p, i) => ({
  ...p,
  image: img.products[i],
  description:
    'Hand-polished acetate front with flexible spring hinges. Comes with a hard case, cleaning cloth and free lens fitting.',
}))

export default products
