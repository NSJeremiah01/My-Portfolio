import { FaGithub, FaLinkedin } from "react-icons/fa";
import { FaXTwitter,  } from "react-icons/fa6";
import { FaDribbbleSquare } from "react-icons/fa";


function Footer() {

  return (  
  <div className="h-auto w-full gap-6 flex flex-col items-center bg-[#0b1120] text-white/40 py-10">
    <div>
      <p>&copy; 2026 <span className="text-green-600">Ndubuisi Sunday</span>. All rights reserved. </p>

    </div>
    
    <div className="flex gap-4">
      <a href="https://github.com/NSJeremiah01" target="_blank" className="active:text-green-500 hover:text-white"><FaGithub /></a>
      <a href="https://www.linkedin.com/in/sunday-ndubuisi-9005a522b/" target="_blank" className="active:text-green-500 hover:text-white"><FaLinkedin /></a>
      <a href="https://x.com/CryptoJeremy01" target="_blank" className="active:text-green-500 hover:text-white"><FaXTwitter /></a>
      <a href="https://dribbble.com/ndubuisisundayj05" target="_blank" className="active:text-green-500 hover:text-white" ><FaDribbbleSquare /></a>
    </div>

  </div>


  );
}

export default Footer;