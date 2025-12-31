import React from "react";
import { FaGraduationCap, FaAward, FaMapMarkerAlt, FaCode } from "react-icons/fa";

const About = () => {
  return (
    <div name="about" className="w-full min-h-screen bg-black text-white py-20">
      <div className="max-w-screen-xl mx-auto p-4 flex flex-col justify-center w-full h-full">
        
        {/* --- Heading --- */}
        <div className="pb-8" data-aos="fade-down">
          <p className="text-4xl font-bold inline border-b-4 border-cyan-500">
            About Me
          </p>
          <p className="py-6 text-gray-400">Get to know more about me</p>
        </div>

        {/* --- Bento Grid Layout --- */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          
          {/* Card 1: Main Introduction (Large Box) */}
          <div 
            className="md:col-span-2 p-8 rounded-2xl bg-gray-900/50 border border-gray-700 hover:border-cyan-500 duration-300 shadow-lg hover:shadow-cyan-500/20"
            data-aos="fade-right"
          >
            <div className="flex items-center gap-4 mb-4">
               <div className="p-3 rounded-full bg-cyan-500/10 text-cyan-400"><FaCode size={25} /></div>
               <h3 className="text-2xl font-bold">Who am I?</h3>
            </div>
            <p className="text-gray-300 leading-relaxed text-lg">
              Hello! I am <span className="text-cyan-400 font-bold">Divya Kumari</span>, a passionate Frontend Developer based in India. 
              I specialize in building responsive, user-friendly, and performant web applications using **React.js** and **Tailwind CSS**.
              <br /><br />
              My journey started with a curiosity for how websites work, and now I turn complex problems into simple, beautiful interface designs. 
              I am eager to contribute to a team and learn from real-world challenges.
            </p>
          </div>

          {/* Card 2: Education 1 (MCA) */}
          <div 
            className="p-6 rounded-2xl bg-gray-900/50 border border-gray-700 hover:border-purple-500 duration-300 shadow-lg hover:shadow-purple-500/20"
            data-aos="fade-left"
          >
             <div className="flex items-center gap-3 mb-4">
                <FaGraduationCap className="text-purple-400" size={30} />
                <h4 className="text-xl font-bold">Masters (MCA)</h4>
             </div>
             <p className="text-gray-400 text-sm">Sikkim Manipal University</p>
             <p className="text-gray-500 text-xs mt-1">2025 - 2027 (Pursuing)</p>
             <div className="mt-4 px-3 py-1 bg-purple-500/10 text-purple-400 text-xs rounded-full w-fit">
                92% in 1st Sem
             </div>
          </div>

          {/* Card 3: Education 2 (B.Sc) */}
          <div 
            className="p-6 rounded-2xl bg-gray-900/50 border border-gray-700 hover:border-blue-500 duration-300 shadow-lg hover:shadow-blue-500/20"
            data-aos="fade-up"
            data-aos-delay="100"
          >
             <div className="flex items-center gap-3 mb-4">
                <FaGraduationCap className="text-blue-400" size={30} />
                <h4 className="text-xl font-bold">Bachelors (B.Sc)</h4>
             </div>
             <p className="text-gray-400 text-sm">Veer Kunwar Singh University</p>
             <p className="text-gray-500 text-xs mt-1">2021 - 2024</p>
             <div className="mt-4 px-3 py-1 bg-blue-500/10 text-blue-400 text-xs rounded-full w-fit">
                Mathematics • 1st Div
             </div>
          </div>

          {/* Card 4: Certification */}
          <div 
            className="p-6 rounded-2xl bg-gray-900/50 border border-gray-700 hover:border-green-500 duration-300 shadow-lg hover:shadow-green-500/20"
            data-aos="fade-up"
            data-aos-delay="200"
          >
             <div className="flex items-center gap-3 mb-4">
                <FaAward className="text-green-400" size={30} />
                <h4 className="text-xl font-bold">Certification</h4>
             </div>
             <p className="text-gray-400 text-sm">Full Stack Web Development</p>
             <p className="text-gray-500 text-xs mt-1">Baroda Institute of Technology</p>
          </div>

          {/* Card 5: Location / Status */}
          <div 
            className="md:col-span-1 p-6 rounded-2xl bg-gradient-to-r from-cyan-600 to-blue-600 border border-none shadow-lg transform hover:scale-105 duration-300"
            data-aos="fade-up"
            data-aos-delay="300"
          >
             <div className="flex flex-col items-center justify-center h-full text-center">
                <FaMapMarkerAlt className="text-white mb-2" size={30} />
                <h3 className="text-2xl font-bold text-white">Vadodara, Gujarat</h3>
                <p className="text-blue-100 mt-2">Open to Relocate</p>
             </div>
          </div>

        </div>
      </div>
    </div>
  );
};

export default About;