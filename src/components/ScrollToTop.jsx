import React, { useEffect, useState } from "react";
import { FaArrowUp } from "react-icons/fa";

const ScrollToTop = () => {
  const [isVisible, setIsVisible] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      // Calculation for scrolling
      const totalHeight = document.documentElement.scrollHeight - window.innerHeight;
      const currentScroll = window.scrollY;
      const scrollValue = (currentScroll / totalHeight) * 100;
      
      setScrollProgress(scrollValue);

      // Show button only after scrolling down 100px
      if (currentScroll > 100) {
        setIsVisible(true);
      } else {
        setIsVisible(false);
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  // SVG Circle calculation
  const radius = 20;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference - (scrollProgress / 100) * circumference;

  return (
    <div 
      className={`fixed bottom-10 right-10 z-50 transition-all duration-500 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}`}
    >
      <div 
        onClick={scrollToTop}
        className="relative w-14 h-14 flex items-center justify-center cursor-pointer hover:scale-110 duration-300"
      >
        {/* Progress Circle SVG */}
        <svg className="absolute top-0 left-0 w-full h-full transform -rotate-90 text-cyan-500">
           {/* Base Grey Circle */}
           <circle
             cx="28" cy="28" r={radius}
             fill="none"
             stroke="currentColor"
             strokeWidth="3"
             className="text-gray-700"
           />
           {/* Dynamic Progress Circle */}
           <circle
             cx="28" cy="28" r={radius}
             fill="none"
             stroke="currentColor"
             strokeWidth="3"
             strokeDasharray={circumference}
             strokeDashoffset={strokeDashoffset}
             strokeLinecap="round"
             className="text-cyan-400 transition-all duration-100 ease-out"
           />
        </svg>

        {/* Center Arrow Icon */}
        <div className="w-9 h-9 bg-gray-900 rounded-full flex items-center justify-center shadow-lg border border-gray-700 hover:bg-cyan-500 hover:text-white hover:border-cyan-500 duration-300">
           <FaArrowUp size={15} className="text-white" />
        </div>
      </div>
    </div>
  );
};

export default ScrollToTop;