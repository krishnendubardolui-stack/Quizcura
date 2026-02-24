"use client";

import { motion } from "framer-motion";
import { Menu, X } from "lucide-react";
import { useState } from "react";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  // Animation for the Navbar sliding down from the top
  // Removed the 'ease' property to bypass the strict Netlify TypeScript build error
  const navVariants = {
    hidden: { y: -100, opacity: 0 },
    visible: { 
        y: 0, 
        opacity: 1, 
        transition: { duration: 0.8, delay: 3.5 } 
    }
  };

  return (
    <motion.nav 
      initial="hidden"
      animate="visible"
      variants={navVariants}
      className="fixed w-full z-50 top-0 glass-nav"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          
          {/* Brand Logo */}
          <div className="flex-shrink-0">
            <span className="text-2xl font-bold tracking-wider text-blue-400 font-serif">QC.</span>
          </div>
          
          {/* Desktop Menu */}
          <div className="hidden md:flex space-x-8">
            {['Events', 'Magazines', 'Notices', 'Coordinators'].map((item) => (
              <a key={item} href={`#${item.toLowerCase()}`} className="text-sm font-medium hover:text-emerald-400 transition-colors text-slate-200">
                {item}
              </a>
            ))}
          </div>

          {/* Mobile Hamburger Menu Button */}
          <div className="md:hidden">
            <button 
                onClick={() => setIsOpen(!isOpen)} 
                className="text-gray-300 hover:text-white focus:outline-none"
            >
              {isOpen ? <X size={28} /> : <Menu size={28} />}
            </button>
          </div>

        </div>
      </div>

      {/* Mobile Slide-in Menu */}
      {isOpen && (
        <motion.div 
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: "auto" }}
          className="md:hidden glass-nav border-t border-slate-800"
        >
          <div className="px-4 pt-2 pb-4 space-y-2 shadow-xl">
             {['Events', 'Magazines', 'Notices', 'Coordinators'].map((item) => (
              <a 
                key={item} 
                href={`#${item.toLowerCase()}`} 
                onClick={() => setIsOpen(false)}
                className="block px-3 py-2 rounded-md text-base font-medium hover:bg-slate-800 hover:text-emerald-400 text-slate-200 transition-colors"
              >
                {item}
              </a>
            ))}
          </div>
        </motion.div>
      )}
    </motion.nav>
  );
}