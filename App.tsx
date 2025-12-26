
import React, { useState, useEffect, useRef, useCallback } from 'react';
import { motion, useMotionValue, useSpring } from 'framer-motion';
import Ghost from './components/Ghost';
import { IntroRoom, AboutRoom, SkillsRoom, ProjectsRoom, ContactRoom } from './components/RoomContent';
import { 
  WORLD_WIDTH, 
  ROOM_WIDTH, 
  SPEED, 
  JUMP_STRENGTH, 
  GRAVITY, 
  GROUND_Y, 
  CHARACTER_SIZE, 
  SECTIONS 
} from './constants';
import { GhostState, Position, Velocity } from './types';

const App: React.FC = () => {
  const [pos, setPos] = useState<Position>({ x: 500, y: 0 });
  const [vel, setVel] = useState<Velocity>({ vx: 0, vy: 0 });
  const [state, setState] = useState<GhostState>(GhostState.IDLE);
  const [facingRight, setFacingRight] = useState(true);
  const [keys, setKeys] = useState<Record<string, boolean>>({});
  
  const worldRef = useRef<HTMLDivElement>(null);
  const requestRef = useRef<number>(undefined);

  const cameraX = useMotionValue(0);
  // Adjusted spring values for silkier, more fluid camera tracking
  const smoothCameraX = useSpring(cameraX, { stiffness: 40, damping: 25 });

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => setKeys(k => ({ ...k, [e.code]: true }));
    const handleKeyUp = (e: KeyboardEvent) => setKeys(k => ({ ...k, [e.code]: false }));
    window.addEventListener('keydown', handleKeyDown);
    window.addEventListener('keyup', handleKeyUp);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      window.removeEventListener('keyup', handleKeyUp);
    };
  }, []);

  const update = useCallback(() => {
    setPos(prev => {
      let { x, y } = prev;
      let { vx, vy } = vel;

      if (keys['KeyA'] || keys['ArrowLeft']) {
        vx = -SPEED;
        setFacingRight(false);
      } else if (keys['KeyD'] || keys['ArrowRight']) {
        vx = SPEED;
        setFacingRight(true);
      } else {
        vx *= 0.88; // Slightly higher friction for smoother stopping
        if (Math.abs(vx) < 0.1) vx = 0;
      }

      if ((keys['Space'] || keys['KeyW'] || keys['ArrowUp']) && y === 0) {
        vy = JUMP_STRENGTH;
      }

      vy -= GRAVITY;
      x += vx;
      y += vy;

      if (y < 0) {
        y = 0;
        vy = 0;
      }

      if (x < 0) x = 0;
      if (x > WORLD_WIDTH - CHARACTER_SIZE) x = WORLD_WIDTH - CHARACTER_SIZE;

      setVel({ vx, vy });

      if (y > 0) setState(GhostState.JUMP);
      else if (Math.abs(vx) > 0.5) setState(GhostState.WALK);
      else setState(GhostState.IDLE);

      const centerX = window.innerWidth / 2;
      const targetCameraX = Math.min(0, Math.max(-(WORLD_WIDTH - window.innerWidth), centerX - x));
      cameraX.set(targetCameraX);

      return { x, y };
    });

    requestRef.current = requestAnimationFrame(update);
  }, [keys, vel, cameraX]);

  useEffect(() => {
    requestRef.current = requestAnimationFrame(update);
    return () => {
      if (requestRef.current) cancelAnimationFrame(requestRef.current);
    };
  }, [update]);

  return (
    <div className="relative w-screen h-screen bg-[#081e26] overflow-hidden">
      {/* Background Teal Stars - Enhanced opacity transitions */}
      <div className="absolute inset-0 z-0 pointer-events-none">
        {[...Array(80)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-1 h-1 bg-teal-400 rounded-full"
            style={{
              left: `${(i * 12345) % 100}%`,
              top: `${(i * 67890) % 100}%`,
              boxShadow: '0 0 10px rgba(45,212,191,0.5)',
              opacity: 0.1 + (i % 6) * 0.1
            }}
            animate={{ 
                opacity: [0.05, 0.4, 0.05],
                scale: [1, 2.5, 1],
                y: [0, -60, 0]
            }}
            transition={{ duration: 5 + (i % 8), repeat: Infinity, delay: i * 0.1, ease: "easeInOut" }}
          />
        ))}
        <div className="absolute top-1/3 left-1/4 w-[600px] h-[600px] bg-teal-500/5 rounded-full blur-[160px]" />
      </div>

      <motion.div 
        ref={worldRef}
        className="absolute h-full flex items-end pointer-events-none"
        style={{ x: smoothCameraX, width: WORLD_WIDTH }}
      >
        {SECTIONS.map((section, idx) => (
          <div 
            key={section.id} 
            className="absolute h-full flex flex-col justify-center items-center"
            style={{ 
              left: idx * ROOM_WIDTH, 
              width: ROOM_WIDTH,
              paddingBottom: GROUND_Y 
            }}
          >
            {/* Background Room Labeling */}
            <div className="absolute inset-0 pointer-events-none flex items-center justify-center">
               <div className="text-teal-900 pixel-font text-[28rem] opacity-[0.03] select-none font-bold">
                {idx + 1}
              </div>
            </div>

            <div className="z-10 pointer-events-auto">
              {section.id === 'intro' && <IntroRoom />}
              {section.id === 'about' && <AboutRoom />}
              {section.id === 'skills' && <SkillsRoom />}
              {section.id === 'projects' && <ProjectsRoom />}
              {section.id === 'contact' && <ContactRoom />}
            </div>
          </div>
        ))}

        {/* Character Layer */}
        <div 
          className="absolute z-50 pointer-events-none"
          style={{ 
            left: pos.x - 20, 
            bottom: GROUND_Y + pos.y,
            transition: 'transform 0.15s cubic-bezier(0.23, 1, 0.32, 1)'
          }}
        >
          <Ghost state={state} facingRight={facingRight} />
        </div>

        {/* Ground Decorative Layer */}
        <div className="absolute bottom-0 w-full bg-[#05151c] border-t border-teal-900/40 backdrop-blur-sm" style={{ height: GROUND_Y }}>
           <div className="w-full h-full opacity-[0.03] flex">
              {[...Array(80)].map((_, i) => (
                <div key={i} className="flex-1 border-l border-teal-500" />
              ))}
           </div>
           <div className="absolute top-0 w-full h-[2px] bg-gradient-to-r from-transparent via-teal-500/20 to-transparent" />
        </div>
      </motion.div>

      {/* Floating UI Elements */}
      <div className="absolute top-10 left-10 z-[100] flex flex-col gap-2">
        <h1 className="pixel-font text-4xl text-white tracking-[0.2em] drop-shadow-[0_0_12px_rgba(45,212,191,0.6)]">JAPNEET KAUR</h1>
        <div className="flex gap-4 items-center">
           {SECTIONS.map((s, idx) => {
             const active = Math.abs(pos.x - (idx * ROOM_WIDTH + 500)) < 450;
             return (
               <div key={s.id} className={`h-1.5 transition-all duration-700 rounded-full ${active ? 'w-12 bg-teal-400 shadow-[0_0_10px_rgba(45,212,191,0.8)]' : 'w-2 bg-slate-800'}`} />
             );
           })}
        </div>
      </div>

      <div className="absolute bottom-8 right-10 z-[100] flex gap-5 text-teal-500/30 pixel-font text-2xl">
         <div className="px-4 py-1.5 border border-teal-900/20 rounded-xl bg-black/40 backdrop-blur-sm">MOVE: WASD</div>
         <div className="px-4 py-1.5 border border-teal-900/20 rounded-xl bg-black/40 backdrop-blur-sm">JUMP: SPACE</div>
      </div>

      {/* Dynamic Section Labels */}
      {SECTIONS.map((s, idx) => {
        const isNear = Math.abs(pos.x - (idx * ROOM_WIDTH + 500)) < 150;
        if (!isNear) return null;
        return (
          <motion.div 
            key={`prompt-${s.id}`}
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            className="absolute top-24 right-10 bg-teal-950/60 px-8 py-3 rounded-2xl border border-teal-500/30 backdrop-blur-xl z-[100]"
          >
            <span className="text-teal-300 pixel-font text-2xl uppercase tracking-widest">{s.label}</span>
          </motion.div>
        );
      })}
    </div>
  );
};

export default App;
