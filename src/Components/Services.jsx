import { useState } from "react";
import { MdDesignServices, MdBrandingWatermark } from "react-icons/md";
import { VscSymbolInterface } from "react-icons/vsc";
import TextTruncate from "./ui/TextTruncate";

function Services() {
 
  

  return ( 
   <div id="services" className="bg-[#0b1120] text-white  min-h-screen w-full">

     <div className="flex justify-end relative top-15 items-end font-bold ">
            <h1 className="text-white">02 <span className="text-green-600">—</span></h1>
           </div>
    <div className=" px-8 gap-10 items-center  md:flex-row mx-30 mt-20">
     <div>
      <h1 className="font-bold uppercase text-green-600">What I Do</h1>
      <h1 className="mb-10 text-3xl"><span className="underline decoration-green-500 decoration-2 underline-offset-5">My</span> {" "} Services</h1>
     </div>
      
      <div className="flex gap-10 justify-center items-start">
      
      <div className="border border-green-500 bg-[#111827] rounded-xl p-5 hover:scale-105 transition duration-300">
        <MdDesignServices className="text-green-500 w-60  text-4xl mb-4"/>
        <h1 className="font-bold pb-2">Creative Design</h1>
        <TextTruncate text={'I craft visually engaging, user-friendly interface tailored to your brand. From wireframes to polished UI, every pixel is intentional and purposeful.'}/>
      </div>
       
       <div className="border-green-500 border bg-[#111827] rounded-xl p-5 hover:scale-105 transition duration-300 ">
        <MdBrandingWatermark className="text-green-500 w-60  text-4xl mb-4"/>

        <h1 className="font-bold pb-2">Branding</h1>
        
        <TextTruncate text={'I help businesses build memorable brand identities-logos, color systems, typography, and style guides that communicate your values clearly'}/>
       </div>

        <div className="border-green-500 border bg-[#111827] rounded-xl p-5 hover:scale-105 transition duration-300 ">
          <VscSymbolInterface className="text-green-500 w-60  text-4xl mb-4" />
          <h1 className="font-bold pb-2">User Interface</h1>
       <TextTruncate text= {'I develop responsive, accessible, and performant font-end interfaces using React and modern CSS, ensuring great experiences on any device.'}/>
        </div>


      </div>


        



    </div>






   </div>

   );
}

export default Services;