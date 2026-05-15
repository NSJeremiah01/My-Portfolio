import { useState } from "react";
import { ToastContainer, toast } from "react-toastify";

function Contact() {

  
  const [ formData, setFormData ] = useState({
   name: '',
   email: '',
   message: '',
   subject: '',
  });

   const handleChange = (e) => {
   const { name, value } = e.target;
   setFormData((prevData) => ({
    ...prevData,
    [name]: value
   }));

   };
  
    const handleSubmit = (e) => {
    e.preventDefault();
    console.log('Form submitted smoothly!');
    toast.success('Message send successfully!', {
      position: "top-right",
      autoClose: 5000,
      hideProgressBar: false,
      closeOnClick: false,
      pauseOnHover: true,
      draggable: true,
      progress: undefined,
      theme: "colored",
      
      });

      setFormData({
        name: '',
        email: '',
        message: '',
        subject: '',
      });
   };
    
   

  return ( 
    <div className="h-auto w-full bg-[#0f172a] ">
     
     <div className="flex justify-end relative top-15 items-end font-bold ">
            <h1 className="text-white">03 <span className="text-green-600">—</span></h1>
           </div>
     <div id="contact" className="py-20">
        <div className="flex flex-col items-center text-white gap-2">
          <h2 className="text-green-600 font-bold text-[15px]">GET IN TOUCH</h2>
          <h2 className="text-4xl"> <span className="underline decoration-green-500 decoration-2 underline-offset-4">Con</span>tact Me</h2>
          <p>Have a project in mind or want to collaborate? Send me a message and l'll get back to you as soon as possible.</p>
        </div>
        
        <div className="text-white  pt-14 px-6 ">
          <form action="" onSubmit={handleSubmit}  className="flex flex-col  gap-2  ">
          <input required  type="text" name='name' value={formData.name} onChange={handleChange} placeholder="Your Name" className="bg-[#1e293b] w-full px-4 py-3 rounded-lg pl-4 outline-none border border-white/10 placeholder-white/40 focus:border-green-500 transition-colors"/>
          <input required type="email" name='email' value={formData.email} onChange={handleChange} placeholder="Your Email" className="bg-[#1e293b] w-full px-4 py-3 rounded-lg pl-4 outline-none border border-white/10 placeholder-white/40 focus:border-green-500 transition-colors" />
          <input required type="text" name="subject" value={formData.subject} onChange={handleChange} placeholder="Subject" className="bg-[#1e293b] w-full px-4 py-3 rounded-lg pl-4 outline-none border border-white/10 placeholder-white/40 focus:border-green-500 transition-colors" />
          <textarea required rows={5} name="message" id=""  value={formData.message} onChange={handleChange} placeholder="Your Message" className="bg-[#1e293b] w-full px-4 py-3 rounded-lg pl-4 outline-none border border-white/10 placeholder-white/40 focus:border-green-500 transition-colors resize-none"></textarea>
          <button type="submit" className='text-white w-auto ml-auto block py-2.5 px-5 bg-green-500 rounded-lg hover:bg-green-600  transition-colors duration-200 cursor-pointer font-bold self-center sm:self-end'>Send Message</button>

          </form>
          <ToastContainer />
        </div>
     </div>

    </div>


   );
}

export default Contact;