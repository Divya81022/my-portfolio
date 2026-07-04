import React from "react";
import { FaArrowDown } from "react-icons/fa";
import { Link } from "react-scroll";

const Home = () => {
  return (
    <div
      name="home"
      // CHANGE: 'items-center' and 'justify-center' 
      className="w-full h-screen bg-black relative flex flex-col items-center justify-center overflow-hidden"
    >
      {/* --- BACKGROUND START --- */}
      <div className="absolute inset-0 z-0 opacity-20"
           style={{
             backgroundImage: "linear-gradient(#333 1px, transparent 1px), linear-gradient(90deg, #333 1px, transparent 1px)",
             backgroundSize: "40px 40px"
           }}
      ></div>
      <div className="absolute inset-0 z-0 bg-gradient-to-t from-black via-transparent to-black"></div>
      <div className="absolute inset-0 z-0 bg-gradient-to-r from-black via-transparent to-black"></div>
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[300px] md:w-[600px] h-[300px] md:h-[600px] bg-cyan-500/20 rounded-full blur-[100px] z-0"></div>
      {/* --- BACKGROUND END --- */}


      {/* --- MAIN CONTENT (CENTERED) --- */}
     
      <div className="relative z-10 p-4 max-w-4xl w-full mx-auto text-center flex flex-col items-center justify-center pt-20">
        
        {/* Badge */}
        <div className="py-2 px-6 rounded-full bg-white/5 backdrop-blur-sm border border-white/10 text-cyan-400 text-xs md:text-sm mb-6 tracking-wider uppercase font-semibold mx-auto" data-aos="fade-down">
          Web Developer
        </div>

        {/* Big Heading */}
        <h1 className="text-4xl sm:text-6xl md:text-8xl font-bold text-white leading-tight mb-6" data-aos="zoom-in">
          Design. <span className="text-gray-500">Build.</span> <br />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-600">
            Improve.
          </span>
        </h1>

        <p className="text-gray-400 text-base sm:text-xl max-w-2xl mx-auto mb-10 leading-relaxed font-light px-4" data-aos="fade-up" data-aos-delay="200">
          Hi, I'm <span className="text-white font-medium">Divya Kumari</span>. 
          I craft beautiful and functional web interfaces using **React.js** & **Tailwind CSS**.
        </p>

        {/* --- BUTTONS (Centered on Mobile) --- */}
        <div className="flex flex-col sm:flex-row gap-6 items-center justify-center w-full" data-aos="fade-up" data-aos-delay="400">

          <Link
            to="projects"
            smooth duration={500} offset={-100}
            className="group relative px-8 py-3 w-fit rounded-full bg-gradient-to-r from-cyan-500 to-blue-600 text-white font-bold text-lg cursor-pointer overflow-hidden shadow-lg shadow-cyan-500/30 hover:scale-105 duration-300"
          >
            <span className="relative z-10 flex items-center gap-2">
              View Projects <FaArrowDown size={15} />
            </span>
          </Link>

          <a
          href="/Divya's_Resume.pdf"
            download={true}
            className="group relative px-8 py-3 w-fit rounded-full bg-transparent text-cyan-400 font-bold text-lg border-2 border-cyan-500 cursor-pointer hover:bg-cyan-500 hover:text-white duration-300"
          >
             Download CV
          </a>

        </div>

      </div>

      {/* Scroll Down Indicator */}
      <div className="absolute bottom-10 animate-bounce text-gray-600 hidden md:block">
        <FaArrowDown size={25} />
      </div>

    </div>
  );
};

export default Home;
