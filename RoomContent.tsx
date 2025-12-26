
import React from 'react';
import { motion } from 'framer-motion';

export const IntroRoom = () => (
  <div className="flex flex-col items-center text-center max-w-2xl px-8">
    <motion.h1 
      initial={{ scale: 0.8, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      className="pixel-font text-8xl md:text-9xl mb-4 text-white drop-shadow-[0_0_20px_rgba(45,212,191,0.6)]"
    >
      JAP
    </motion.h1>
    <p className="text-xl md:text-2xl text-teal-400 font-light tracking-widest uppercase mb-6">
      UI/UX Designer • Product Learner • Curious Mind
    </p>
    <motion.div 
      initial={{ opacity: 0 }} 
      animate={{ opacity: 1 }} 
      transition={{ delay: 1 }}
      className="text-slate-500 italic text-lg"
    >
      "Wander through my thoughts 👻"
    </motion.div>
  </div>
);

export const AboutRoom = () => (
  <div className="flex flex-col max-w-3xl px-12">
    <h2 className="pixel-font text-5xl mb-8 text-teal-300">THE JOURNEY</h2>
    <div className="space-y-6 text-lg leading-relaxed text-slate-300">
      <p>
        IIT Madras BS student. Core team at <span className="text-teal-400 font-semibold underline decoration-teal-900 underline-offset-4">ONBA AI</span>.
      </p>
      <div className="bg-teal-950/20 p-8 rounded-[2.5rem] border border-teal-500/20 backdrop-blur-xl relative overflow-hidden group">
        <p className="text-teal-500 text-sm uppercase tracking-widest mb-3 font-bold">The Mission</p>
        <p className="text-sky-100/90 leading-relaxed italic">
          "I am learning how to learn effectively—breaking down complex systems and using AI as a strategic tool to build the products of tomorrow."
        </p>
      </div>
    </div>
  </div>
);

export const SkillsRoom = () => (
  <div className="flex flex-col max-w-2xl px-12">
    <h2 className="pixel-font text-4xl mb-8 text-teal-300">THE TOOLKIT</h2>
    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
      {[
        { title: 'UI/UX Design', details: 'Figma, Prototyping, Systems' },
        { title: 'Databases', details: 'SQL, Structured Data' },
        { title: 'Development', details: 'React, Tailwind, Frontend' },
        { title: 'AI Strategy', details: 'Prompting, Workflows' }
      ].map((skill, idx) => (
        <motion.div 
          key={idx}
          whileHover={{ y: -3, borderColor: 'rgba(45,212,191,0.5)' }}
          className="bg-slate-900/60 p-4 rounded-[1.5rem] border border-slate-800 transition-all flex flex-col gap-1 shadow-lg backdrop-blur-md"
        >
          <div className="text-teal-400 pixel-font text-lg tracking-wide flex items-center gap-2">
            <span className="w-2 h-2 bg-teal-500 rounded-full shadow-[0_0_8px_rgba(45,212,191,1)]" />
            {skill.title}
          </div>
          <div className="text-slate-400 text-sm font-light">{skill.details}</div>
        </motion.div>
      ))}
    </div>
  </div>
);

export const ProjectsRoom = () => (
  <div className="flex flex-col max-w-6xl px-8 w-full">
    <h2 className="pixel-font text-4xl mb-10 text-teal-300 text-center uppercase tracking-[0.2em]">The Gallery</h2>
    
    <div className="flex gap-8 overflow-x-auto pb-10 px-4 scrollbar-hide no-scrollbar snap-x snap-mandatory justify-center">
      {/* PROJECT 1: Banking App */}
      <motion.div 
        whileHover={{ y: -10, scale: 1.02 }}
        transition={{ type: "spring", stiffness: 200, damping: 25 }}
        className="min-w-[280px] max-w-[280px] snap-center bg-slate-900/40 border border-teal-500/20 rounded-[2.5rem] overflow-hidden flex flex-col shadow-2xl backdrop-blur-md"
      >
        <div className="relative aspect-[9/14] bg-[#0c313a] p-4 flex flex-col items-center">
          <div className="w-full h-full bg-[#185563]/50 rounded-[2rem] border border-white/10 flex flex-col p-4 shadow-inner">
             <div className="flex justify-between items-center text-white/40 text-[8px] mb-2 px-1">
                <span className="bg-white/5 px-1.5 rounded-full">9:41 AM</span>
                <span>📡 🔋</span>
             </div>
             <div className="h-7 bg-white/10 rounded-full mb-4 px-3 flex items-center text-white/30 text-[9px] border border-white/5">🔍 Search...</div>
             <div className="flex-1 bg-black/10 rounded-[1.5rem] flex flex-col p-4 items-center justify-center overflow-hidden">
                <motion.div 
                  animate={{ y: [0, -6, 0] }}
                  transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                  className="w-full aspect-square bg-[#0b2b33] rounded-2xl flex items-center justify-center text-3xl mb-4 shadow-xl border border-white/5"
                >
                  🐱
                </motion.div>
                <div className="grid grid-cols-4 gap-2 w-full">
                   {[...Array(8)].map((_, i) => (
                     <div key={i} className="aspect-square bg-black/80 rounded-lg flex items-center justify-center text-[8px] border border-white/5 text-red-500/80">❤️</div>
                   ))}
                </div>
             </div>
          </div>
          <div className="absolute inset-0 bg-gradient-to-t from-[#081e26] via-transparent to-transparent pointer-events-none" />
          <div className="absolute bottom-6 text-center px-3 w-full">
             <h3 className="text-white font-bold text-lg mb-0.5">Banking App</h3>
             <p className="text-teal-500/60 text-[8px] uppercase tracking-widest font-bold">UI/UX Case Study</p>
          </div>
        </div>
        <div className="p-4">
          <a href="https://www.figma.com/proto/iscGKnFkefa6S18BiaBTr5/bank-app?node-id=0-1&t=YbpXHmKViXz12g0r-1" target="_blank" className="block w-full text-center py-3 bg-teal-600/10 border border-teal-500/30 rounded-xl text-teal-300 pixel-font text-xl hover:bg-teal-500/20 transition-all">VIEW FIGMA</a>
        </div>
      </motion.div>

      {/* PROJECT 2: Dark Login */}
      <motion.div 
        whileHover={{ y: -10, scale: 1.02 }}
        transition={{ type: "spring", stiffness: 200, damping: 25 }}
        className="min-w-[280px] max-w-[280px] snap-center bg-slate-900/40 border border-slate-700/30 rounded-[2.5rem] overflow-hidden flex flex-col shadow-2xl backdrop-blur-md"
      >
        <div className="relative aspect-[9/14] bg-black p-5 flex flex-col items-center justify-center">
          <motion.div 
            animate={{ scale: [1, 1.15, 1], opacity: [0.2, 0.4, 0.2] }}
            transition={{ duration: 8, repeat: Infinity }}
            className="absolute top-0 right-0 w-48 h-48 bg-teal-950 rounded-full blur-[80px] -mr-24 -mt-24" 
          />
          <div className="z-10 w-full px-6">
             <h4 className="text-4xl font-serif text-white mb-8 tracking-tight">Login</h4>
             <div className="border-b border-white/10 py-2 mb-6 flex justify-between items-center">
                <span className="text-white/20 font-serif text-base">username</span> 
                <span className="text-white/40 text-xs">👤</span>
             </div>
             <div className="border-b border-white/10 py-2 mb-10 flex justify-between items-center">
                <span className="text-white/20 font-serif text-base">password</span> 
                <span className="text-white/40 text-xs">🔒</span>
             </div>
             <div className="w-full py-3.5 bg-gradient-to-b from-[#1c3d4a] to-[#0c1d24] rounded-full text-center text-white/60 font-serif text-base border border-white/5">login</div>
          </div>
          <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent pointer-events-none" />
          <div className="absolute bottom-6 text-center px-3 w-full">
             <h3 className="text-white font-bold text-lg mb-0.5">Dark Interface</h3>
             <p className="text-slate-500 text-[8px] uppercase tracking-widest font-bold">Visual Language</p>
          </div>
        </div>
        <div className="p-4">
          <a href="https://www.figma.com/proto/kVhHZQJEbPJ1Vf6QDEddBd/Untitled?node-id=1-2&t=YbpXHmKViXz12g0r-1" target="_blank" className="block w-full text-center py-3 bg-slate-800/20 border border-slate-700/50 rounded-xl text-slate-300 pixel-font text-xl hover:bg-slate-800/40 transition-all">VIEW FIGMA</a>
        </div>
      </motion.div>

      {/* PROJECT 3: Social App */}
      <motion.div 
        whileHover={{ y: -10, scale: 1.02 }}
        transition={{ type: "spring", stiffness: 200, damping: 25 }}
        className="min-w-[280px] max-w-[280px] snap-center bg-slate-900/40 border border-teal-500/20 rounded-[2.5rem] overflow-hidden flex flex-col shadow-2xl backdrop-blur-md"
      >
        <div className="relative aspect-[9/14] bg-[#1a1a2e] p-4 flex flex-col items-center">
          <div className="w-full h-full bg-[#16213e] rounded-[2rem] border border-white/10 flex flex-col p-4">
             <div className="flex justify-between items-center text-white/40 text-[8px] mb-4 px-1">
                <span>⚡ Social</span>
                <span>✨ 🔋</span>
             </div>
             <div className="flex flex-col gap-3">
                {[...Array(3)].map((_, i) => (
                  <div key={i} className="h-12 bg-white/5 rounded-xl flex items-center gap-2 p-2">
                    <div className="w-8 h-8 bg-teal-500/20 rounded-full" />
                    <div className="flex-1">
                      <div className="h-1.5 w-14 bg-white/20 rounded-full mb-1" />
                      <div className="h-1.5 w-8 bg-white/10 rounded-full" />
                    </div>
                  </div>
                ))}
             </div>
             <div className="mt-auto h-9 bg-white/5 rounded-full flex justify-around items-center">
                <span className="text-teal-400 text-xs">🏠</span>
                <span className="text-white/20 text-xs">💬</span>
                <span className="text-white/20 text-xs">👤</span>
             </div>
          </div>
          <div className="absolute inset-0 bg-gradient-to-t from-[#1a1a2e] via-transparent to-transparent pointer-events-none" />
          <div className="absolute bottom-6 text-center px-3 w-full">
             <h3 className="text-white font-bold text-lg mb-0.5">Social Feed</h3>
             <p className="text-teal-500/60 text-[8px] uppercase tracking-widest font-bold">Interactive Study</p>
          </div>
        </div>
        <div className="p-4">
          <div className="block w-full text-center py-3 bg-teal-600/5 border border-teal-500/20 rounded-xl text-teal-300/40 pixel-font text-xl cursor-default">SOON</div>
        </div>
      </motion.div>
    </div>
  </div>
);

export const ContactRoom = () => (
  <div className="flex flex-col items-center text-center max-w-2xl px-8">
    <h2 className="pixel-font text-7xl mb-6 text-white drop-shadow-[0_0_15px_rgba(255,255,255,0.2)]">SAY HI</h2>
    <p className="text-xl text-slate-300 mb-12 font-light leading-relaxed">
      "I am currently learning, experimenting, and evolving. Let's build something meaningful together."
    </p>
    
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 w-full max-w-lg">
       <motion.a 
         href="https://www.instagram.com/kitty.__.pitty/"
         target="_blank"
         whileHover={{ scale: 1.05, y: -5 }}
         whileTap={{ scale: 0.95 }}
         className="px-8 py-5 bg-teal-950/20 border border-teal-500/20 rounded-[2.5rem] text-teal-400 pixel-font text-2xl flex items-center justify-center gap-3 hover:border-teal-400 hover:text-teal-300 transition-all shadow-xl backdrop-blur-md"
       >
         <span>📸</span> INSTAGRAM
       </motion.a>
       
       <motion.a 
         href="mailto:japneetkaurr266@gmail.com"
         whileHover={{ scale: 1.05, y: -5 }}
         whileTap={{ scale: 0.95 }}
         className="px-8 py-5 bg-teal-950/20 border border-teal-500/20 rounded-[2.5rem] text-teal-400 pixel-font text-2xl flex items-center justify-center gap-3 hover:border-teal-400 hover:text-teal-300 transition-all shadow-xl backdrop-blur-md"
       >
         <span>✉️</span> GMAIL
       </motion.a>

       <motion.a 
         href="#"
         whileHover={{ scale: 1.05, y: -5 }}
         whileTap={{ scale: 0.95 }}
         className="px-8 py-5 bg-teal-950/20 border border-teal-500/20 rounded-[2.5rem] text-teal-400 pixel-font text-2xl flex items-center justify-center gap-3 hover:border-teal-400 hover:text-teal-300 transition-all shadow-xl backdrop-blur-md"
       >
         <span>🔗</span> LINKEDIN
       </motion.a>

       <motion.a 
         href="#"
         whileHover={{ scale: 1.05, y: -5 }}
         whileTap={{ scale: 0.95 }}
         className="px-8 py-5 bg-teal-950/20 border border-teal-500/20 rounded-[2.5rem] text-teal-400 pixel-font text-2xl flex items-center justify-center gap-3 hover:border-teal-400 hover:text-teal-300 transition-all shadow-xl backdrop-blur-md"
       >
         <span>🕊️</span> TWITTER
       </motion.a>
    </div>

    <p className="text-slate-800 mt-24 text-[10px] uppercase tracking-[1em] font-bold select-none opacity-50">Stay curious 👻✨</p>
  </div>
);
