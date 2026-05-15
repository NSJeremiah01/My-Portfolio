import ElecNova from '../img/ElecNova.jpeg'
import Mountaineous from '../img/Mountaineous.jpeg'
import Mypics from '../img/Mypics.jpeg'
import { BackgroundGradientAnimation } from './ui/background-gradient-animation';
import { FaArrowDown } from "react-icons/fa6";
import { motion } from 'framer-motion';
import { useState, useRef, useEffect } from 'react';

const navlink = [ 'Home', 'About', 'Services', 'Resume', 'Portfolio', 'Blog', 'Conytact']


function Header() {
 const [menuOpen, setMenuOpen] = useState(false)
 const [scrolleed, setScrolled ] = useState(false)

 useEffect(() => {
  const onScroll = () => setScrolled(window.scrollY > 10)
  window.addEventListener('scroll', onScroll)
  return () => window.removeEventListener('scroll', onScroll)
 }, [])

const borderRef = useRef(null)


  return (  
<div ref={borderRef} id='home' className='relative overflow-hidden h-screen'>
<div 
  className='relative h-screen w-full bg-cover bg-center'
  style={{
    backgroundImage: `linear-gradient(rgba(0,0,0,0.7), rgba(0,0,0,0.7)), url(${Mountaineous})`
  }}
>
  <div >
    <div className="p-4 sticky top-0 z-50">
      <div className="flex flex-col items-center relative  justify-between px-15 md:flex-row">
        <div>
          <h1 className='font-bold cursor-pointer'> <span className="text-green-600">S</span>
          <span className='text-white'>UNNY</span>
          </h1>
        </div>
        <div className="gap-20 flex text-right items-center justify-between text-white font-bold cursor-pointer">
          <nav className="gap-5 flex ml-50 ">
          <a className='text-green-600  hover:text-white/40 active:text-green-500' href="#home">Home</a>
          <a href="#about" className='hover:text-white/40 active:text-green-500'>About</a>
          <a href="#services" className='hover:text-white/40 active:text-green-500'>Services</a>
          <a href="#" className='hover:text-white/40 active:text-green-500'>Resume</a>
          <a href="#" className='hover:text-white/40 active:text-green-500'>Portfolio</a>
          <a href="#" className='hover:text-white/40 active:text-green-500'>Blog</a>
          <a  href="#contact" className='hover:text-white/40 active:text-green-500 '>Contact</a>
          </nav>
        </div>
        <div className="flex mr-20">
         <a href='#contact' className="text-green-600 border p-2 cursor-pointer hover:text-white/40 active:text-green-500">Contact Me</a>

         {/* Hamburger (mobile) */}

         <button className='md:hidden text-white/40 text-2xl hover:text-white' onClick={() => setMenuOpen(!menuOpen)}
           aria-label = 'Toggle menu'
         >
          {menuOpen ? '✕' : '☰'}
         
         </button>
       </div>
        
        {/* Mobile Dropdown Menu */}
          {menuOpen && (
            <div>
          <nav className="md:hidden flex flex-col gap-3 mt-3 px-4 text-white font-bold bg-black/80 py-4 rounded-lg">
          <a className='text-green-600  hover:text-white/40 active:text-green-500' href="#home">Home</a>
          <a href="#about" className='hover:text-white/40 active:text-green-500'>About</a>
          <a href="#services" className='hover:text-white/40 active:text-green-500'>Services</a>
          <a href="#" className='hover:text-white/40 active:text-green-500'>Resume</a>
          <a href="#" className='hover:text-white/40 active:text-green-500'>Portfolio</a>
          <a href="#" className='hover:text-white/40 active:text-green-500'>Blog</a>
          <a  href="#contact" className='hover:text-white/40 active:text-green-500 '>Contact</a>
          </nav>
        
        <div className="flex mr-20">
         <a href='#contact' className="text-green-600 border p-2 cursor-pointer hover:text-white/40 active:text-green-500">Contact Me</a>
          </div>
           </div>
          )}

      </div>
    </div>

   <div className='flex flex-col items-center justify-center'>
      <motion.div drag dragSnapToOrigin whileHover={{scale:1.2}} className='relative inline-block justify-center items-center m-10 cursor-pointer'>
       <img src={ElecNova} alt="" className='rounded-full w-28 h-28 hover:scale-105 transition duration-300 cursor-pointer border-2 border-green-500 object-cover text-start' />
       <div className='animate-spin-slow absolute -inset-8 rounded-full border border-dashed border-green-500/40 '/>
      </motion.div>
      <div className='items-center justify-center flex flex-col font-bold'>
        <motion.div
        initial={{ opacity: 0, y:40 }}
        animate={{ opacity:1, y:0 }}
        transition={{ duration: 0.6 }}
        >
         <h1 className='text-green-600'>Ndubuisi Sunday</h1>
         </motion.div>
         <p className='text-white'>A Creative Freelancer & Full Stack Developer based in Enugu, Nigeria</p>
      </div>
      <div className='text-white flex items-center justify-center gap-2 mt-6 cursor-pointer '>
          
         <motion.a whileHover={{scale:1.2}} href="#" className=' border-green-500 px-4 py-2 bg-green-500 rounded-lg hover:bg-green-600 hover:text-black transition-colors '>View My Work</motion.a>
         <motion.button drag dragConstraints={borderRef} dragMomentum={false} dragElastic={0.5} whileDrag={{scale:1.1, zIndex:2000}} whileHover={{scale: 1.2}} className='bg-transparent border border-green-500 px-4 py-2  rounded-lg text-green-500 hover:bg-green-600 hover:text-black transition-colors cursor-pointer'>Hire Me</motion.button>
      </div>

   </div>
  
    <div className='absolute bottom-8 left-8 flex items-center gap-2 animate-bob'>
      <FaArrowDown className='text-green-500 font-bold ' />
      <p className='text-white font-bold '> Scroll Down</p>
    </div>
  </div>  

</div>
</div>



  );
}

export default Header;