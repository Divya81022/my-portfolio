import React from "react";
import { FaHeart } from "react-icons/fa";

const Footer = () => {
  return (
    <div className="w-full bg-black text-gray-400 py-8 border-t border-gray-800 text-center relative z-10">
      
      <p className="flex items-center justify-center gap-2 text-sm sm:text-base">
        © {new Date().getFullYear()} Divya Kumari. All rights reserved.
      </p>
      
      <p className="text-xs mt-2 flex items-center justify-center gap-1">
        Made with <FaHeart className="text-red-500 animate-pulse" /> using React & Tailwind
      </p>

    </div>
  );
};

export default Footer;