 import { Mail } from "lucide-react";

export function BrandOffer(){
    return(
        <section className="w-full h-auto bg-[#FF6347] py-20">
            <div className="container-section w-[90%] lg:w-[70%] mx-auto flex flex-col items-center gap-20 ">
                <div className="container-icon py-[20px] px-[20px] rounded-full  bg-[#FF9340]">
                    <Mail size={50} color="white"/>
                </div>
                <div className="container-text flex flex-col gap-5">
                    <h2 className="text-5xl text-white font-bold">Get 10% Off Your First Order</h2>
                     <p className="text-xl text-[grey]">Subscribe to our newsletter and stay updated on new arrivals and exclusive deals</p>
                </div>
                <div className="container-input flex flex-col md:flex-row gap-5">
                    <input className="shadow-2xl  w-[200px] outline-none lg:w-[500px] text-[grey]" placeholder="Enter Your Email" type="text" />
                    <button className="text-[#FF6347] text-xl font-bold py-[14px] px-[40px] rounded-[12px] bg-white border border-[#FF6347]">subscribe</button>
                </div>
            </div>
        </section>
    )
}