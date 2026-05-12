import React from 'react'
import { Link } from 'react-router-dom'

const EmptyCart = () => {
  return (
    <div>
        <h1>Tu carrito se encuentra vacio</h1>
        <h3>Te invitamos a ver nuestras ofertas</h3>
        <Link to='/'>Ir a Ofertas</Link>
    </div>
  )
}

export default EmptyCart