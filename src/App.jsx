import { Route, Routes } from "react-router-dom"
import { BrandOffer } from "./components/brandOffer"
import { Footer } from "./components/footer"
import { Header } from "./components/headerComponents/header"
import { Layout } from "./layout"

import { ProductsPage } from "./pages/productsPage"
import { ScrollToTop } from "./logic/scrollToTop"
import { LoginPage } from "./pages/loginPage"

import { ProductsSpa } from "./additionalPages/productsSpa"
import {  CartProvider } from "./context/cartContext"
import { CartPage } from "./pages/cartPage"
import { PayPage } from "./pages/payPage"





function App() {


  return (
    <>
    <ScrollToTop/>
<CartProvider>
      <Header/>
     
      <Routes>
       <Route path="/" element={<Layout/>}/>
       <Route path="/productsPage" element={<ProductsPage/>}/>
       <Route path="/productsPage/:id" element={<ProductsSpa/>}/>
        <Route path="/loginPage" element={<LoginPage/>}/>
        <Route path="/cartPage" element={<CartPage/>}/>
         <Route path="/payPage" element={<PayPage/>}/>
       </Routes>
</CartProvider>
       <Footer/>
      
    </>
  )
}

export default App
