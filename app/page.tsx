"use client";

import { useState } from "react";
import { motion, AnimatePresence, Variants } from "framer-motion";
import { 
  Stethoscope, ShieldPlus, BookOpen, ChevronRight, FileQuestion, 
  ArrowLeft, Bell, MapPin, Sparkles, HeartPulse, X, ShoppingCart, 
  HelpCircle, MessageSquare, Phone 
} from "lucide-react";

export default function Home() {
  const [activeSection, setActiveSection] = useState<"home" | "notices" | "magazines" | "coordinators">("home");
  
  // NEW STATE: To control the sliding top-right side menu
  const [isSideMenuOpen, setIsSideMenuOpen] = useState(false);

  const containerVariants: Variants = {
    hidden: { opacity: 0 },
    show: { opacity: 1, transition: { staggerChildren: 0.15, delayChildren: 0.1 } }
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

      {/* =========================================
          NEW: TOP RIGHT INTERACTIVE MENU BUTTON
          ========================================= */}
      <button 
        onClick={() => setIsSideMenuOpen(true)}
        className="fixed top-6 right-6 lg:top-10 lg:right-10 z-40 p-3 sm:p-4 rounded-full bg-slate-900/60 backdrop-blur-xl border border-slate-700/50 text-emerald-400 hover:text-cyan-400 hover:border-cyan-500/50 hover:shadow-[0_0_25px_rgba(34,211,238,0.25)] transition-all duration-300 group shadow-lg"
      >
        <HeartPulse size={24} className="group-hover:scale-110 transition-transform duration-300 animate-pulse" />
      </button>

      {/* NEW: SLIDE-IN SIDE MENU */}
      <AnimatePresence>
        {isSideMenuOpen && (
          <>
            {/* Dark Overlay behind the menu */}
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsSideMenuOpen(false)}
              className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 cursor-pointer"
            />
            
            {/* The Actual Menu Panel */}
            <motion.div 
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", damping: 25, stiffness: 200 }}
              className="fixed top-0 right-0 h-full w-72 sm:w-80 bg-[#0B1120]/95 backdrop-blur-3xl border-l border-slate-800 z-50 p-6 flex flex-col shadow-2xl"
            >
              {/* Menu Header */}
              <div className="flex items-center justify-between mb-10 mt-2 border-b border-slate-800 pb-4">
                <div className="flex items-center gap-3">
                  <HeartPulse className="text-cyan-400" size={24} />
                  <h3 className="text-xl font-serif font-bold text-white tracking-wide">Portal Access</h3>
                </div>
                <button onClick={() => setIsSideMenuOpen(false)} className="p-2 rounded-full hover:bg-slate-800 text-slate-400 hover:text-white transition-colors">
                  <X size={20} />
                </button>
              </div>

              {/* Menu Interactive Links */}
              <div className="flex flex-col gap-4">
                <MenuOption icon={<ShoppingCart size={20} />} label="Purchase Courses" color="text-emerald-400" bgHover="hover:bg-emerald-500/10" borderHover="hover:border-emerald-500/50" shadowHover="hover:shadow-[0_0_20px_rgba(16,185,129,0.15)]" />
                <MenuOption icon={<HelpCircle size={20} />} label="Help Center" color="text-blue-400" bgHover="hover:bg-blue-500/10" borderHover="hover:border-blue-500/50" shadowHover="hover:shadow-[0_0_20px_rgba(59,130,246,0.15)]" />
                <MenuOption icon={<MessageSquare size={20} />} label="Submit Query" color="text-cyan-400" bgHover="hover:bg-cyan-500/10" borderHover="hover:border-cyan-500/50" shadowHover="hover:shadow-[0_0_20px_rgba(34,211,238,0.15)]" />
                <MenuOption icon={<Phone size={20} />} label="Contact Us" color="text-purple-400" bgHover="hover:bg-purple-500/10" borderHover="hover:border-purple-500/50" shadowHover="hover:shadow-[0_0_20px_rgba(168,85,247,0.15)]" />
              </div>

              {/* Menu Footer */}
              <div className="mt-auto pt-6 border-t border-slate-800 text-center">
                <p className="text-[10px] text-slate-500 uppercase tracking-[0.2em] font-bold">Quizcura Intelligence v1.0</p>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
      {/* ========================================= */}


      {/* --- MASTER CONTAINER --- */}
      <div className={`relative z-10 w-full max-w-[1600px] mx-auto flex flex-col lg:flex-row transition-all duration-700 ease-in-out ${activeSection === 'home' ? 'items-center justify-center' : 'items-start pt-10 lg:pt-20'}`}>

        {/* --- LEFT SIDE: HERO & NAVIGATION --- */}
        <motion.div 
          layout
          className={`flex flex-col transition-all duration-700 ease-in-out ${activeSection === 'home' ? 'w-full px-6 items-center text-center' : 'w-full lg:w-[400px] px-8 lg:px-12 items-start text-left shrink-0 lg:border-r border-slate-800/50 relative z-20 pb-6 lg:pb-0'}`}
        >
          {/* Permanent Medical Preloader Elements */}
          <motion.div layout className={`flex flex-col ${activeSection === 'home' ? 'items-center mt-10' : 'items-start'} justify-center mb-6`}>
            <div className={`relative flex items-center justify-center transition-all duration-700 ${activeSection === 'home' ? 'w-28 h-28' : 'w-16 h-16'}`}>
              <motion.div animate={{ rotate: 360 }} transition={{ duration: 8, repeat: Infinity, ease: "linear" }} className="absolute inset-0 rounded-full border border-emerald-500/30 border-t-transparent border-l-transparent" />
              <motion.div animate={{ rotate: -360 }} transition={{ duration: 5, repeat: Infinity, ease: "linear" }} className="absolute inset-2 rounded-full border border-cyan-400/30 border-b-transparent border-r-transparent" />
              <motion.div animate={{ scale: [1, 1.1, 1] }} transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }} className="relative z-20 text-emerald-400 drop-shadow-[0_0_15px_rgba(16,185,129,0.8)]">
                <Stethoscope size={activeSection === 'home' ? 48 : 24} />
              </motion.div>
            </div>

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

          {/* Title & Subtitle */}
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

          {/* Action Buttons (Perfect Hybrid Logic) */}
          <motion.div layout className={`flex w-full ${activeSection === 'home' ? 'flex-col sm:flex-row flex-wrap justify-center gap-5' : 'flex-col gap-4 mt-4'}`}>
            
            {/* Notices Button */}
            <button 
              onClick={() => setActiveSection('notices')} 
              className={
                activeSection === 'home'
                  ? "group relative px-8 py-4 w-full sm:w-auto rounded-xl font-bold tracking-wide transition-all duration-300 hover:scale-105 hover:shadow-[0_0_40px_rgba(34,211,238,0.4)] flex items-center justify-center gap-2 overflow-hidden"
                  : `group relative px-6 py-4 rounded-xl font-bold tracking-wide transition-all duration-300 flex items-center justify-start w-full overflow-hidden ${activeSection === 'notices' ? 'bg-gradient-to-r from-cyan-500/20 to-transparent border-transparent shadow-[inset_4px_0_0_0_#06b6d4] text-white' : 'border-transparent bg-transparent text-slate-400 hover:text-cyan-400 hover:bg-white/5'}`
              }
              style={activeSection === 'home' ? { backgroundColor: "#06b6d4", color: "#0f172a" } : {}}
            >
              <FileQuestion size={20} className={activeSection === 'home' ? "mr-2" : `mr-3 ${activeSection === 'notices' ? 'text-cyan-400' : ''}`} /> 
              Latest Quiz Notices
            </button>

            {/* Magazines Button */}
            <button 
              onClick={() => setActiveSection('magazines')} 
              className={
                activeSection === 'home'
                  ? "group relative px-8 py-4 w-full sm:w-auto rounded-xl font-bold tracking-wide transition-all duration-300 hover:scale-105 hover:shadow-[0_0_40px_rgba(16,185,129,0.4)] flex items-center justify-center gap-2 overflow-hidden"
                  : `group relative px-6 py-4 rounded-xl font-bold tracking-wide transition-all duration-300 flex items-center justify-start w-full overflow-hidden ${activeSection === 'magazines' ? 'bg-gradient-to-r from-emerald-500/20 to-transparent border-transparent shadow-[inset_4px_0_0_0_#10b981] text-white' : 'border-transparent bg-transparent text-slate-400 hover:text-emerald-400 hover:bg-white/5'}`
              }
              style={activeSection === 'home' ? { backgroundColor: "#10b981", color: "#0f172a" } : {}}
            >
              <BookOpen size={20} className={activeSection === 'home' ? "mr-2" : `mr-3 ${activeSection === 'magazines' ? 'text-emerald-400' : ''}`} /> 
              Clinical Magazines
            </button>
            
            {/* Coordinators Button */}
            <button 
              onClick={() => setActiveSection('coordinators')} 
              className={
                activeSection === 'home'
                  ? "group px-8 py-4 w-full sm:w-auto rounded-xl backdrop-blur-md transition-all duration-300 hover:bg-slate-800 flex items-center justify-center gap-2 hover:shadow-[0_0_30px_rgba(34,211,238,0.15)]"
                  : `group relative px-6 py-4 rounded-xl font-bold tracking-wide transition-all duration-300 flex items-center justify-start w-full overflow-hidden ${activeSection === 'coordinators' ? 'bg-gradient-to-r from-blue-500/20 to-transparent border-transparent shadow-[inset_4px_0_0_0_#3b82f6] text-white' : 'border-transparent bg-transparent text-slate-400 hover:text-blue-400 hover:bg-white/5'}`
              }
              style={activeSection === 'home' ? { color: "#ffffff", borderColor: "#334155", borderWidth: "1px", backgroundColor: "rgba(15, 23, 42, 0.5)" } : {}}
            >
              <ShieldPlus size={20} color={activeSection === 'home' ? "#22d3ee" : "currentColor"} className={activeSection === 'home' ? "mr-2 group-hover:scale-110 transition-transform" : `mr-3 ${activeSection === 'coordinators' ? 'text-blue-400' : ''}`} /> 
              State Coordinators
              {activeSection === 'home' && <ChevronRight size={18} color="#94a3b8" className="group-hover:text-cyan-400 group-hover:translate-x-1 transition-all" />}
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
   HELPER COMPONENT FOR THE SIDE MENU
   ========================================= */
function MenuOption({ icon, label, color, bgHover, borderHover, shadowHover }: { icon: any, label: string, color: string, bgHover: string, borderHover: string, shadowHover: string }) {
  return (
    <div className={`flex items-center gap-4 p-4 rounded-xl border border-slate-800/80 bg-slate-900/40 backdrop-blur-md cursor-pointer transition-all duration-300 ${bgHover} ${borderHover} ${shadowHover} group`}>
      <div className={`p-2 rounded-lg bg-slate-800 group-hover:bg-[#0B1120] transition-colors ${color}`}>
        {icon}
      </div>
      <span className="text-sm font-semibold text-slate-200 group-hover:text-white transition-colors">{label}</span>
      <ChevronRight size={16} className="ml-auto text-slate-600 group-hover:text-white transition-all group-hover:translate-x-1" />
    </div>
  );
}

/* =========================================
   DYNAMIC CONTENT COMPONENTS
   ========================================= */

function NoticesSection() {
  return (
    <div className="max-w-4xl mx-auto">
      <div className="flex items-center justify-between mb-8 border-b border-slate-800 pb-4">
        <h2 className="text-3xl font-serif text-white">Latest Clinical Notices</h2>
        <span className="bg-cyan-500/20 text-cyan-400 text-xs font-bold px-3 py-1 rounded-full border border-cyan-500/30 flex items-center gap-1">
          <Sparkles size={12} /> Live Updates
        </span>
      </div>
      
      <div className="space-y-4">
        {[1, 2, 3].map((item, index) => (
          <motion.div 
            initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: index * 0.1 }}
            key={item} 
            className="p-5 sm:p-6 rounded-2xl bg-gradient-to-br from-slate-900/80 to-slate-900/40 border border-slate-700/50 backdrop-blur-xl hover:border-cyan-500/50 transition-all duration-300 cursor-pointer group hover:-translate-y-1 hover:shadow-[0_10px_30px_rgba(6,182,212,0.1)] relative overflow-hidden"
          >
            <div className="flex items-start justify-between relative z-10">
              <div className="flex items-start sm:items-center gap-4 flex-col sm:flex-row w-full">
                <div className="p-3 rounded-full bg-slate-800/80 text-cyan-400 group-hover:bg-cyan-400 group-hover:text-slate-900 transition-colors shrink-0">
                  <Bell size={22} className={index === 0 ? "animate-pulse" : ""} />
                </div>
                <div className="flex-1">
                  <div className="flex items-center gap-3 mb-1">
                    <h3 className="text-lg sm:text-xl font-semibold text-slate-100 group-hover:text-white transition-colors">Weekly Anatomy & Physiology Quiz {item}</h3>
                    {index === 0 && <span className="bg-emerald-500 text-slate-900 text-[10px] font-bold px-2 py-0.5 rounded-sm uppercase tracking-wider">New</span>}
                  </div>
                  <p className="text-sm text-slate-400">Published: Feb 24, 2026 • Mandatory for 2nd Year MBBS</p>
                </div>
              </div>
              <div className="hidden sm:flex items-center justify-center w-10 h-10 rounded-full bg-slate-800/50 group-hover:bg-cyan-500/20 transition-colors shrink-0">
                <ChevronRight className="text-slate-500 group-hover:text-cyan-400 transition-colors" size={20} />
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}

function MagazinesSection() {
  return (
    <div className="max-w-5xl mx-auto">
      <h2 className="text-3xl font-serif text-white mb-8 border-b border-slate-800 pb-4">Clinical Magazines Library</h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
        {[1, 2, 3, 4].map((item, index) => (
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: index * 0.1 }}
            key={item} 
            className="flex flex-col rounded-2xl bg-slate-900/60 border border-slate-700/50 backdrop-blur-xl overflow-hidden hover:-translate-y-2 hover:shadow-[0_20px_40px_rgba(16,185,129,0.15)] hover:border-emerald-500/50 transition-all duration-300 cursor-pointer group"
          >
            <div className="h-48 bg-gradient-to-br from-emerald-900/40 to-[#0B1120] flex items-center justify-center border-b border-slate-800 relative overflow-hidden">
              <BookOpen size={56} className="text-emerald-500/30 group-hover:text-emerald-400 group-hover:scale-110 transition-all duration-500 relative z-10" />
            </div>
            <div className="p-6 flex-1 flex flex-col">
              <span className="text-xs font-bold uppercase tracking-widest text-emerald-400 mb-2 block">Volume 12 • Issue {item}</span>
              <h3 className="text-xl font-semibold text-white mb-3 leading-snug">Modern Diagnostic Pathways</h3>
              <p className="text-sm text-slate-400 mb-6 flex-1 line-clamp-2">A comprehensive review of new diagnostic tools and their clinical applications.</p>
              <div className="flex items-center text-emerald-400 text-sm font-semibold group-hover:underline underline-offset-4 decoration-2">
                Read Issue <ChevronRight size={16} className="ml-1 group-hover:translate-x-1 transition-transform" />
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}

function CoordinatorsSection() {
  return (
    <div className="max-w-6xl mx-auto">
      <h2 className="text-3xl font-serif text-white mb-8 border-b border-slate-800 pb-4">State Level Coordinators</h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-5">
        {['West Bengal', 'Delhi', 'Maharashtra', 'Karnataka', 'Tamil Nadu', 'Kerala'].map((state, index) => (
          <motion.div 
            initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: index * 0.05 }}
            key={index} 
            className="p-6 rounded-2xl bg-gradient-to-b from-slate-800/40 to-slate-900/40 border border-slate-700/50 backdrop-blur-md hover:border-blue-400/50 transition-all duration-300 hover:shadow-[0_10px_30px_rgba(59,130,246,0.1)] group"
          >
            <div className="flex items-center gap-3 mb-5 border-b border-slate-700/50 pb-4">
              <div className="p-2 rounded-lg bg-blue-500/10 text-blue-400">
                <MapPin size={20} />
              </div>
              <h3 className="text-lg font-semibold text-white tracking-wide">{state}</h3>
            </div>
            <div className="space-y-1">
              <p className="text-sm text-slate-200 font-medium">Dr. Coordinator Name</p>
              <p className="text-xs text-slate-500 uppercase tracking-wider font-semibold">Regional Medical Director</p>
              <button className="mt-5 w-full py-2.5 rounded-xl bg-slate-800/80 border border-slate-700 text-blue-400 text-sm font-semibold hover:bg-blue-500 hover:text-white hover:border-blue-500 transition-all shadow-sm">
                Contact Office
              </button>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}