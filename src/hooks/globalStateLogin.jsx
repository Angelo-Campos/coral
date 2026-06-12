import { create } from "zustand";




export const GlobalStateLogin = create((set)=>({
    isLogin: !!localStorage.getItem('authToken'),
     setIsLogin: (status)=> set({isLogin:status})
})) 