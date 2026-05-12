import React from 'react'
import '../css/card.css'
import { Link } from 'react-router-dom'
const Item = ({ prod }) => {
  
  return (
    <div className="product-card">
      <div className="card-image">
        <span className="category-badge">{prod.categoria}</span>
        <img src={prod.imagen} alt={prod.nombre} />
      </div>
      
      <div className="card-info">
        <span className="product-brand">{prod.marca}</span>
        <h3 className="product-name">{prod.nombre}</h3>
        <p className="product-price">${prod.precio.toLocaleString()}</p>
        
        <Link className='view-detail-btn' to={`/item/${prod.id}`}>Ver Detalles.. </Link>
      </div>
    </div>
  )
}

export default Item