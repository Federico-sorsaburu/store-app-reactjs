import React, { useEffect, useState } from 'react'
import { getOneProduct } from '../mock/AsyncService'
import ItemDetail from './ItemDetail'
import '../css/detalle.css'

import { useParams } from 'react-router-dom'
const ItemDetailContainer = () => {
   
    const [detalle, setDetalle] = useState({})
    const { id } = useParams()
    

    

    useEffect(() => {
        getOneProduct(id)
            .then((res) => setDetalle(res))
            .catch((err) => console.log("Error al traer producto:", err))
    }, [id]) 
     
     

    return (
        <>
        <div className="detail-container-main">
            
            <ItemDetail item={detalle} />
        </div>
        </>
    )
}

export default ItemDetailContainer