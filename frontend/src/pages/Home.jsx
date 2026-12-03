import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence, useMotionValue, useSpring } from 'framer-motion';
import { Link } from 'react-router-dom';

// 1. Modern Masked Line/Word Reveal (Linear & Apple Style)
const MaskedText = ({ text, className = "", delay = 0, highlightWords = {} }) => {
  const words = text.split(" ");

  return (
    <span className={`inline-flex flex-wrap gap-x-[0.28em] ${className}`}>
      {words.map((word, idx) => {
        const customClass = highlightWords[word] || "";
        return (
          <span key={idx} className="inline-block overflow-hidden py-1 -my-1">
            <motion.span
              initial={{ y: "115%", rotate: 3, opacity: 0 }}
              animate={{ y: "0%", rotate: 0, opacity: 1 }}
              transition={{
                duration: 0.75,
                delay: delay + idx * 0.045,
                ease: [0.22, 1, 0.36, 1],
              }}
              className={`inline-block ${customClass}`}
            >
              {word}
            </motion.span>
          </span>
        );
      })}
    </span>
  );
};

// 2. Dynamic Role Flipper (Smooth Blur + Slide Morph)
const RotatingRoles = ({ roles }) => {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setIndex((prev) => (prev + 1) % roles.length);
    }, 2800);
    return () => clearInterval(interval);
  }, [roles.length]);

  return (
    <span className="inline-block relative h-[1.35em] overflow-hidden align-bottom text-cyan-600 dark:text-cyan-400 font-bold">
      <AnimatePresence mode="wait">
        <motion.span
          key={roles[index]}
          initial={{ y: 24, opacity: 0, filter: "blur(6px)" }}
          animate={{ y: 0, opacity: 1, filter: "blur(0px)" }}
          exit={{ y: -24, opacity: 0, filter: "blur(6px)" }}
          transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
          className="inline-block"
        >
          {roles[index]}
        </motion.span>
      </AnimatePresence>
    </span>
  );
};

// 3. Magnetic Button Component
const MagneticButton = ({ children, className = "" }) => {
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const springX = useSpring(x, { stiffness: 250, damping: 18 });
  const springY = useSpring(y, { stiffness: 250, damping: 18 });

  const handleMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;
    x.set((e.clientX - centerX) * 0.25);
    y.set((e.clientY - centerY) * 0.25);
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <motion.div
      style={{ x: springX, y: springY }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className={className}
    >
      {children}
    </motion.div>
  );
};

const Home = () => {
  return (
    <section className="relative min-h-[90vh] flex flex-col md:flex-row items-center justify-between px-6 md:px-24 py-20 gap-12 bg-transparent overflow-hidden">
      
      {/* Ambient Modern Spotlight Glow */}
      <motion.div
        animate={{ scale: [1, 1.15, 1], opacity: [0.15, 0.28, 0.15] }}
        transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
        className="pointer-events-none absolute -top-32 -left-32 w-[450px] h-[450px] rounded-full bg-cyan-500/20 blur-[120px] -z-10"
      />

      {/* Left Content */}
      <div className="w-full md:w-3/5 order-2 md:order-1">
        
        {/* 1. Status Pill + Intro */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full bg-cyan-500/10 border border-cyan-500/20 mb-5"
        >
          <span className="relative flex h-2.5 w-2.5">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-cyan-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-cyan-500"></span>
          </span>
          <span className="text-cyan-600 dark:text-cyan-400 font-mono text-xs md:text-sm tracking-widest font-semibold uppercase">
            Hi, my name is
          </span>
        </motion.div>
        
        {/* 2. Name with Masked Kinetic Reveal */}
        <h2 className="text-6xl md:text-8xl font-extrabold tracking-tight mb-3">
          <span className="inline-block overflow-hidden py-1">
            <motion.span
              initial={{ y: "110%", opacity: 0 }}
              animate={{ y: "0%", opacity: 1 }}
              transition={{ duration: 0.85, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
              className="inline-block bg-gradient-to-r from-slate-900 via-cyan-600 to-slate-900 dark:from-white dark:via-cyan-300 dark:to-white bg-[length:200%_auto] bg-clip-text text-transparent"
            >
              Dharmraj
            </motion.span>
          </span>
          <motion.span
            initial={{ scale: 0, rotate: -45 }}
            animate={{ scale: 1, rotate: 0 }}
            transition={{ delay: 0.65, type: "spring", stiffness: 260, damping: 14 }}
            className="text-cyan-500 inline-block"
          >
            .
          </motion.span>
        </h2>
        
        {/* 3. Main Headline with Masked Word Reveal */}
        <h3 className="text-3xl md:text-6xl font-bold text-slate-600 dark:text-slate-400 mb-6 leading-tight">
          <MaskedText
            text="I build things for the web."
            delay={0.35}
            highlightWords={{
              "web.": "text-slate-900 dark:text-white relative after:content-[''] after:absolute after:left-0 after:bottom-1 after:w-full after:h-2 after:bg-cyan-500/30 after:-z-10"
            }}
          />
        </h3>
        
        {/* 4. Bio Paragraph + Live Morphing Role */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.75, ease: [0.22, 1, 0.36, 1] }}
          className="max-w-xl text-slate-600 dark:text-slate-400 text-lg md:text-xl leading-relaxed mb-10"
        >
          <p>
            <RotatingRoles
              roles={[
                "Full-Stack Developer",
                "Software Engineer",
                "Django + React Specialist",
                "Web Architect",
              ]}
            />{" "}
            — crafting fast, scalable, and exceptional digital experiences for the modern web.
          </p>
        </motion.div>

        {/* 5. Magnetic Buttons */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.95, duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="flex flex-wrap gap-5"
        >
          <MagneticButton>
            <Link 
              to="/projects" 
              className="group relative inline-flex items-center gap-2 px-8 py-4 bg-cyan-600 text-white font-bold hover:bg-cyan-500 transition-all rounded-xl uppercase tracking-widest text-xs shadow-lg shadow-cyan-500/25 overflow-hidden"
            >
              <span className="relative z-10">Check out my work!</span>
              <span className="relative z-10 inline-block transition-transform duration-300 group-hover:translate-x-1">
                →
              </span>
            </Link>
          </MagneticButton>

          <MagneticButton>
            <a 
              href="/resume.pdf" 
              target="_blank" 
              rel="noreferrer"
              className="inline-block px-8 py-4 border-2 border-cyan-600/80 text-cyan-600 dark:text-cyan-400 font-bold hover:bg-cyan-600/10 hover:border-cyan-500 transition-all rounded-xl uppercase tracking-widest text-xs"
            >
              My Resume
            </a>
          </MagneticButton>
        </motion.div>
      </div>

      {/* Right Side: Fixed Position + Modern Orbital Globe Animation */}
      <motion.div 
        initial={{ scale: 0.85, opacity: 0 }} 
        animate={{ scale: 1, opacity: 1 }} 
        transition={{ duration: 0.9, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
        className="w-full md:w-2/5 flex justify-center items-center order-1 md:order-2"
      >
        {/* Fixed Container (Cursor se nahi hilega) */}
        <div className="relative group flex items-center justify-center">
          
          {/* 1. Radar Sonar Pulse Waves (Bahar ki taraf failti hui waves) */}
          <motion.div
            animate={{ scale: [1, 1.35], opacity: [0.45, 0] }}
            transition={{ duration: 3, repeat: Infinity, ease: "easeOut" }}
            className="absolute inset-0 rounded-full border border-cyan-500/40 pointer-events-none"
          />
          <motion.div
            animate={{ scale: [1, 1.35], opacity: [0.45, 0] }}
            transition={{ duration: 3, delay: 1.5, repeat: Infinity, ease: "easeOut" }}
            className="absolute inset-0 rounded-full border border-blue-500/40 pointer-events-none"
          />

          {/* 2. Orbiting Tech Track Ring (Clockwise + Glowing Dot) */}
          <motion.div 
            animate={{ rotate: 360 }}
            transition={{ duration: 16, repeat: Infinity, ease: "linear" }}
            className="absolute -inset-7 border border-dashed border-cyan-500/35 rounded-full pointer-events-none"
          >
            {/* Orbiting Tech Node 1 (Top) */}
            <span className="absolute -top-2 left-1/2 -translate-x-1/2 px-2 py-0.5 text-[10px] font-mono font-bold bg-slate-900 text-cyan-400 border border-cyan-500/40 rounded-full shadow-md">
              React
            </span>
            {/* Orbiting Tech Node 2 (Bottom) */}
            <span className="absolute -bottom-2 left-1/2 -translate-x-1/2 px-2 py-0.5 text-[10px] font-mono font-bold bg-slate-900 text-emerald-400 border border-emerald-500/40 rounded-full shadow-md">
              Django
            </span>
          </motion.div>

          {/* 3. Outer Counter-Rotating Ring (Anti-Clockwise) */}
          <motion.div 
            animate={{ rotate: -360 }}
            transition={{ duration: 24, repeat: Infinity, ease: "linear" }}
            className="absolute -inset-12 border border-slate-400/20 dark:border-slate-600/25 rounded-full pointer-events-none"
          >
            <span className="absolute top-1/2 -left-2.5 -translate-y-1/2 w-2.5 h-2.5 rounded-full bg-cyan-500 shadow-[0_0_10px_#06b6d4]" />
            <span className="absolute top-1/2 -right-2.5 -translate-y-1/2 w-2.5 h-2.5 rounded-full bg-blue-500 shadow-[0_0_10px_#3b82f6]" />
          </motion.div>
          
          {/* 4. Ambient Gradient Aura */}
          <motion.div
            animate={{ rotate: 360 }}
            transition={{ duration: 10, repeat: Infinity, ease: "linear" }}
            className="absolute -inset-2 bg-gradient-to-tr from-cyan-500 via-blue-600 to-emerald-400 rounded-full blur-xl opacity-30 group-hover:opacity-50 transition duration-700 pointer-events-none"
          />
          
          {/* 5. Fixed Liquid-Morphing Globe Frame (Position Fixed, No Cursor Tilt) */}
          <motion.div 
            animate={{ 
              borderRadius: [
                "60% 40% 30% 70% / 60% 30% 70% 40%",
                "35% 65% 65% 35% / 45% 55% 45% 55%",
                "50% 50% 35% 65% / 55% 40% 60% 45%",
                "60% 40% 30% 70% / 60% 30% 70% 40%"
              ],
            }}
            transition={{ 
              duration: 9, 
              repeat: Infinity, 
              ease: "easeInOut" 
            }}
            className="relative w-64 h-64 md:w-80 md:h-80 overflow-hidden border-4 border-white/80 dark:border-slate-800 bg-slate-200 dark:bg-slate-900 shadow-2xl z-10"
          >
            <img 
              src="/my-DP.jpg" 
              alt="Dharmraj Patel"
              className="w-full h-full object-cover transition-transform duration-700 scale-105 group-hover:scale-100"
            />
          </motion.div>

          {/* 6. Modern Glassmorphism Status Badge (Replaced BCA Final Year) */}
          <motion.div 
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: [0, -6, 0] }}
            transition={{ 
              opacity: { delay: 0.8, duration: 0.5 },
              y: { duration: 4, repeat: Infinity, ease: "easeInOut" }
            }}
            className="absolute -bottom-3 -right-3 bg-white/90 dark:bg-slate-900/90 backdrop-blur-md px-4 py-3 rounded-2xl shadow-xl z-20 border border-cyan-500/30 flex items-center gap-2.5"
          >
            <span className="flex h-3 w-3 relative">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-3 w-3 bg-emerald-500"></span>
            </span>
            <div>
              <p className="text-slate-900 dark:text-white font-bold text-xs md:text-sm leading-tight">
                Full-Stack Dev
              </p>
              <p className="text-cyan-600 dark:text-cyan-400 font-mono text-[11px] font-medium">
                Software Engineer
              </p>
            </div>
          </motion.div>

        </div>
      </motion.div>

    </section>
  );
};

export default Home;