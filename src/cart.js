import { createContext, useContext } from 'react'

// Shared cart state (provided in App.jsx)
export const CartContext = createContext(null)
export const useCart = () => useContext(CartContext)

export const lensOptions = [
  { id: 'clear', label: 'Clear', extra: 0 },
  { id: 'blue', label: 'Blue-light', extra: 15 },
  { id: 'tint', label: 'Sun tint', extra: 25 },
]
