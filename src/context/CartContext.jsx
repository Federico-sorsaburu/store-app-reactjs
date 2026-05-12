import { createContext, useState } from "react";
//creamos contexto y exportamos para uso 
export const CartContext = createContext();
//creamos el proveedor

export const CartProvider = ({children}) => {
    const [cart, setCart] = useState([])
     


    const addItem = (item, qty) => {
        if(isInCart(item.id)){
           // console.log("ya esta en el carrito")
           setCart(
            cart.map((prod) =>{
                if(prod.id === item.id){
                    return {...prod, quantity: prod.quantity + qty}
                }else{
                    return prod
                }
            })
           )
        }else{
        // no existe
            setCart([...cart,{ ...item,quantity:qty}])
        }
    }
    //elimine item del carrito
    const removeItem = (id) => {
        setCart(cart.filter((prod) => prod.id !== id))
    }
    const clear = () => {
        setCart([])
    }
    //devuelta un bole ano si existe o no
    const isInCart = (id) => {
     return cart.some((prod) => prod.id === id)
    }

    return(
        <CartContext.Provider value={{cart, addItem,removeItem, clear, isInCart}}>
            {children}
        </CartContext.Provider>
    )
}
