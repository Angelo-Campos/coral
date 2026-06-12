import {  Star } from "lucide-react"
import { Api } from "../hooks/api"
import { Link } from "react-router-dom"
import { GlobalApiState } from "../hooks/globalApi"
import { CardSkeletons } from "../utilities/squeletons"

export function ProductsPage(){

   const {products} = Api(40)

       const ApiLogin = GlobalApiState((state)=> state.ApiLogin);
       const setApiLogin = GlobalApiState((state)=> state.setApiLogin);

    if(ApiLogin){
        return(
        <section className="w-full h-auto py-20">
            <div className="container-section w-[90%] lg:w-[90%]] mx-auto xl:max-w-[70%]">
                <div className="title">
                    <h1 className="text-4xl text-center py-20 font-bold">Nuestros Productos</h1>
                </div>
                <div className="container-products grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 place-items-center gap-10">
                    {products.map((element) => (
                    <div key={element.id} className="group w-full h-[400px] max-w-[500px]  hover:shadow-2xl hover:-translate-y-4 rounded-2xl p-4 flex flex-col shadow-sm hover:shadow-xl transition-all duration-300">
                        <div className="img w-full h-[60%] overflow-hidden flex items-center justify-center rounded-xl">
                            <img className="w-[200px] h-[200px] items-center " src={element.thumbnail} alt={element.title} />
                        </div>
                        <div className="text flex flex-col w-full items-start justify-center gap-2 h-[40%] px-2">
                            <h2 className="font-bold text-xl truncate w-full">{element.title}</h2>
                            <div className="rating flex items-center gap-2 text-sm text-yellow-500">
                                <Star size={16} fill="currentColor" />
                                <span className="text-gray-700 font-semibold">{element.rating}</span>
                                <span className="text-gray-400">({element.reviews?.length || 0} reviews)</span>
                            </div>
                            <div className="container-hover flex w-full items-center gap-4 mt-2 justify-between">
                                <span className="font-bold text-2xl text-orange-600">${element.price}</span>
                                <Link to={`/productsPage/${element.id}`}>
                                <button className="bg-orange-500 text-sm font-bold text-white px-3 py-2 rounded-lg transition-all opacity-0 duration-500 ease-in-out group-hover:opacity-100">Add to Cart</button>
                                </Link>
                            </div>
                        </div>
                    </div>
                ))}
                </div>
            </div>
        </section>
    )
    }

   if(!ApiLogin){
    return(
    <>
            <section className="w-full py-20">
            <div className="container-section w-[90%] mx-auto xl:max-w-[70%]">
               <h1 className="text-4xl text-center py-20 font-bold">Nuestros Productos</h1>
               <div className="container-products grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 place-items-center gap-10">
                  {[...Array(40)].map((_, i) => (
                     <CardSkeletons key={i} />
                  ))}
               </div>
            </div>
            </section>
    </>
   )
   }

}