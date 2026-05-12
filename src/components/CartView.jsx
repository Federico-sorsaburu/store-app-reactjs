import React, { useContext } from 'react'
import { CartContext } from '../context/CartContext'

const CartView = () => {
    const {cart,removeItem,clear } = useContext(CartContext)
  return (
    <div>
        <h1>TU carrito:</h1>
        <div>
            {
                cart.map((compra) => (
                    <div></div>
                ))
            }
        </div>
    </div>
  )
}

export default CartView