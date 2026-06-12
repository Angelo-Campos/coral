import { BrandOffer } from "./components/brandOffer";
import { Cards } from "./components/cards";
import { FeaturedProducts } from "./components/featuredProducts";
import { Hero } from "./components/hero";
import { Trusted } from "./components/trusted";


export function Layout(){
    return(
        <>
        <Hero/>
        <Cards/>
    <FeaturedProducts/>
       <Trusted/>
       <BrandOffer/>

        </>
    )
}