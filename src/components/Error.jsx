import React from 'react'
import { Link } from 'react-router-dom'

const Error = () => {
  return (
    <div>

        <h2>Error no se encuentra la ruta</h2>
        <Link to={'/'} >Volver al Home</Link>
    </div>
  )
}

export default Error