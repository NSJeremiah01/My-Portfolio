import ElecNova from '../img/ElecNova.jpeg'
import Mountaineous from '../img/Mountaineous.jpeg'
import Mypics from '../img/Mypics.jpeg'
import { BackgroundGradientAnimation } from './ui/background-gradient-animation';


function Header() {



  return (  

<div
  className='relative h-screen w-full bg-cover bg-center'
  style={{
    backgroundImage: `linear-gradient(rgba(0,0,0,0.7), rgba(0,0,0,0.7)), url(${Mountaineous})`
  }}
>
  <div >
    <div className="p-4  sticky top-0 z-1000">
      <div className="flex items-center relative  justify-between px-15">
        <div>
          <h1 className='font-bold cursor-pointer'> <span className="text-green-600">S</span>
          <span className='text-white'>UNNY</span>
          </h1>
        </div>
        <div className="gap-20 flex text-right items-center justify-between text-white font-bold cursor-pointer">
          <nav className="gap-5 flex ml-50 ">
          <a className='text-green-600' href="#">Home</a>
          <a href="#">About</a>
          <a href="#">Services</a>
          <a href="#">Resume</a>
          <a href="#">Portfolio</a>
          <a href="#">Blog</a>
          <a  href="#">Contact</a>
          </nav>
        </div>
        <div className="flex mr-20">
         <button className="text-green-600 border-1 p-2 cursor-pointer">Contact Me</button>
       </div>
      </div>
    </div>

   <div className='items-center justify-center'>
      <div className='flex justify-center items-center w-full h-full pt-20 cursor-pointer '>
       <img src={ElecNova} alt="" className='rounded-full w-30 hover:scale-105 transition duration-300 cursor-pointer' />
       
      </div>
      <div className='items-center justify-center flex flex-col font-bold'>
         <h1 className='text-green-600'>Ndubuisi Sunday</h1>
         <p className='text-white'>A Creative Freelancer & Full Stack Developer</p>
      </div>
   </div>
    <div className='absolute bottom-8 left-8'>
      <p className='text-white font-bold'>——— Scroll Down</p>
    </div>
  </div>  

</div>




  );
}

export default Header;