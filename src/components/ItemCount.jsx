import React, { useState } from 'react'

const ItemCount = ({ stock, onAdd}) => {
  const [count, setCount] = useState(1)

  const sumar = () => count < stock && setCount(count + 1)
  const restar = () => count > 1 && setCount(count - 1)


  const containerStyle = {
    display: 'flex',
    alignItems: 'center',
    gap: '12px',
    width: '100%',
    marginTop: '25px'
  }

  const selectorStyle = {
    display: 'flex',
    alignItems: 'center',
    backgroundColor: '#f1f1f1', // Gris sutil de fondo
    borderRadius: '12px',
    padding: '4px',
    height: '52px',
    border: '1px solid #e5e5e5'
  }

  const btnControlStyle = (isDisabled) => ({
    width: '40px',
    height: '40px',
    backgroundColor: isDisabled ? 'transparent' : '#fff',
    border: 'none',
    borderRadius: '10px',
    cursor: isDisabled ? 'not-allowed' : 'pointer',
    fontSize: '1.2rem',
    fontWeight: '300',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    boxShadow: isDisabled ? 'none' : '0 2px 8px rgba(0,0,0,0.05)',
    transition: 'all 0.2s ease',
    opacity: isDisabled ? 0.3 : 1
  })

  const numberStyle = {
    padding: '0 15px',
    fontWeight: '700',
    fontSize: '1.1rem',
    fontFamily: 'sans-serif',
    minWidth: '45px',
    textAlign: 'center'
  }

  const buyBtnStyle = {
    flex: 1, 
    height: '52px',
    backgroundColor: '#000',
    color: '#fff',
    border: 'none',
    borderRadius: '12px',
    fontWeight: '700',
    fontSize: '0.9rem',
    textTransform: 'uppercase',
    letterSpacing: '1px',
    cursor: 'pointer',
    transition: 'background 0.3s'
  }
  const ejecutarCompra = () => {
    
    onAdd(count)
  }

  return (
    <div style={containerStyle}>
      {/* Selector de cantidad */}
      <div style={selectorStyle}>
        <button 
          style={btnControlStyle(count <= 1)} 
          onClick={restar}
          disabled={count <= 1}
        >
          −
        </button>

        <span style={numberStyle}>{count}</span>

        <button 
          style={btnControlStyle(count >= stock)} 
          onClick={sumar}  disabled={count >= stock} >    + </button>
      </div>

 
      <button 
        style={buyBtnStyle}
        onMouseOver={(e) => e.target.style.backgroundColor = '#333'}
        onMouseOut={(e) => e.target.style.backgroundColor = '#000'}
        onClick={ejecutarCompra}
      >
        Agregar al carrito
      </button>
    </div>
  )
}

export default ItemCount