export function Cards(){

const categorias = [
  {
    nombre: "Women's Clothing",
    subtitulo: "1234 items",
    img: "https://images.unsplash.com/photo-1483985988355-763728e1935b?w=400&h=500&fit=crop"
  },
  {
    nombre: "Men's Clothing",
    subtitulo: "856 items",
    img: "https://images.unsplash.com/photo-1490114538077-0a7f8cb49891?w=400&h=500&fit=crop"
  },
  {
    nombre: "Jewelry",
    subtitulo: "2341 items",
    img: "https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?w=400&h=500&fit=crop"
  },
  {
    nombre: "Home Decor",
    subtitulo: "678 items",
    img: "https://images.unsplash.com/photo-1615873968403-89e068629265?w=400&h=500&fit=crop"
  }
];


    return(
       <section className="w-full py-20">
      <div className="container-section w-[90%] lg:w-[90%] mx-auto xl:max-w-[70%] flex flex-col gap-10">
        <div className="title text-center flex flex-col gap-5">
          <h2 className="text-4xl font-semibold">Shop by Category</h2>
          <p className="text-gray-500 text-xl">Find exactly what you're looking for</p>
        </div>
        
        <div className="container-cards grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 w-full">
         {categorias.map((item, index) => (
  <div key={index} className="relative h-[600px] transition-all duration-500 hover:shadow-2xl ease-in-out hover:-translate-y-5 md:h-[500px] lg:h-[400px] w-full rounded-2xl overflow-hidden cursor-pointer group shadow-lg">
    <div className="absolute inset-0 bg-cover bg-center transition-transform duration-700 ease-in-out group-hover:scale-110"style={{ backgroundImage: `url(${item.img})` }}>
    </div>
    <div className="absolute inset-0 bg-black/40 group-hover:bg-black/50 transition-all duration-300"></div>
    <div className="absolute bottom-6 left-6 text-white z-10 pointer-events-none">
      <h3 className="text-2xl font-semibold">{item.nombre}</h3>
      <span className="bg-black/20 px-3 py-1 rounded-full text-xs font-medium backdrop-blur-sm">
        {item.subtitulo}
      </span>
    </div>
  </div>
))}
        </div>
      </div>
    </section>
    )
}