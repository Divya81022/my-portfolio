import React from "react";
import { FaReact, FaHtml5, FaCss3Alt, FaNodeJs, FaBootstrap, FaGithub, FaJava } from 'react-icons/fa';
import { SiTailwindcss, SiJavascript, SiMongodb } from 'react-icons/si';

const Skills = () => {
  const skills = [
    {
      id: 1,
      src: <FaReact size={50} />,
      title: "React.js",
      style: "shadow-cyan-500",
      color: "text-cyan-400",
    },
    {
      id: 2,
      src: <SiJavascript size={50} />,
      title: "JavaScript",
      style: "shadow-yellow-500",
      color: "text-yellow-400",
    },
    {
      id: 3,
      src: <SiTailwindcss size={50} />,
      title: "Tailwind CSS",
      style: "shadow-sky-400",
      color: "text-sky-400",
    },
    {
      id: 4,
      src: <FaHtml5 size={50} />,
      title: "HTML5",
      style: "shadow-orange-500",
      color: "text-orange-500",
    },
    {
      id: 5,
      src: <FaCss3Alt size={50} />,
      title: "CSS3",
      style: "shadow-blue-500",
      color: "text-blue-500",
    },
    {
      id: 6,
      src: <FaBootstrap size={50} />,
      title: "Bootstrap",
      style: "shadow-purple-500",
      color: "text-purple-600",
    },
    {
      id: 7,
      src: <FaNodeJs size={50} />,
      title: "Node JS",
      style: "shadow-green-500",
      color: "text-green-500",
    },
    {
      id: 8,
      src: <SiMongodb size={50} />,
      title: "MongoDB",
      style: "shadow-green-400",
      color: "text-green-400",
    },
    {
      id: 9,
      src: <FaGithub size={50} />,
      title: "GitHub",
      style: "shadow-gray-400",
      color: "text-gray-400",
    },
    {
      id: 10,
      src: <FaJava size={50} />,
      title: "Java",
      style: "shadow-cyan-500",
      color: "text-cyan-400",
    }
  ];

  return (
    <div name="skills" className="w-full min-h-screen bg-black text-white py-20 relative">
        {/* Background Grid Pattern */}
        <div className="absolute inset-0 z-0 opacity-10"
           style={{
             backgroundImage: "linear-gradient(#333 1px, transparent 1px), linear-gradient(90deg, #333 1px, transparent 1px)",
             backgroundSize: "30px 30px"
           }}
        ></div>

      <div className="max-w-screen-xl mx-auto p-4 flex flex-col justify-center w-full h-full relative z-10">
        
        <div className="pb-8" data-aos="fade-right">
          <p className="text-4xl font-bold border-b-4 border-cyan-500 p-2 inline">
            Technical Skills
          </p>
          <p className="py-6 text-gray-400">Enter stack and technologies I work with</p>
        </div>

        <div className="w-full grid grid-cols-2 sm:grid-cols-3 gap-8 text-center py-8 px-12 sm:px-0">
          {skills.map(({ id, src, title, style, color }, index) => (
            <div
              key={id}
              data-aos="zoom-in"
              data-aos-delay={index * 50}
              className={`group shadow-lg hover:scale-105 duration-500 py-8 rounded-2xl bg-gray-900/50 border border-gray-800 relative overflow-hidden flex flex-col items-center justify-center ${style}`}
            >
            
              <div className={`absolute top-0 left-0 w-full h-full bg-gradient-to-t from-black to-transparent opacity-0 group-hover:opacity-30 duration-500`}></div>

              <div className="relative z-10 flex flex-col items-center">
                  
                  <div className={`mb-4 ${color} group-hover:animate-bounce duration-300 transform scale-110`}>{src}</div>
                  <p className="mt-2 font-bold text-xl tracking-wide">{title}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Skills;