import React from 'react'
import '../css/navbar.css';
import { FaBars, FaSearch, FaShoppingCart, FaUser } from 'react-icons/fa';
import { useContext } from 'react';
import { CartContext } from '../context/CartContext';
const CartWidget = () => {

  const { cart } = useContext(CartContext)
  console.log(cart)
  return (
   <div className="icons">
    <FaShoppingCart className="icon-btn" title="Carrito" />
    </div>
  )
}

export default CartWidget