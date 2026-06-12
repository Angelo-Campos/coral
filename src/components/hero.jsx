
import img1 from '../assets/hero.png'

export function Hero(){
   return(
   <section className="py-20  w-full  bg-[radial-gradient(circle_at_top_right,_#ffe5d9_0%,_#fff5f0_45%,_#ffffff_100%)]">

      <div className="container-section flex flex-col lg:flex-row items-center gap-12 w-[90%] lg:w-[90%] xl:max-w-[70%] mx-auto">
        <div className="container-text w-full lg:w-[55%] space-y-6 text-left lg:text-left">
          <span className="inline-block text-orange-500 font-semibold bg-orange-50 px-4 py-1.5 rounded-full text-sm">
            ✨ Spring Collection 2026
          </span>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-semibold leading-tight">
            Discover Unique <span className="block text-orange-600">Handcrafted Treasures</span>
          </h2>
          <p className="text-gray-600 text-lg  mx-auto  lg:mx-0">
            Explore our curated collection of artisan-made jewelry, clothing, and home decor. Each piece tells a story.
          </p>
          <div className="container-buttons flex flex-col sm:text-lg  flex-row gap-4 pt-2 justify-start lg:justify-start">
            <button className="bg-orange-500 text-white px-8 py-3 rounded-xl font-medium hover:bg-orange-600 transition shadow-lg shadow-orange-200">
              Shop Now
            </button>
            <button className="border border-gray-300 px-8 py-3 rounded-xl font-medium hover:bg-gray-50 transition">
              View Collections
            </button>
          </div>
        </div>
        <div className="container-image w-full lg:w-[45%] relative px-4 lg:px-0">
          <img 
            src='https://images.unsplash.com/photo-1490481651871-ab68de25d43d?w=600&h=600&fit=crop' 
            alt="Handcrafted Treasures"
            className="rounded-3xl shadow-2xl w-full object-cover aspect-square"
          />
          <div className="lg:absolute lg:-bottom-8 lg:-left-6 mt-6 lg:mt-0 bg-white p-6 rounded-2xl shadow-2xl border border-gray-100 lg:w-auto w-[90%] mx-auto lg:mx-0">
            <p className="text-xs uppercase tracking-widest text-gray-400 font-bold">This Week</p>
            <p className="font-bold text-2xl text-gray-900">1,234 <span className="font-normal text-sm text-gray-500">Happy Customers</span></p>
          </div>
        </div>
        
      </div>
    </section>
   )
}