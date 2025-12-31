import React from "react";
import { FaGithub, FaExternalLinkAlt } from "react-icons/fa";

const Projects = () => {
  const projects = [
    {
      id: 1,
      title: "To-Do List App",
      desc: "A smart task management tool built with React hooks. Features include task addition, deletion, and completion tracking with local storage support.",
      tech: ["React.js", "Node.js", "Docker","MERN Stack"],
      code: "https://github.com/Divya81022/TodoList",
      demo: "#",
      style: "shadow-purple-500/50", // Purple Glow
    },
    {
      id: 2,
      title: "Responsive Portfolio",
      desc: "This very portfolio website! Designed with mobile-first principles, smooth animations, and a modern dark-themed UI.",
      tech: ["React.js", "Tailwind CSS", "AOS"],
      code: "https://github.com/Divya81022/portfolio",
      demo: "#",
      style: "shadow-cyan-500/50", // Cyan Glow
    },
    {
      id: 3,
      title: "E-Commerce Dashboard",
      desc: "A visual dashboard concept for admin panels. Displays charts, user stats, and recent orders using dynamic components.",
      tech: ["React.js", "Chart.js", "CSS3","Local Storage"],
      code: "#",
      demo: "#",
      style: "shadow-blue-500/50", // Blue Glow
    }
  ];

  return (
    <div name="projects" className="w-full min-h-screen bg-black text-white py-20 relative overflow-hidden">
      
      {/* Background Decor */}
      <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-b from-black via-gray-900 to-black z-0"></div>

      <div className="max-w-screen-xl p-4 mx-auto flex flex-col justify-center w-full h-full relative z-10">
        
        {/* --- Heading --- */}
        <div className="pb-10" data-aos="fade-down">
          <p className="text-4xl font-bold inline border-b-4 border-cyan-500">
            Projects
          </p>
          <p className="py-6 text-gray-400">Check out some of my recent work</p>
        </div>

        {/* --- Projects Grid --- */}
        <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-8 px-12 sm:px-0">
          
          {projects.map(({ id, title, desc, tech, code, demo, style }) => (
            <div 
              key={id} 
              data-aos="fade-up" 
              data-aos-delay={id * 100}
              className={`group rounded-2xl bg-gray-900/50 border border-gray-700 hover:border-gray-500 shadow-lg hover:shadow-2xl hover:-translate-y-2 duration-300 flex flex-col justify-between overflow-hidden ${style}`}
            >
              
              {/* Card Content */}
              <div className="p-6">
                 <div className="flex justify-between items-center mb-4">
                    <h3 className="text-2xl font-bold text-white group-hover:text-cyan-400 duration-300">{title}</h3>
                
                 </div>
                 
                 <p className="text-gray-400 text-sm mb-6 leading-relaxed">
                   {desc}
                 </p>

                 {/* Tech Stack Pills */}
                 <div className="flex flex-wrap gap-2 mb-6">
                   {tech.map((t, i) => (
                     <span key={i} className="text-xs font-medium bg-gray-800 text-cyan-300 border border-gray-600 px-3 py-1 rounded-full">
                       {t}
                     </span>
                   ))}
                 </div>
              </div>

              {/* Buttons Area */}
              <div className="flex items-center justify-between p-4 bg-gray-800/50 border-t border-gray-700">
                 <a href={demo} className="flex items-center gap-2 text-gray-300 hover:text-white hover:underline cursor-pointer">
                    <FaExternalLinkAlt size={15} /> Demo
                 </a>
                 <a href={code} className="flex items-center gap-2 text-gray-300 hover:text-white hover:underline cursor-pointer">
                    <FaGithub size={18} /> Code
                 </a>
              </div>

            </div>
          ))}

        </div>
      </div>
    </div>
  );
};

export default Projects;