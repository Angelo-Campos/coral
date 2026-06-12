import axios from "axios";
import { useEffect, useState } from "react"
import { GlobalApiState } from "./globalApi";

export function Api(limit = 0){

   const [products, setProducts] = useState([]);

    const ApiLogin = GlobalApiState((state)=> state.ApiLogin);
    const setApiLogin = GlobalApiState((state)=> state.setApiLogin)


   const productosLLamados = async()=>{
    try{
        
        const url = limit > 0 ? `https://dummyjson.com/products?limit=${limit}` : 'https://dummyjson.com/products';

         const response = await axios.get(url);

         setProducts(response.data.products);
      setApiLogin(true)
    } catch(err){
    console.error('hubo un error al llamar a la api');
    throw err
    }
   }

    useEffect(()=>{
       productosLLamados();
   setApiLogin(false)
    },[])

    return{
        products
    }
}

