import { createContext, useEffect } from "react";
import { useState } from "react";



export const CartContext = createContext();

export function CartProvider({children}){
    const [cart,setCart] = useState(()=>{
        try{
          const savedCart = localStorage.getItem('cartMemory');
          return savedCart ? JSON.parse(savedCart) : [];
        } catch{
            return []
        }
    });




 
     useEffect(()=>{
        localStorage.setItem('cartMemory', JSON.stringify(cart))
     },[cart])

   const addToCart = (product)=>{
    setCart((prevCart)=>{
        const itemExiste = prevCart.find((item)=> item.id === product.id);
        if(itemExiste){
            return prevCart.map((item)=>{
                return item.id === product.id ? {...item, quantity: item.quantity + 1} : item
            })
        }
        return [...prevCart,{...product, quantity:1}]
    })
   }
      
   const removeFromCart = (id)=>{
    setCart((prevCart)=>prevCart.filter((item)=> item.id !== id))
   }

 return(
    <CartContext.Provider value={{ cart, addToCart, removeFromCart}}>
        {children}
    </CartContext.Provider>
 )

}