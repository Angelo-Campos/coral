import { create } from "zustand";

export const GlobalApiState = create((set)=>({
    ApiLogin: false,
    setApiLogin: (status)=>set({ApiLogin:status})
}))