export function Trusted(){

    
const etiquetas = [
  { id: 1, nombre: "Graphic Studio" },
  { id: 2, nombre: "Salva Art Director" },
  { id: 3, nombre: "Golden Studio" },
  { id: 4, nombre: "Furniture Design" },
  { id: 5, nombre: "Travel Lookbook" }
];

    return(
        <section className="w-full h-auto py-20">
            <div className="container-section w-[90%] lg:2-[70%] mx-auto flex flex-col items-center gap-20 ">
                <div className="title">
                    <h2 className="font-bold text-4xl">Trusted by Leading Brands</h2>
                </div>
                <div className="container-buttons justify-between flex gap-10 flex-wrap justify-center">
                    {etiquetas.map((element)=>(
                        <button className="px-[60px] py-[20px] rounded-[10px] transition-all duration-500 hover:shadow-2xl">
                            {element.nombre}
                        </button>
                    ))}
                </div>
            </div>
        </section>
    )
}