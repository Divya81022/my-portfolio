import React from "react";
import { FaEnvelope, FaLinkedin, FaGithub } from "react-icons/fa";

const Contact = () => {
  return (
    <div
      name="contact"
      className="w-full min-h-screen bg-black text-white p-4 py-20 relative overflow-hidden"
    >
      {/* Background Effect */}
      <div className="absolute right-0 bottom-0 w-[500px] h-[500px] bg-cyan-500/10 rounded-full blur-[100px] z-0 pointer-events-none"></div>

      <div className="flex flex-col p-4 justify-center max-w-screen-xl mx-auto h-full relative z-10">
        
        {/* Heading */}
        <div className="pb-8 text-center md:text-left">
          <p className="text-4xl font-bold inline border-b-4 border-cyan-500">
            Contact
          </p>
          <p className="py-6 text-gray-400">Submit the form below to get in touch with me</p>
        </div>

        <div className="grid md:grid-cols-2 gap-8 items-start">
          
          {/* --- LEFT SIDE: INFO & NOTE --- */}
          <div className="flex flex-col gap-6" data-aos="fade-right">
             <div className="bg-gray-900/50 p-6 rounded-2xl border border-gray-800">
                <h3 className="text-2xl font-bold text-white mb-4">Let's Connect</h3>
                <p className="text-gray-400 mb-6 leading-relaxed">
                  I'm currently looking for new opportunities. Whether you have a question or just want to say hi, I'll try my best to get back to you!
                </p>
                
                {/* --- STRICT NOTE --- */}
                <div className="bg-red-500/10 border-l-4 border-red-500 p-4 rounded-r-lg mb-6">
                   <p className="text-red-400 text-sm font-semibold tracking-wide">
                     PLEASE NOTE:
                   </p>
                   <p className="text-gray-300 text-sm mt-1">
                     Only <span className="text-white font-bold">serious recruiters</span> and legitimate project inquiries will be entertained. Spam or irrelevant messages will be ignored.
                   </p>
                </div>

                {/* Social Links */}
                <div className="flex gap-6 mt-4">
                   <a href="https://linkedin.comhttps://www.linkedin.com/in/divya-kumari-a75045310?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=android_app" target="_blank" rel="noreferrer" className="hover:text-cyan-400 hover:scale-110 duration-300">
                      <FaLinkedin size={30} />
                   </a>
                   <a href="https://github.com/Divya81022" target="_blank" rel="noreferrer" className="hover:text-cyan-400 hover:scale-110 duration-300">
                      <FaGithub size={30} />
                   </a>
                   <a href="mailto:your-email@gmail.com" className="hover:text-cyan-400 hover:scale-110 duration-300">
                      <FaEnvelope size={30} />
                   </a>
                </div>
             </div>
          </div>


          {/* --- RIGHT SIDE: FORM --- */}
          <div className="bg-gray-900/30 backdrop-blur-sm p-8 rounded-2xl border border-gray-800 shadow-2xl" data-aos="fade-left">
            <form action="https://formspree.io/f/mregnnva" method="POST" className="flex flex-col gap-4">
              
              {/* Name */}
              <div className="flex flex-col gap-2">
                  <label className="text-sm text-gray-400 font-medium">Your Name</label>
                  <input type="text" name="name" placeholder="Enter your name" className="p-3 bg-black/50 border border-gray-700 rounded-lg text-white focus:outline-none focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500 duration-200" required />
              </div>

              {/* Email */}
              <div className="flex flex-col gap-2">
                  <label className="text-sm text-gray-400 font-medium">Your Email</label>
                  <input type="email" name="email" placeholder="Enter your email" className="p-3 bg-black/50 border border-gray-700 rounded-lg text-white focus:outline-none focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500 duration-200" required />
              </div>

              {/* Message */}
              <div className="flex flex-col gap-2">
                  <label className="text-sm text-gray-400 font-medium">Message</label>
                  <textarea name="message" rows="6" placeholder="Type your message here..." className="p-3 bg-black/50 border border-gray-700 rounded-lg text-white focus:outline-none focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500 duration-200 resize-none" required></textarea>
              </div>

              <button className="text-white bg-gradient-to-r from-cyan-500 to-blue-600 px-6 py-3 my-4 rounded-lg font-bold hover:scale-105 hover:shadow-lg hover:shadow-cyan-500/30 duration-300">
                Send Message
              </button>
            </form>
          </div>

        </div>
      </div>
    </div>
  );
};

export default Contact;