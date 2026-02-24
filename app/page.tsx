"use client";

import { motion } from "framer-motion";
import { useEffect, useState } from "react";
import { Activity, Calendar, BookOpen, Users } from "lucide-react"; // Added more icons
import Navbar from "./components/Navbar";

export default function Home() {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 3500);
    return () => clearTimeout(timer);
  }, []);

  return (
    <main className="min-h-screen bg-[#020617] overflow-x-hidden text-slate-200">
      
      {/* Premium Ambient Background Glow */}
      <div className="fixed inset-0 z-0 pointer-events-none">
        <div className="absolute top-[-20%] left-[-10%] w-[50%] h-[50%] rounded-full bg-blue-900/20 blur-[120px]"></div>
        <div className="absolute bottom-[-20%] right-[-10%] w-[50%] h-[50%] rounded-full bg-emerald-900/10 blur-[120px]"></div>
      </div>

      {/* Relaxing Medical Loading Screen */}
      {loading && (
        <motion.div 
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-[#020617]"
          initial={{ opacity: 1 }}
          animate={{ opacity: 0, y: "-100%" }}
          transition={{ duration: 1, delay: 2.5, ease: "easeInOut" }}
        >
          {/* Softly Pulsing Medical EKG Icon */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8, filter: "blur(4px)" }}
            animate={{ 
              opacity: 1, 
              scale: [0.9, 1.1, 0.95, 1.05, 1], 
              filter: "blur(0px)" 
            }}
            transition={{ 
              duration: 2.5, 
              ease: "easeInOut", 
              times: [0, 0.2, 0.5, 0.8, 1] 
            }}
            className="mb-6 text-emerald-400 drop-shadow-[0_0_15px_rgba(52,211,153,0.5)]"
          >
            <Activity size={70} strokeWidth={1.5} />
          </motion.div>

          {/* Logo Text */}
          <motion.h1 
            className="text-4xl md:text-5xl font-bold tracking-[0.3em] text-blue-500 font-serif drop-shadow-md"
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.2, delay: 0.5, ease: "easeOut" }}
          >
            QUIZCURA
          </motion.h1>

          {/* Calming Subtitle */}
          <motion.p
             className="mt-4 text-slate-400 tracking-[0.2em] text-xs uppercase"
             initial={{ opacity: 0 }}
             animate={{ opacity: 1 }}
             transition={{ duration: 1.5, delay: 1 }}
          >
            Curating Knowledge
          </motion.p>
        </motion.div>
      )}

      {/* The Navigation Bar - Now actually rendered on the page! */}
      <Navbar />

      {/* Main Content Wrapper (keeps it above the background glow) */}
      <div className="relative z-10">
        
        {/* Hero Section */}
        <section className="relative min-h-screen flex flex-col items-center justify-center px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, delay: 3 }}
            className="mb-6 inline-flex items-center gap-2 px-4 py-2 rounded-full border border-blue-500/30 bg-blue-500/10 text-blue-400 text-sm"
          >
            <span className="w-2 h-2 rounded-full bg-blue-400 animate-pulse"></span>
            Registrations open for the upcoming state quiz
          </motion.div>

          <motion.h1 
            className="text-5xl md:text-7xl font-bold tracking-tight mb-6 text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-emerald-400 font-serif"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 3.2 }}
          >
            Elevating Medical Knowledge
          </motion.h1>
          
          <motion.p 
            className="mt-4 max-w-2xl text-lg text-slate-400 mx-auto leading-relaxed"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 3.4 }}
          >
            The premier platform for medical college quizzes, academic magazines, and inter-state collaborative learning.
          </motion.p>

          <motion.div
             initial={{ opacity: 0, y: 30 }}
             animate={{ opacity: 1, y: 0 }}
             transition={{ duration: 0.8, delay: 3.6 }}
             className="mt-10 flex flex-col sm:flex-row gap-4"
          >
              <button className="px-8 py-4 rounded-full bg-blue-600 text-white font-semibold hover:bg-blue-700 transition-all shadow-[0_0_20px_rgba(37,99,235,0.3)] hover:scale-105">
                  Explore Upcoming Events
              </button>
              <button className="px-8 py-4 rounded-full border border-slate-700 text-slate-300 font-semibold hover:bg-slate-800 transition-all hover:text-white">
                  Read Latest Magazine
              </button>
          </motion.div>
        </section>

        {/* Quick Access Grid Section */}
        <section className="py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            
            {/* Card 1 */}
            <motion.div 
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.6 }}
              className="bg-slate-900/50 border border-slate-800 p-8 rounded-2xl hover:border-blue-500/50 transition-colors group cursor-pointer backdrop-blur-sm"
            >
              <Calendar className="text-blue-500 mb-6 group-hover:scale-110 transition-transform" size={40} />
              <h3 className="text-2xl font-serif font-bold text-white mb-3">Event Notices</h3>
              <p className="text-slate-400">Stay updated on the latest medical quizzes happening across different colleges and states.</p>
            </motion.div>

            {/* Card 2 */}
            <motion.div 
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="bg-slate-900/50 border border-slate-800 p-8 rounded-2xl hover:border-emerald-500/50 transition-colors group cursor-pointer backdrop-blur-sm"
            >
              <BookOpen className="text-emerald-500 mb-6 group-hover:scale-110 transition-transform" size={40} />
              <h3 className="text-2xl font-serif font-bold text-white mb-3">Magazines & PDFs</h3>
              <p className="text-slate-400">Access high-quality medical literature, previous quiz question banks, and academic publications.</p>
            </motion.div>

            {/* Card 3 */}
            <motion.div 
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="bg-slate-900/50 border border-slate-800 p-8 rounded-2xl hover:border-blue-500/50 transition-colors group cursor-pointer backdrop-blur-sm"
            >
              <Users className="text-blue-500 mb-6 group-hover:scale-110 transition-transform" size={40} />
              <h3 className="text-2xl font-serif font-bold text-white mb-3">State Coordinators</h3>
              <p className="text-slate-400">Connect with Quizcura representatives from various medical colleges to organize or participate.</p>
            </motion.div>

          </div>
        </section>

      </div>
    </main>
  );
}