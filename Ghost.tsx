
import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { GhostState } from '../types';

interface GhostProps {
  state: GhostState;
  facingRight: boolean;
}

const Ghost: React.FC<GhostProps> = ({ state, facingRight }) => {
  const springConfig = { type: "spring", stiffness: 300, damping: 20 };
  const floatingSpring = { duration: 3.5, repeat: Infinity, ease: "easeInOut" };

  return (
    <motion.div
      className="relative flex items-center justify-center"
      style={{ width: 140, height: 140 }}
      animate={{
        y: state === GhostState.IDLE ? [0, -10, 0] : 0,
      }}
      transition={floatingSpring}
    >
      <div className={`relative flex flex-col items-center transition-transform duration-500 ${facingRight ? 'scale-x-100' : 'scale-x-[-1]'}`}>
        
        {/* Magical Floating Paws - Independent Animations */}
        <motion.div 
          className="absolute -left-4 top-1/2 w-3 h-3 bg-white rounded-full shadow-[0_0_15px_rgba(255,255,255,0.8)] z-30"
          animate={{ 
            y: [-15, 5, -15],
            x: [-5, 5, -5],
            opacity: [0.7, 1, 0.7],
            scale: [1, 1.2, 1]
          }}
          transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
        />
        <motion.div 
          className="absolute -right-4 top-1/3 w-3 h-3 bg-white rounded-full shadow-[0_0_15px_rgba(255,255,255,0.8)] z-30"
          animate={{ 
            y: [5, -15, 5],
            x: [5, -5, 5],
            opacity: [1, 0.7, 1],
            scale: [1.2, 1, 1.2]
          }}
          transition={{ duration: 4.5, repeat: Infinity, ease: "easeInOut", delay: 0.5 }}
        />

        {/* Floating Dot on Top */}
        <motion.div 
          className="w-2 h-2 bg-black rounded-full mb-1"
          animate={{ y: [0, -4, 0], opacity: [1, 0.6, 1] }}
          transition={{ duration: 2.5, repeat: Infinity, ease: "easeInOut" }}
        />

        {/* Main Body Container - Glass Effect */}
        <motion.div 
          className="relative w-16 h-20 bg-black/80 backdrop-blur-xl rounded-t-[2.5rem] flex flex-col items-center pt-5 shadow-2xl border border-white/10 overflow-hidden"
          animate={{
            scaleX: state === GhostState.WALK ? [1, 1.05, 1] : (state === GhostState.JUMP ? 0.9 : 1),
            scaleY: state === GhostState.WALK ? [1, 0.95, 1] : (state === GhostState.JUMP ? 1.1 : 1),
          }}
          transition={springConfig}
        >
          {/* Specular Highlight for Glass Feel */}
          <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-br from-white/10 to-transparent pointer-events-none" />

          {/* Eyes */}
          <div className="flex gap-3 mb-1 z-20">
            <motion.div 
              className="w-3.5 h-3.5 bg-white rounded-full shadow-[0_0_8px_white]"
              animate={{
                scaleY: [1, 1, 0.1, 1, 1],
              }}
              transition={{ repeat: Infinity, duration: 4, repeatDelay: 3 }}
            />
            <motion.div 
              className="w-3.5 h-3.5 bg-white rounded-full shadow-[0_0_8px_white]"
              animate={{
                scaleY: [1, 1, 0.1, 1, 1],
              }}
              transition={{ repeat: Infinity, duration: 4, repeatDelay: 3 }}
            />
          </div>

          {/* Glass Band - Enhanced Translucency */}
          <div className="absolute top-[45%] w-full h-7 bg-white/20 backdrop-blur-md z-10 border-y border-white/5" />

          {/* Wavy Bottom */}
          <div className="absolute -bottom-1 left-0 w-full flex justify-between px-[-2px]">
            {[...Array(4)].map((_, i) => (
              <motion.div 
                key={i}
                className="w-5 h-5 bg-black rounded-full"
                animate={{ y: [0, 3, 0] }}
                transition={{ duration: 1.5 + i * 0.3, repeat: Infinity, ease: "easeInOut" }}
              />
            ))}
          </div>
        </motion.div>

        {/* Ambient Ground Shadow */}
        <motion.div 
          className="w-12 h-2 bg-black/30 rounded-full mt-4 blur-md"
          animate={{ 
            scale: state === GhostState.JUMP ? 0.5 : [1, 0.8, 1],
            opacity: state === GhostState.JUMP ? 0.05 : [0.3, 0.15, 0.3] 
          }}
          transition={floatingSpring}
        />
      </div>
    </motion.div>
  );
};

export default Ghost;
