import { CreditCard, Dock } from "lucide-react"

export function Footer(){

      const catalog = [
        {id:0, section:'All Products'},
        {id:1, section:"Men's Clothing"},
        {id:2, section:"Women's Clothing"},
        {id:3, section:'Jewelry'},
        {id:4, section:'Best Sellers'},
      ]
     
      const aboutUs = [
        {id:0, name:'Our Story'},
        {id:1, name:'Careers'},
        {id:2, name:'Press'},
        {id:3, name:'Sustainability'},
        {id:4, name:'Blog'},
      ]
   
     const customerService = [
        {id:0, customer:'Contact Us'},
        {id:1, customer:'Shipping Info'},
        {id:2, customer:'Returns'},
        {id:3, customer:'FAQ'},
        {id:4, customer:'Size Guide'},
     ]

    return(
        <section className="w-full bg-[#0d0d11] text-white py-20">
            <div className="container-section w-[90%] mx-auto lg:w-[70%] xl:max-w-[1200px] flex flex-col gap-16">
                
                <div className="container-first-section grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 text-left">
                    <div className="container-about-coral flex flex-col gap-4">
                        <h2 className="font-bold text-lg">About Coral</h2>
                        <p className="text-gray-400 text-sm leading-relaxed">Your marketplace for unique, handcrafted items. Discover one-of-a-kind pieces created by independent artisans from around the world.</p>
                        <div className="container-icons flex gap-4 text-gray-400">
                            
                        </div>
                    </div>

                    <div className="container-catalog">
                        <h2 className="font-bold text-lg mb-4">Catalog</h2>
                        <ul className="text-gray-400 text-sm space-y-2">
                            {catalog.map((element) => <li key={element.id} className="hover:text-white cursor-pointer">{element.section}</li>)}
                        </ul>
                    </div>

                    <div className="container-abouts-us">
                        <h2 className="font-bold text-lg mb-4">About Us</h2>
                        <ul className="text-gray-400 text-sm space-y-2">
                            {aboutUs.map((element) => <li key={element.id} className="hover:text-white cursor-pointer">{element.name}</li>)}
                        </ul>
                    </div>

                    <div className="container-customer-service">
                        <h2 className="font-bold text-lg mb-4">Customer Service</h2>
                        <ul className="text-gray-400 text-sm space-y-2">
                            {customerService.map((element) => <li key={element.id} className="hover:text-white cursor-pointer">{element.customer}</li>)}
                        </ul>
                    </div>
                </div>

                <div className="border-t border-gray-800 pt-8 flex flex-col md:flex-row justify-between items-center gap-6 text-sm text-gray-400">
                    <div className="container-copyrigth">
                        <span>© 2026 Coral, Inc. All rights reserved.</span>
                    </div>
                    <div className="container-acept flex items-center gap-4">
                        <span>We accept:</span>
                        <div className="flex gap-2 text-white">
                            <CreditCard size={28} />
                            <CreditCard size={28} />
                            <CreditCard size={28} />
                            <CreditCard size={28} />
                        </div>
                    </div>
                </div>
            </div>
        </section>
    )
}