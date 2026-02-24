"use client";

import { motion } from "framer-motion";
import { Stethoscope, ShieldPlus } from "lucide-react";

export default function Preloader() {
  return (
    <motion.div
      // 1. The Exit Animation (Smooth fade out to reveal the site)
      initial={{ opacity: 1 }}
      exit={{ opacity: 0, scale: 1.1, filter: "blur(10px)" }}
      transition={{ duration: 0.8, ease: "easeInOut" }}
      className="fixed inset-0 z-[100] flex items-center justify-center bg-[#0B1120] overflow-hidden"
    >
      {/* Background Ambient Glows */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[300px] h-[300px] bg-emerald-500/20 rounded-full blur-[80px] mix-blend-screen animate-pulse" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[200px] h-[200px] bg-cyan-500/20 rounded-full blur-[60px] mix-blend-screen animate-pulse delay-75" />

      <div className="relative z-10 flex flex-col items-center justify-center">
        {/* 2. The Central Medical Container */}
        <div className="relative w-32 h-32 flex items-center justify-center">
          {/* Rotating Orbital Rings */}
          <motion.div
            animate={{ rotate: 360 }}
            transition={{ duration: 8, repeat: Infinity, ease: "linear" }}
            className="absolute inset-0 rounded-full border border-emerald-500/30 border-t-transparent border-l-transparent"
          />
          <motion.div
            animate={{ rotate: -360 }}
            transition={{ duration: 5, repeat: Infinity, ease: "linear" }}
            className="absolute inset-2 rounded-full border border-cyan-400/30 border-b-transparent border-r-transparent"
          />

          {/* Pulsing Stethoscope Icon */}
          <motion.div
            animate={{ scale: [1, 1.1, 1] }}
            transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
            className="relative z-20 text-white drop-shadow-[0_0_15px_rgba(16,185,129,0.6)]"
          >
            <Stethoscope size={48} />
          </motion.div>
        </div>

        {/* 3. The Drawing ECG Line Animation */}
        <div className="mt-8 w-64 h-12 relative">
          <svg
            viewBox="0 0 300 50"
            className="w-full h-full drop-shadow-[0_0_10px_rgba(34,211,238,0.8)]"
          >
            <motion.path
              d="M0 25 L30 25 L40 10 L50 40 L60 25 L90 25 L100 5 L110 45 L120 25 L150 25 L160 15 L170 35 L180 25 L300 25"
              fill="transparent"
              stroke="url(#ecg-gradient)"
              strokeWidth="3"
              strokeLinecap="round"
              strokeLinejoin="round"
              initial={{ pathLength: 0, opacity: 0 }}
              animate={{
                pathLength: [0, 1, 0], // Draws the line out, then back in
                opacity: [0, 1, 0],
              }}
              transition={{
                duration: 3,
                repeat: Infinity,
                ease: "easeInOut",
              }}
            />
            <defs>
              <linearGradient id="ecg-gradient" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#10b981" stopOpacity="0" />
                <stop offset="50%" stopColor="#22d3ee" />
                <stop offset="100%" stopColor="#10b981" stopOpacity="0" />
              </linearGradient>
            </defs>
          </svg>
        </div>
          
         {/* Loading Text */}
         <motion.p 
            initial={{ opacity: 0 }}
            animate={{ opacity: [0, 1, 0] }}
            transition={{ duration: 3, repeat: Infinity }}
            className="mt-4 text-emerald-400/80 font-serif tracking-widest text-sm"
         >
            INITIALIZING VITAL SYSTEMS...
         </motion.p>

      </div>
    </motion.div>
  );
}