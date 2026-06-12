import axios from "axios";
import { useContext, useEffect, useState } from "react";
import { useParams } from "react-router-dom"
import { CartContext } from "../context/cartContext";
import { GlobalApiState } from "../hooks/globalApi";
import { ReceiptRussianRuble } from "lucide-react";
import { ProductSkeleton } from "../utilities/squeletons";


export function ProductsSpa(){
    
    const [product, setProduct] = useState([])


    const {id} = useParams();

    const productoLlamado = async()=>{
        try{
             const response = await axios.get(`https://dummyjson.com/products/${id}`);
            setProduct(response.data);
            setApiLogin(true)
        } catch(err){
             console.error('hubo un error al llamar al producto')
        } 
    }


     useEffect(()=>{
        productoLlamado();
      setApiLogin(false)
     },[id])
 
   const {addToCart} = useContext(CartContext);

   const ApiLogin = GlobalApiState((state)=> state.ApiLogin);
   const setApiLogin = GlobalApiState((state)=> state.setApiLogin);

    if(ApiLogin){
      return(
        <section className="w-full h-[100vh] flex items-center justify-center bg-gray-50 p-4 mt-[100px] md:mt-0">
      <div className="bg-white max-w-4xl w-full flex flex-col md:flex-row shadow-2xl rounded-[30px] overflow-hidden">
        <div className="w-full md:w-1/2 flex flex-col">
          <div className="h-[300px] md:h-[400px]">
            <img 
              src={product.thumbnail} 
              alt={product.title} 
              className="w-full h-full object-cover"
            />
          </div>
          <div className="flex gap-2 p-4 overflow-x-auto">
            {product.images?.map((img, index) => (
              <img 
                key={index}
                src={img} 
                alt={`Vista ${index + 1}`}
                className="w-16 h-16 object-cover rounded-lg border-2 border-transparent hover:border-[#FF6B35] cursor-pointer transition-all"
              />
            ))}
          </div>
        </div>
        <div className="w-full md:w-1/2 p-8 md:p-12 flex flex-col justify-center">
          <h1 className="text-3xl md:text-4xl font-black text-gray-900 mb-2 uppercase">
            {product.title}
          </h1>
          
          <div className="flex items-center gap-2 mb-4">
            <span className="text-yellow-500 font-bold">★★★★☆</span>
            <span className="text-gray-500 text-sm">{product.rating}/5</span>
          </div>
          <p className="text-4xl font-bold text-[#FF6B35] mb-6">
            ${product.price}
          </p>
          <p className="text-gray-600 mb-8 leading-relaxed">
            {product.description}
          </p>
          <button onClick={()=> addToCart(product)} className="w-full bg-[#FF6B35] hover:bg-[#e65a2a] text-white font-bold py-4 rounded-[15px] transition-all transform hover:scale-[1.02] shadow-lg">
            AÑADIR AL CARRITO
          </button>
        </div>
      </div>
    </section>
    )
    }

   return(
    <section className="w-full h-[100vh] flex items-center justify-center bg-gray-50 p-4 mt-[100px] md:mt-0">
      <ProductSkeleton/>
      </section>
   )
}