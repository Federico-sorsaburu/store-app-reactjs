import React, { useState } from 'react'
import ItemCount from './ItemCount' 
import '../css/detalle.css'
import { useContext } from 'react'
import { CartContext } from '../context/CartContext'
import { Link } from 'react-router-dom'
const ItemDetail = ({ item }) => {

  const {cart, addItem} = useContext(CartContext)
  //const [quantityAdd, setQuantityAdd] = useState(0)
  const [purchase, setPurchase] = useState(false)
  console.log(cart)
  const onAdd = (cantidad) => {
    console.log(`agregaste ${cantidad} al carrito`)
    addItem(item, cantidad)
    setPurchase(true)
    
  }
  return (
    <div className="detail-master-wrapper">
      <div className="detail-card-container">
        
       
        <div className="detail-visual-section">
          <div className="detail-badge">Producto Original</div>
          <img src={item.imagen} alt={item.nombre} className="main-detail-img" />
        </div>

       
        <div className="detail-content-section">
          <header className="detail-header">
            <span className="detail-tag">{item.categoria}</span>
            <h1 className="detail-main-title">{item.nombre}</h1>
            <p className="detail-brand-name">Línea oficial de <strong>{item.marca}</strong></p>
          </header>

          <div className="detail-price-box">
            <span className="currency">$</span>
            <span className="amount">{item.precio?.toLocaleString()}</span>
          </div>

          <div className="detail-divider"></div>

          <section className="detail-body">
            <h3 className="section-subtitle">Sobre este producto</h3>
            <p className="detail-text-desc">{item.descripcion}</p>
          </section>

          <div className="detail-footer">
            <div className="stock-info">
              <div className="stock-dot"></div>
              <span>Stock disponible: <strong>{item.stock}</strong> unidades</span>
            </div>
            
           {purchase ? <Link to={'/cart'} className='terminar-compra'>Terminar Compra</Link> :  <ItemCount stock={item.stock} onAdd={onAdd}/>}
           
          </div>
        </div>

      </div>
    </div>
  )
}

export default ItemDetail