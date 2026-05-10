import Mypics from "../img/Mypics.jpeg"


function Body() {



  return ( 
   <div className="bg-[#0f172a]">
         
         <div className="flex justify-end relative top-15 items-end font-bold ">
            <h1 className="text-white">01 <span className="text-green-600">—</span></h1>
           </div>
          
      <div className="flex min-h-screen  px-8 gap-10 items-center flex-col md:flex-row mx-30">

          <div>
            <img src={Mypics} alt="" className="w-240 rounded-lg hover:scale-105 transition duration-300 cursor-pointer" />
          </div>
           
         <div className="">
            <div>
              <h2 className="text-green-600 tracking-widest">Discover</h2>
              <h1 className="pb-4 text-3xl text-white font-bold"><span className="underline decoration-green-500 decoration-2 underline-offset-8">Abo</span>ut Me</h1>

            </div>
            
              <div className="text-white">
                <p>
                  My name is Ndubuisi Sunday. I'm a Freelancer Full Stack Developer based in Enugu, Nigeria, and I'm very passionate and dedicated to my work. With 2 years experience as a professional Full Stack Developer, I have acquired the skills necessary to build great and premium website.
                </p>
              </div>
              <div className="flex border-2 gap-20 p-4 mt-4 text-white border-green-500 leading-8">
                <div>
                <p>
                  <strong>Name:</strong> Ndubuisi Sunday
                </p>

                <p>
                  <strong>Phone:</strong> +234 806 1522 298
                </p>

                <p>
                  <strong>Experience:</strong> 6 Years
                </p>

                <p>
                  <strong>Skype:</strong> ndubuisi.sunday
                </p>
                </div>

                <div>
                  <p>
                    <strong>Age:</strong> 29
                  </p>

                  <p>
                    <strong>Address:</strong> 37, Udoji Strt, Enugu
                  </p>

                  <p>
                    <strong>Freelance:</strong> Available
                  </p>

                  <p>
                    <strong>Dribbble:</strong> sunday.dribble
                  </p>
                 </div>

                 

              </div>

                    <div className="mt-4">
                     <button className="bg-green-600 text-white font-bold px-5 py-2 rounded-xl hover:bg-green-400 text-sm">DOWNLOAD CV</button>
                  </div>
                  
          </div>

           


      </div>
    </div>




   );
}

export default Body;