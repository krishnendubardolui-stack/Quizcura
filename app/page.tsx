"use client";

import { useState } from "react";
import { motion, AnimatePresence, Variants } from "framer-motion";
import { Stethoscope, ShieldPlus, BookOpen, ChevronRight, FileQuestion, ArrowLeft, Bell, MapPin } from "lucide-react";

export default function Home() {
  // State to track which section is open ('home', 'notices', 'magazines', 'coordinators')
  const [activeSection, setActiveSection] = useState<"home" | "notices" | "magazines" | "coordinators">("home");

  // Initial Staggered Animation
  const containerVariants: Variants = {
    hidden: { opacity: 0 },
    show: { opacity: 1, transition: { staggerChildren: 0.15, delayChildren: 0.2 } }
  };

  const itemVariants: Variants = {
    hidden: { opacity: 0, y: 30 },
    show: { opacity: 1, y: 0, transition: { type: "spring", stiffness: 70, damping: 15 } }
  };

  return (
    <main className="relative min-h-screen bg-[#0B1120] flex overflow-hidden font-sans text-slate-300">
      
      {/* 1. Ambient Background Glowing Orbs */}
      <div className="fixed top-1/4 left-1/4 w-[500px] h-[500px] bg-emerald-500/10 rounded-full blur-[120px] mix-blend-screen pointer-events-none" />
      <div className="fixed bottom-1/4 right-1/4 w-[400px] h-[400px] bg-cyan-500/10 rounded-full blur-[100px] mix-blend-screen pointer-events-none" />
      <div className="fixed inset-0 bg-medical-grid opacity-30 pointer-events-none" />

      {/* --- MASTER CONTAINER (Splits into 2 columns when a section is active) --- */}
      <div className={`relative z-10 w-full max-w-[1600px] mx-auto flex flex-col lg:flex-row transition-all duration-700 ease-in-out ${activeSection === 'home' ? 'items-center justify-center' : 'items-start pt-10 lg:pt-20'}`}>

        {/* --- LEFT SIDE: HERO & NAVIGATION --- */}
        <motion.div 
          layout
          className={`flex flex-col transition-all duration-700 ease-in-out ${activeSection === 'home' ? 'w-full px-6 items-center text-center' : 'w-full lg:w-[400px] px-8 lg:px-12 items-start text-left shrink-0 lg:border-r border-slate-800/50'}`}
        >
          {/* Permanent Medical Preloader Elements */}
          <motion.div layout className={`flex flex-col ${activeSection === 'home' ? 'items-center mt-10' : 'items-start'} justify-center mb-6`}>
            {/* Pulsing Stethoscope & Orbital Rings */}
            <div className={`relative flex items-center justify-center transition-all duration-700 ${activeSection === 'home' ? 'w-28 h-28' : 'w-16 h-16'}`}>
              <motion.div animate={{ rotate: 360 }} transition={{ duration: 8, repeat: Infinity, ease: "linear" }} className="absolute inset-0 rounded-full border border-emerald-500/30 border-t-transparent border-l-transparent" />
              <motion.div animate={{ rotate: -360 }} transition={{ duration: 5, repeat: Infinity, ease: "linear" }} className="absolute inset-2 rounded-full border border-cyan-400/30 border-b-transparent border-r-transparent" />
              <motion.div animate={{ scale: [1, 1.1, 1] }} transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }} className="relative z-20 text-emerald-400 drop-shadow-[0_0_15px_rgba(16,185,129,0.8)]">
                <Stethoscope size={activeSection === 'home' ? 48 : 24} />
              </motion.div>
            </div>

            {/* Continuous Looping ECG Line */}
            <div className={`mt-4 relative transition-all duration-700 ${activeSection === 'home' ? 'w-64 h-16' : 'w-40 h-8'}`}>
              <svg viewBox="0 0 300 50" className="w-full h-full drop-shadow-[0_0_12px_rgba(34,211,238,0.8)]">
                <motion.path d="M0 25 L30 25 L40 10 L50 40 L60 25 L90 25 L100 5 L110 45 L120 25 L150 25 L160 15 L170 35 L180 25 L300 25" fill="transparent" stroke="url(#ecg-gradient)" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" animate={{ pathLength: [0, 1, 0], opacity: [0.2, 1, 0.2] }} transition={{ duration: 3, repeat: Infinity, ease: "linear" }} />
                <defs><linearGradient id="ecg-gradient" x1="0%" y1="0%" x2="100%" y2="0%"><stop offset="0%" stopColor="#10b981" stopOpacity="0" /><stop offset="50%" stopColor="#22d3ee" /><stop offset="100%" stopColor="#10b981" stopOpacity="0" /></linearGradient></defs>
              </svg>
            </div>
          </motion.div>

          {/* QUIZCURA COMPANY LOGOTYPE */}
          <motion.div layout className={`mb-10 flex flex-col ${activeSection === 'home' ? 'items-center' : 'items-start'} justify-center cursor-pointer`} onClick={() => setActiveSection('home')}>
            <motion.div layout style={{ fontFamily: "sans-serif", fontSize: activeSection === 'home' ? "2.5rem" : "1.75rem", fontWeight: "900", letterSpacing: "0.4em", background: "linear-gradient(to right, #34d399, #22d3ee)", WebkitBackgroundClip: "text", color: "transparent", textTransform: "uppercase", textShadow: "0 0 40px rgba(34,211,238,0.3)", transition: "all 0.5s" }}>
              Quizcura
            </motion.div>
            <motion.div layout style={{ color: "#94a3b8", fontSize: activeSection === 'home' ? "0.875rem" : "0.6rem", letterSpacing: "0.4em", textTransform: "uppercase", marginTop: "0.5rem", fontWeight: "600", transition: "all 0.5s" }}>
              Medical Intelligence
            </motion.div>
          </motion.div>

          {/* Title & Subtitle (Hides when a section is active to save space) */}
          <AnimatePresence>
            {activeSection === 'home' && (
              <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: "auto" }} exit={{ opacity: 0, height: 0 }} className="overflow-hidden">
                <h1 className="text-4xl md:text-6xl font-bold font-serif leading-tight tracking-tight mb-6" style={{ color: "#ffffff", textShadow: "0 2px 10px rgba(0,0,0,0.5)" }}>
                  Master Medicine. <br/>
                  <span style={{ background: "linear-gradient(to right, #34d399, #5eead4, #22d3ee)", WebkitBackgroundClip: "text", color: "transparent" }}>Elevate Practice.</span>
                </h1>
                <p className="max-w-2xl mx-auto text-lg md:text-xl mb-12 font-light leading-relaxed" style={{ color: "#cbd5e1" }}>
                  The premier interactive hub for medical events, digital magazines, and rigorous clinical quizzes designed for late-night ward study.
                </p>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Action Buttons (Turn into a vertical sidebar menu when active) */}
          <motion.div layout className={`flex w-full ${activeSection === 'home' ? 'flex-col sm:flex-row flex-wrap justify-center gap-5' : 'flex-col gap-4 mt-4'}`}>
            
            <button onClick={() => setActiveSection('notices')} className={`group relative px-6 py-4 rounded-xl font-bold tracking-wide transition-all duration-300 flex items-center ${activeSection === 'home' ? 'justify-center w-full sm:w-auto hover:scale-105' : 'justify-start w-full hover:translate-x-2'}`} style={{ backgroundColor: activeSection === 'notices' ? "#06b6d4" : "rgba(6, 182, 212, 0.1)", color: activeSection === 'notices' ? "#0f172a" : "#06b6d4", border: activeSection === 'notices' ? "none" : "1px solid rgba(6, 182, 212, 0.3)" }}>
              <FileQuestion size={20} className="mr-3" /> Latest Quiz Notices
            </button>

            <button onClick={() => setActiveSection('magazines')} className={`group relative px-6 py-4 rounded-xl font-bold tracking-wide transition-all duration-300 flex items-center ${activeSection === 'home' ? 'justify-center w-full sm:w-auto hover:scale-105' : 'justify-start w-full hover:translate-x-2'}`} style={{ backgroundColor: activeSection === 'magazines' ? "#10b981" : "rgba(16, 185, 129, 0.1)", color: activeSection === 'magazines' ? "#0f172a" : "#10b981", border: activeSection === 'magazines' ? "none" : "1px solid rgba(16, 185, 129, 0.3)" }}>
              <BookOpen size={20} className="mr-3" /> Clinical Magazines
            </button>
            
            <button onClick={() => setActiveSection('coordinators')} className={`group px-6 py-4 rounded-xl font-bold tracking-wide transition-all duration-300 flex items-center ${activeSection === 'home' ? 'justify-center w-full sm:w-auto hover:scale-105' : 'justify-start w-full hover:translate-x-2'}`} style={{ backgroundColor: activeSection === 'coordinators' ? "#22d3ee" : "rgba(34, 211, 238, 0.1)", color: activeSection === 'coordinators' ? "#0f172a" : "#22d3ee", border: activeSection === 'coordinators' ? "none" : "1px solid rgba(34, 211, 238, 0.3)" }}>
              <ShieldPlus size={20} className="mr-3" /> State Coordinators
            </button>

            {/* Back to Home Button (Only shows in sidebar mode) */}
            <AnimatePresence>
              {activeSection !== 'home' && (
                <motion.button initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setActiveSection('home')} className="mt-8 flex items-center text-slate-500 hover:text-white transition-colors text-sm font-medium uppercase tracking-widest">
                  <ArrowLeft size={16} className="mr-2" /> Return to Main Menu
                </motion.button>
              )}
            </AnimatePresence>
            
          </motion.div>
        </motion.div>

        {/* --- RIGHT SIDE: DYNAMIC CONTENT AREA --- */}
        <AnimatePresence mode="wait">
          {activeSection !== 'home' && (
            <motion.div 
              key={activeSection}
              initial={{ opacity: 0, x: 40 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -40 }}
              transition={{ duration: 0.5, ease: "easeOut" }}
              className="w-full lg:flex-1 h-screen overflow-y-auto px-6 py-10 lg:p-16 pb-32"
            >
              {activeSection === 'notices' && <NoticesSection />}
              {activeSection === 'magazines' && <MagazinesSection />}
              {activeSection === 'coordinators' && <CoordinatorsSection />}
            </motion.div>
          )}
        </AnimatePresence>

      </div>
    </main>
  );
}

/* =========================================
   DYNAMIC CONTENT COMPONENTS (PLACEHOLDERS)
   ========================================= */

function NoticesSection() {
  return (
    <div>
      <h2 className="text-3xl font-serif text-white mb-8 border-b border-slate-800 pb-4">Latest Clinical Notices</h2>
      <div className="space-y-4">
        {[1, 2, 3].map((item) => (
          <div key={item} className="p-6 rounded-2xl bg-slate-900/40 border border-slate-700/50 backdrop-blur-md hover:border-cyan-500/50 transition-colors cursor-pointer group">
            <div className="flex items-start justify-between">
              <div className="flex items-center gap-4">
                <div className="p-3 rounded-full bg-cyan-500/10 text-cyan-400 group-hover:bg-cyan-500 group-hover:text-slate-900 transition-colors">
                  <Bell size={24} />
                </div>
                <div>
                  <h3 className="text-xl font-semibold text-white mb-1">Weekly Anatomy & Physiology Quiz {item}</h3>
                  <p className="text-sm text-slate-400">Published: Feb 24, 2026 • Mandatory for 2nd Year MBBS</p>
                </div>
              </div>
              <ChevronRight className="text-slate-600 group-hover:text-cyan-400" />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function MagazinesSection() {
  return (
    <div>
      <h2 className="text-3xl font-serif text-white mb-8 border-b border-slate-800 pb-4">Clinical Magazines Library</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {[1, 2, 3, 4].map((item) => (
          <div key={item} className="rounded-2xl bg-slate-900/40 border border-slate-700/50 backdrop-blur-md overflow-hidden hover:-translate-y-2 transition-transform cursor-pointer group">
            <div className="h-48 bg-gradient-to-br from-emerald-900/50 to-slate-900 flex items-center justify-center border-b border-slate-800">
              <BookOpen size={48} className="text-emerald-500/50 group-hover:text-emerald-400 transition-colors" />
            </div>
            <div className="p-6">
              <span className="text-xs font-bold uppercase tracking-widest text-emerald-400 mb-2 block">Volume 12 • Issue {item}</span>
              <h3 className="text-xl font-semibold text-white mb-2">Modern Diagnostic Pathways</h3>
              <p className="text-sm text-slate-400">A comprehensive review of new diagnostic tools in cardiology and neurology.</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function CoordinatorsSection() {
  return (
    <div>
      <h2 className="text-3xl font-serif text-white mb-8 border-b border-slate-800 pb-4">State Level Coordinators</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
        {['West Bengal', 'Delhi', 'Maharashtra', 'Karnataka', 'Tamil Nadu'].map((state, i) => (
          <div key={i} className="p-6 rounded-2xl bg-slate-900/40 border border-slate-700/50 backdrop-blur-md hover:border-cyan-400/50 transition-colors">
            <div className="flex items-center gap-3 mb-4">
              <MapPin className="text-cyan-400" size={20} />
              <h3 className="text-lg font-semibold text-white">{state}</h3>
            </div>
            <div className="space-y-2">
              <p className="text-sm text-slate-300 font-medium">Dr. Coordinator Name</p>
              <p className="text-xs text-slate-500">Regional Medical Director</p>
              <button className="mt-4 w-full py-2 rounded-lg bg-slate-800 text-cyan-400 text-sm font-medium hover:bg-cyan-500 hover:text-slate-900 transition-colors">
                Contact Office
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}