
import { createContext, useContext, useState } from 'react'

const CartContext = createContext()

export const CartProvider = ({ children }) => {
  const [cartItems, setCartItems] = useState([])

  const addtoCart = (item) => {
    setCartItems((pre) => [...pre, item])
    alert('Item is added to cart')
  }

  const removeCart = (id) => {
    setCartItems((pre) => pre.filter(item => item.id !== id))
  }
  return (
    <CartContext.Provider value={{ cartItems, addtoCart, removeCart }}>
      {children}
    </CartContext.Provider>
  )
}


export const useCart = () => useContext(CartContext)