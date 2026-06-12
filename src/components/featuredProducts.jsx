
import { Heart, Star } from "lucide-react"
import { Api } from "../hooks/api"
import { Link } from "react-router-dom"
import { GlobalApiState } from "../hooks/globalApi"
import { FeaturedProductsSkeletons, ProductSkeleton } from "../utilities/squeletons";


export function FeaturedProducts(){

  const isLogin = GlobalApiState((state)=> state.isLogin);
  const setIsLogin = GlobalApiState((state)=> state.setIsLogin);


   const {products} = Api(8)

    if(!isLogin){
        return (
       <section className="w-full h-auto py-20">
        <div className="container-section w-[90%] mx-auto lg:w-[70%]">
            <div className="title-section flex flex-col md:flex-row justify-between w-full items-center mb-10 gap-4">
                <div className="text flex flex-col gap-3">
                    <span className="text-4xl font-bold">Featured Products</span>
                    <p className="text-xl font-bold text-gray-500">Handpicked items just for you</p>
                </div>
                <div className="button">
                    <Link to='/productsPage'>
                    <button className="py-[7px] text-orange-500 px-[50px] border border-orange-500 rounded-[10px] hover:bg-orange-500 hover:text-white transition-colors">View All</button>
                    </Link>
                </div>
            </div>
            <div className="container-cards-products grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
                {products.map((element) => (
                    <div key={element.id} className="group w-full h-[400px]  rounded-2xl p-4 flex flex-col shadow-sm hover:-translate-y-2 hover:shadow-xl transition-all duration-600">
                        <div className="img w-full h-[60%] overflow-hidden rounded-xl relative">
                            <img className="w-full h-full object-cover transition-all duration-400 ease-in-out group-hover:scale-110" src={element.thumbnail} alt={element.title} />
                            <button className="px-[8px] py-[4px] bg-[coral] rounded-[20px] text-sm text-white  absolute top-0">Best Seller</button>
                            <button className="px-[5px] py-[5px] rounded-full transition-all opacity-0 duration-500 group-hover:opacity-100 bg-white border top-0 right-0 absolute"><Heart color="grey"/></button>
                        </div>
                        <div className="text flex flex-col w-full items-start justify-center gap-2 h-[40%] px-2">
                            <h2 className="font-bold text-xl truncate w-full transition-all duration-300 ease-in-out group-hover:text-[coral]">{element.title}</h2>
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

 if(isLogin){
    return(

        <section className="w-full h-auto py-20">
        <div className="container-section w-[90%] mx-auto lg:w-[70%]">
            <div className="title-section flex flex-col md:flex-row justify-between w-full items-center mb-10 gap-4">
                <div className="text flex flex-col gap-3">
                    <span className="text-4xl font-bold">Featured Products</span>
                    <p className="text-xl font-bold text-gray-500">Handpicked items just for you</p>
                </div>
                <div className="button">
                    <Link to='/productsPage'>
                    <button className="py-[7px] text-orange-500 px-[50px] border border-orange-500 rounded-[10px] hover:bg-orange-500 hover:text-white transition-colors">View All</button>
                    </Link>
                </div>
            </div>
            <div className="container-cards-products grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
               {[...Array(8)].map((_,i)=>(
                 <FeaturedProductsSkeletons key={i}/>
               ))}
            </div>
        </div>
       </section>
    )
 }

}