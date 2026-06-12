import { useContext } from "react"
import { CartContext } from "../context/cartContext"

export function PayPage(){

     const {cart} = useContext(CartContext);

     const totalPagar = cart.reduce((acc,item)=> acc + (item.price* item.quantity),0)

     const messageAlert = ()=>{
       alert('muchas gracias por su compra')
     }

    return(
        <section className="w-full min-h-screen bg-gray-50 py-10">
      <div className="container-section w-[90%] mx-auto lg:w-[90%] xl:max-w-[70%]">
        <h1 className="text-3xl font-bold text-slate-800 mb-8">Finalizar compra</h1>
        <form className="grid grid-cols-1 lg:grid-cols-2 gap-10">
          <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100">
            <h2 className="text-xl font-semibold mb-6 text-slate-700">Información de envío</h2>
            <div className="space-y-4">
              <input type="text" placeholder="Nombre completo" className="w-full p-3 border border-slate-200 rounded-lg focus:ring-2 focus:ring-coral-500 outline-none" />
              <input type="text" placeholder="Dirección" className="w-full p-3 border border-slate-200 rounded-lg focus:ring-2 focus:ring-coral-500 outline-none" />
              <div className="flex gap-4">
                <input type="text" placeholder="Ciudad" className="w-full p-3 border border-slate-200 rounded-lg focus:ring-2 focus:ring-coral-500 outline-none" />
                <input type="text" placeholder="Código Postal" className="w-full p-3 border border-slate-200 rounded-lg focus:ring-2 focus:ring-coral-500 outline-none" />
              </div>
            </div>
            <h2 className="text-xl font-semibold mt-10 mb-6 text-slate-700">Detalles de pago</h2>
            <div className="space-y-4">
              <input type="text" placeholder="Número de tarjeta" className="w-full p-3 border border-slate-200 rounded-lg focus:ring-2 focus:ring-coral-500 outline-none" />
              <div className="flex gap-4">
                <input type="text" placeholder="MM/YY" className="w-full p-3 border border-slate-200 rounded-lg focus:ring-2 focus:ring-coral-500 outline-none" />
                <input type="text" placeholder="CVC" className="w-full p-3 border border-slate-200 rounded-lg focus:ring-2 focus:ring-coral-500 outline-none" />
              </div>
            </div>
          </div>
          <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100 h-fit">
            <h2 className="text-xl font-semibold mb-6 text-slate-700">Resumen del pedido</h2>
            <div className="flex justify-between py-3 border-b border-slate-100">
              <span className="text-slate-600">Subtotal</span>
              <span className="font-bold">{totalPagar}</span>
            </div>
            <div className="flex justify-between py-3 border-b border-slate-100">
              <span className="text-slate-600">Envío</span>
              <span className="text-green-600 font-bold">Gratis</span>
            </div>
            <div className="flex justify-between py-4 text-xl font-bold">
              <span>Total</span>
              <span className="text-[coral]">{totalPagar}</span>
            </div>
            <button onClick={messageAlert} className="w-full mt-6 bg-[coral] hover:bg-orange-600 text-white font-bold py-4 rounded-xl transition-all shadow-lg shadow-coral-200">
              Pagar ahora
            </button>
          </div>
        </form>
      </div>
    </section>
    )
}