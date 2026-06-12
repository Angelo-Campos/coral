import { Menu, Search, ShoppingBag, ToggleLeft, User } from "lucide-react";
import { useContext, useState } from "react";
import { Link } from "react-router-dom";
import { CartContext } from "../../context/cartContext";
import { NavDesktop } from "./navDesktop";


export function Header(){
  const [isOpen, setIsOpen] = useState(false);

 const toggleMenu = ()=>{
    setIsOpen(!isOpen)
 }

  const {cart} = useContext(CartContext);

  const totalProductos = (cart || []).length;
      

   const categorias = [
  { id: 1, nombre: "Jewelry & Accessories", slug: "jewelry-accessories" },
  { id: 2, nombre: "Clothing & Shoes", slug: "clothing-shoes" },
  { id: 3, nombre: "Home & Living", slug: "home-living" },
  { id: 4, nombre: "Wedding & Party", slug: "wedding-party" },
  { id: 5, nombre: "Toys & Entertainment", slug: "toys-entertainment" },
  { id: 6, nombre: "Art & Collectibles", slug: "art-collectibles" },
  { id: 7, nombre: "Craft Supplies", slug: "craft-supplies" }
];

    return(
        <>
        <header className="w-full h-auto sticky top-0 z-30 bg-white ">
            <span className="font-bold z-10  bg-[coral] text-white text-center justify-center flex w-full h-[40px] items-center">✨ Free shipping on orders over $50 | Spring Sale: Up to 40% Off </span>
            <div className="container-header px-[5%] relative  mx-auto items-center h-[80px] flex justify-between text-white xl:max-w-[70%]">
                
                
                <div className="container-title flex items-center gap-7">
                    <Menu onClick={toggleMenu} className="lg:hidden" color="grey" size={33}/>
                    <Link  to='/'>
                   <h1 className="font-bold text-3xl text-[coral]">Coral</h1>
                   </Link>
                </div>
                
             
                <div className="container-input hidden md:flex w-[50%] items-center gap-2 rounded-[10px] border border-slate-200 bg-white py-4 px-4 shadow-sm transition-all focus-within:border-coral-500 focus-within:ring-1 focus-within:ring-coral-500">
                   <Search color="grey" size={20} />
                   <input className="w-full bg-transparent outline-none text-sm text-slate-600 placeholder:text-slate-400" placeholder="Buscar..." type="text"/>
                </div>
                <div className="icons flex gap-7">
                    <Link  to='/loginPage'> 
                    <User color="grey" size={33}/>
                    </Link>
                    <Link className="relative" to='/cartPage'>
                    <ShoppingBag color="grey" size={33}/>
                      <span className="absolute top-[-10px] right-[-10px] text-black">{totalProductos}</span>
                    </Link>
                </div>
              
                     <nav className={ `absolute top-[180px] bg-white w-[100vw] left-0 px-[5%] lg:hidden md:top-[70px] transition-all duration-300 ease-in-out  py-[20px]  ${ !isOpen ? 'opacity-0' :  'opacity-100'} `}>
                        <ul className="flex flex-col gap-5 text-[grey] font-semibold ">
                           {categorias.map((element)=>(
                            <li key={element.id}>{element.nombre}</li>
                           ))}
                        </ul>
                     </nav>

            </div>
            <Input/>
             <NavDesktop/>
        </header>
        
        </>
    )
}


export function Input(){
    return(
        <section className="block h-[100px] px-[3%] flex items-center  md:hidden">
    <div className="flex w-full lg:w-[50%] items-center gap-2 rounded-[10px] border border-slate-200 bg-white py-4 px-4 shadow-sm transition-all focus-within:border-coral-500 focus-within:ring-1 focus-within:ring-coral-500">
        <Search color="grey" size={20} />
        <input className="w-full bg-transparent outline-none text-sm text-slate-600 placeholder:text-slate-400" placeholder="Buscar..." type="text"/>
    </div>
</section>
    )
}