import axios from "axios"
import { useState } from "react";
import { GlobalStateLogin } from "./globalStateLogin";

export  function Login(){
   
   const [user, setUser] = useState('mor_2314');
   const [password, setPassword] = useState('83r5^_');

     const isLogin = GlobalStateLogin((state)=>state.isLogin);
     const setIsLogin = GlobalStateLogin((state)=> state.setIsLogin);

       const loginCredentials = async(username, password)=>{
        try{
           const response = await axios.post('https://fakestoreapi.com/auth/login',{
            username:username,
            password:password,
           });
           const token = response.data.token;
          
           if(token){
            console.log('se obtuvo el token',token);
             return token ;
           }
        } catch(err){
           console.error('hubo un error al llamar al token',err);
           throw err
        }
       }

         const checkCredentials = async(e)=>{
      e.preventDefault();
      try{
       const token = await loginCredentials(user, password);
         if(token){
            console.log('se comprobaron las credenciales');
            setIsLogin(true)
            localStorage.setItem('authToken', token);
            
         }
      }catch{
         console.error('ocurrio un error al comprobar las credenciales')
      } 
    }
    

    return {user,setUser, password, setPassword, loginCredentials, checkCredentials}
    
}