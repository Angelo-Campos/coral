import { useEffect } from "react";
import { Login } from "../hooks/login"
import { GlobalStateLogin } from "../hooks/globalStateLogin";
import { LogOut } from "lucide-react";

export function LoginPage(){

  const {user,setUser, password, setPassword, loginCredentials, checkCredentials} = Login();

      const valUser = (e)=>{
        setUser(e.target.value)
      }
       const valPassword = (e)=>{
        setPassword(e.target.value)
      }

    const isLogin = GlobalStateLogin((state)=>state.isLogin);
         const setIsLogin = GlobalStateLogin((state)=> state.setIsLogin);
 

       useEffect(()=>{
        const token = localStorage.getItem('authToken');
        if(token){
            setIsLogin(true);
            console.log('el token si existe')
        }
       },[])


      const logOut = ()=>{
        setIsLogin(false),
        localStorage.removeItem('authToken')
      }



    if(!isLogin){
        return(
       <section className="w-full h-[100vh] flex justify-center bg-slate-50 py-20">
        <div className="container-section flex items-center justify-center">
          <form onSubmit={checkCredentials} className="flex flex-col items-center justify-center border border-slate-100 bg-white shadow-2xl shadow-slate-200 p-8 gap-6 rounded-[24px] w-full max-w-[600px]">
            <h2 className="font-bold text-3xl text-slate-800">Bienvenido a Coral</h2>
            <p className="text-slate-400 text-sm -mt-4">Ingresa tus credenciales para continuar</p>
            <input value={user} onChange={valUser} placeholder="Nombre de usuario" className="w-full px-5 py-3 border border-slate-200 rounded-[12px] focus:outline-none focus:ring-2 focus:ring-[coral] transition-all" type="text" />
            <input value={password} onChange={valPassword} placeholder="Contraseña" className="w-full px-5 py-3 border border-slate-200 rounded-[12px] focus:outline-none focus:ring-2 focus:ring-[coral] transition-all" type="password" />
            <button type="submit" className="w-full py-4 mt-2 font-bold bg-[coral] hover:bg-[#ff8c69] rounded-[15px] text-white shadow-lg shadow-coral-100 transition-all active:scale-95">
              INGRESAR
            </button>
          </form>
        </div>
      </section>
    )
    }

   if(isLogin){
     return(
        <section className="w-full h-[100vh] flex items-center justify-center bg-slate-50">
          <div className="bg-white p-10 h-[350px] justify-center rounded-[24px] shadow-xl border border-slate-100 flex flex-col items-center gap-6 w-[400px]">
            <h2 className="text-3xl font-bold text-[coral]">¡Bienvenido de nuevo!</h2>
            <p className="text-slate-600 text-lg text-center">
              Has iniciado sesión correctamente.
            </p>
            
            <button 
                onClick={logOut}
              className="w-full bg-slate-100 hover:bg-slate-200 text-slate-600 font-bold py-3 px-8 rounded-[15px] transition-all"
            >
              Cerrar sesión
            </button>
             
             <button onClick={()=> window.location.href ='/cartPage'} className="w-full bg-[coral] hover:bg-[#ff8c69] text-white font-bold py-3 px-8 rounded-[15px] transition-all shadow-md shadow-coral-100">
              Ir al carrito
            </button>
          </div>
        </section>
    )
   }

}