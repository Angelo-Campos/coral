export function NavDesktop(){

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
        <nav className="w-full h-[80px] bg-white items-center hidden lg:flex shadow-xl shadow-[coral/50]">
            <ul className=" flex   justify-between w-[90%] xl:max-w-[70%] mx-auto gap-3">
              {categorias.map((element)=>(
                 <li className=" text-[1rem] rounded-[10px] transition-all duration-400 ease-in-out hover:bg-[coral]/20 text-[grey] py-[10px] px-[20px] text-center font-bold " key={element.id}>{element.nombre}</li>
              ))}
            </ul>
        </nav>
    )
}