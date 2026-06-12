import { useContext } from "react"
import { CartContext } from "../context/cartContext"
import { GlobalStateLogin } from "../hooks/globalStateLogin";
import { Link } from "react-router-dom";
import { Lock } from "lucide-react";


export function CartPage(){

     const {cart, removeFromCart} = useContext(CartContext);
 
     const totalPagar = cart.reduce((acc, item)=> acc + (item.price * item.quantity),0)

    const totalProductos = (cart || []).length;
 
   const isLogin = GlobalStateLogin((state)=> state.isLogin);
   const setIsLogin = GlobalStateLogin((state)=> state.setIsLogin);

    if(isLogin){
        return(
       <section className="w-full bg-slate-50 min-h-screen py-12">
  <div className="container mx-auto px-4 lg:w-[90%] xl:max-w-[70%]">
    <h1 className="text-4xl font-extrabold text-slate-800 mb-8 border-l-4 border-coral-500 pl-4">
      Tu Carrito de Compras
    </h1>

    {cart.length === 0 ? (
      <div className="bg-white p-10 rounded-2xl shadow-sm text-center border border-slate-200">
        <p className="text-xl text-slate-500">Tu carrito está vacío.</p>
        <Link to="/productos" className="text-coral-600 font-bold hover:underline mt-4 block">
          Volver a la tienda
        </Link>
      </div>
    ) : (
      <div className="grid lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 flex flex-col gap-4">
          {cart.map((item) => (
            <div key={item.id} className="flex gap-4 items-center bg-white p-4 rounded-xl border border-slate-100 shadow-sm hover:shadow-md transition-shadow">
              <img src={item.thumbnail} alt={item.name} className="w-24 h-24 object-cover rounded-lg" />
              <div className="flex-1">
                <h2 className="font-bold text-lg text-slate-800">{item.name}</h2>
                <p className="text-slate-500">Cantidad: {item.quantity}</p>
                <p className="font-bold text-coral-600">${(item.price * item.quantity).toFixed(2)}</p>
              </div>
              <button 
                onClick={() => removeFromCart(item.id)}
                className="text-slate-400 hover:text-red-500 transition-colors p-2"
              >
                Eliminar
              </button>
            </div>
          ))}
        </div>
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200 h-fit">
          <h3 className="text-xl font-bold text-slate-800 mb-4">Resumen</h3>
          <div className="flex justify-between py-2 border-b">
            <span>Subtotal</span>
            <span className="font-bold">${totalPagar.toFixed(2)}</span>
          </div>
          <div className="flex justify-between py-4 text-xl">
            <span className="font-bold">Total</span>
            <span className="font-bold text-coral-600">${totalPagar.toFixed(2)}</span>
          </div>
     
          <button onClick={()=> window.location.href = '/payPage'} className="w-full bg-[coral] text-white py-4 rounded-xl font-bold text-lg hover:bg-coral-600 shadow-lg shadow-coral-200 transition-all active:scale-95">
            Finalizar Compra
          </button>

        </div>
      </div>
    )}
  </div>
</section>
    )
    }
   return(
    <section className="w-full h-auto py-20">
      <div className="container-section h-[100vh] w-[90%] mx-auto lg:w-[90%] xl:w-[70%] flex flex-col items-center justify-center gap-6">
        <h1 className="text-3xl font-bold text-center">Es necesario loguearse para ver el carrito</h1>
        <Link to="/loginPage">
          <button className="flex items-center gap-2 bg-black text-white px-6 py-3 rounded-lg font-semibold hover:bg-gray-800 transition-colors">
            <Lock size={20} />
            Loguearme
          </button>
        </Link>
      </div>
    </section>
   )
}