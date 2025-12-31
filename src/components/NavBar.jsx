import React, { useState } from "react";
import { FaBars, FaTimes, FaHome, FaUser, FaCode, FaBriefcase, FaEnvelope } from "react-icons/fa";
import { Link } from "react-scroll";

const NavBar = () => {
  const [nav, setNav] = useState(false);

  const links = [
    { id: 1, link: "home", icon: <FaHome /> },
    { id: 2, link: "about", icon: <FaUser /> },
    { id: 3, link: "skills", icon: <FaCode /> },
    { id: 4, link: "projects", icon: <FaBriefcase /> },
    { id: 5, link: "contact", icon: <FaEnvelope /> },
  ];

  return (
    <div className="flex justify-between items-center w-full h-20 px-4 text-white bg-black fixed top-0 left-0 z-50 border-b border-gray-800 shadow-md shadow-cyan-500/10">
      
      {/* --- LOGO --- */}
      <div>
        <Link to="home" smooth duration={500} className="cursor-pointer group">
           {/* Logo Padding Fix bhi included hai */}
           <h1 className="text-5xl font-signature font-bold animate-logo-shine drop-shadow-[0_0_10px_rgba(34,211,238,0.8)] hover:scale-110 duration-300 py-4 px-4 leading-relaxed ml-2">
             Divya K.
           </h1>
        </Link>
      </div>

      {/* --- DESKTOP MENU --- */}
      <ul className="hidden md:flex">
        {links.map(({ id, link }) => (
          <li
            key={id}
            className="px-4 cursor-pointer capitalize font-medium text-gray-400 hover:scale-105 duration-200 hover:text-cyan-400"
          >
            <Link to={link} smooth duration={500} offset={-80}>
              {link}
            </Link>
          </li>
        ))}
      </ul>

      {/* --- MOBILE HAMBURGER ICON --- */}
      {/* FIX: 'z-[100]' lagaya taaki ye Menu ke upar dikhe */}
      <div
        onClick={() => setNav(!nav)}
        className="cursor-pointer pr-4 z-[100] text-gray-400 md:hidden hover:text-cyan-400"
      >
        {nav ? <FaTimes size={30} /> : <FaBars size={30} />}
      </div>

      {/* --- MOBILE MENU --- */}
      {nav && (
        <ul className="flex flex-col justify-center items-center absolute top-0 left-0 w-full h-screen bg-black text-gray-400 z-40">
          {links.map(({ id, link, icon }) => (
            <li
              key={id}
              className="px-4 cursor-pointer capitalize py-6 text-3xl hover:text-cyan-400 hover:scale-105 duration-200"
            >
              <Link
                onClick={() => setNav(!nav)}
                to={link}
                smooth
                duration={500}
                className="flex items-center gap-4"
              >
                <span className="text-cyan-500 text-2xl">{icon}</span>
                {link}
              </Link>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};

export default NavBar;