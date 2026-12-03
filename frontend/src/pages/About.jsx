import React, { useEffect, useRef, useState } from 'react';
import { motion, useInView, useMotionTemplate, useMotionValue } from 'framer-motion';
import {
  Code2,
  GraduationCap,
  Sparkles,
  ArrowUpRight,
  FileText,
  Terminal,
  Layers,
  Globe,
  Cpu,
} from 'lucide-react';

// 1. Modern Mouse-Tracking Spotlight Bento Card
const SpotlightCard = ({ children, className = "", delay = 0 }) => {
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  function handleMouseMove({ currentTarget, clientX, clientY }) {
    const { left, top } = currentTarget.getBoundingClientRect();
    mouseX.set(clientX - left);
    mouseY.set(clientY - top);
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.65, delay, ease: [0.22, 1, 0.36, 1] }}
      onMouseMove={handleMouseMove}
      className={`group relative rounded-3xl border border-slate-200/80 dark:border-slate-800 bg-white/80 dark:bg-slate-900/70 backdrop-blur-xl overflow-hidden shadow-lg hover:shadow-cyan-500/10 transition-shadow duration-500 ${className}`}
    >
      {/* Radial Cursor Glow */}
      <motion.div
        className="pointer-events-none absolute -inset-px rounded-3xl opacity-0 transition duration-300 group-hover:opacity-100"
        style={{
          background: useMotionTemplate`
            radial-gradient(
              420px circle at ${mouseX}px ${mouseY}px,
              rgba(6, 182, 212, 0.14),
              transparent 80%
            )
          `,
        }}
      />
      {/* Subtle Border Glow */}
      <motion.div
        className="pointer-events-none absolute -inset-px rounded-3xl opacity-0 transition duration-300 group-hover:opacity-100"
        style={{
          background: useMotionTemplate`
            radial-gradient(
              260px circle at ${mouseX}px ${mouseY}px,
              rgba(6, 182, 212, 0.35),
              transparent 80%
            )
          `,
          maskImage: "linear-gradient(black, black) content-box, linear-gradient(black, black)",
          maskComposite: "exclude",
          WebkitMaskComposite: "xor",
          padding: "1px",
        }}
      />
      <div className="relative z-10 h-full">{children}</div>
    </motion.div>
  );
};

// 2. Smooth Animated Stat Counter
const AnimatedCounter = ({ target, decimals = 0, suffix = "" }) => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!isInView) return;
    let start = 0;
    const duration = 1400;
    const startTime = performance.now();

    const animate = (now) => {
      const elapsed = now - startTime;
      const progress = Math.min(elapsed / duration, 1);
      // Ease out expo
      const eased = 1 - Math.pow(2, -10 * progress);
      const current = start + (target - start) * eased;
      setCount(current);
      if (progress < 1) requestAnimationFrame(animate);
    };

    requestAnimationFrame(animate);
  }, [isInView, target]);

  return (
    <span ref={ref}>
      {count.toFixed(decimals)}
      {suffix}
    </span>
  );
};

const About = () => {
  const stack = [
    { name: "Python", tag: "Core" },
    { name: "Django", tag: "Backend" },
    { name: "React", tag: "Frontend" },
    { name: "REST APIs", tag: "Architecture" },
    { name: "Tailwind CSS", tag: "UI/UX" },
    { name: "SQL / PostgreSQL", tag: "Database" },
  ];

  return (
    <section className="relative py-24 px-6 md:px-20 max-w-7xl mx-auto min-h-screen overflow-hidden">
      
      {/* Background Subtle Grid + Ambient Glow */}
      <div className="pointer-events-none absolute inset-0 -z-20 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:32px_32px]" />
      <motion.div
        animate={{ scale: [1, 1.15, 1], opacity: [0.15, 0.25, 0.15] }}
        transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
        className="pointer-events-none absolute top-10 left-1/3 w-[500px] h-[500px] rounded-full bg-cyan-500/20 blur-[140px] -z-10"
      />

      {/* Top Section Header */}
      <div className="mb-14">
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-cyan-500/10 border border-cyan-500/25 text-cyan-600 dark:text-cyan-400 font-mono text-xs uppercase tracking-widest mb-4"
        >
          <Terminal size={13} />
          <span> Developer Profile</span>
        </motion.div>

        <div className="flex items-center gap-6">
          <div className="overflow-hidden">
            <motion.h2
              initial={{ y: "100%" }}
              whileInView={{ y: "0%" }}
              viewport={{ once: true }}
              transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
              className="text-4xl md:text-6xl font-black text-slate-900 dark:text-white tracking-tight"
            >
              About <span className="bg-gradient-to-r from-cyan-500 to-blue-500 bg-clip-text text-transparent">Me.</span>
            </motion.h2>
          </div>
          <motion.div
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.9, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
            style={{ originX: 0 }}
            className="h-[1px] bg-gradient-to-r from-cyan-500/50 via-slate-300 dark:via-slate-700 to-transparent flex-grow"
          />
        </div>
      </div>

      {/* NEXT-GEN BENTO GRID */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
        
        {/* LEFT COLUMN (4 cols): Fixed Photo Card */}
        <SpotlightCard className="lg:col-span-4 p-5 flex flex-col justify-between" delay={0.1}>
          <div>
            {/* Window Top Dots */}
            <div className="flex items-center justify-between mb-4 px-1">
              <div className="flex items-center gap-1.5">
                <span className="w-2.5 h-2.5 rounded-full bg-rose-500/80" />
                <span className="w-2.5 h-2.5 rounded-full bg-amber-500/80" />
                <span className="w-2.5 h-2.5 rounded-full bg-emerald-500/80" />
              </div>
              <span className="text-[11px] font-mono text-slate-400">dharmraj.profile</span>
            </div>

            {/* Fixed Image Container (No Cursor Movement) */}
            <div className="relative w-full aspect-square rounded-2xl overflow-hidden border border-slate-200 dark:border-slate-800 bg-slate-100 dark:bg-slate-950">
              <img
                src="/my-DP.jpg"
                alt="Dharmraj Patel"
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
              {/* Bottom Gradient Overlay */}
              <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-slate-950/80 via-slate-950/30 to-transparent" />
              
              {/* Live Availability Tag inside Photo */}
              <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between bg-slate-900/85 backdrop-blur-md px-3.5 py-2 rounded-xl border border-white/10">
                <div className="flex items-center gap-2">
                  <span className="relative flex h-2.5 w-2.5">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                    <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-500" />
                  </span>
                  <span className="text-xs font-mono font-semibold text-white">Full-Stack Engineer</span>
                </div>
                <Sparkles size={14} className="text-cyan-400" />
              </div>
            </div>
          </div>

          {/* Bottom Terminal Strip */}
          <div className="mt-5 pt-4 border-t border-slate-200/70 dark:border-slate-800 flex items-center justify-between text-xs font-mono text-slate-500 dark:text-slate-400">
            <span>noida-in</span>
            <span className="text-cyan-600 dark:text-cyan-400 font-semibold">Django + React</span>
          </div>
        </SpotlightCard>

        {/* RIGHT COLUMN (8 cols): Bento Sub-Grid */}
        <div className="lg:col-span-8 grid grid-cols-1 md:grid-cols-2 gap-6">
          
          {/* Card 1: Main Intro & Bio (Full Width of Right Column) */}
          <SpotlightCard className="md:col-span-2 p-7 md:p-8" delay={0.18}>
            <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
              <h3 className="text-2xl md:text-3xl font-extrabold text-slate-900 dark:text-white">
                I&apos;m <span className="text-cyan-600 dark:text-cyan-400">Dharmraj Patel</span>
              </h3>
              <span className="px-3 py-1 rounded-full text-xs font-mono font-bold bg-cyan-500/10 text-cyan-600 dark:text-cyan-400 border border-cyan-500/20">
                Software Developer
              </span>
            </div>

            <div className="space-y-4 text-slate-600 dark:text-slate-300 text-base md:text-lg leading-relaxed">
              <p>
                I am a passionate <span className="text-slate-900 dark:text-white font-semibold">BCA Graduate &amp; Full-Stack Developer</span> dedicated to building fast, scalable, and user-centric web applications. I love turning complex backend architecture into clean, seamless frontend experiences.
              </p>
              <p>
                Specializing in the <span className="text-slate-900 dark:text-white font-semibold">Django (Backend) &amp; React (Frontend)</span> ecosystem, I have engineered real-world production platforms including the{" "}
                <span className="text-cyan-600 dark:text-cyan-400 font-semibold underline decoration-cyan-500/40 underline-offset-4">
                  S P I C College Portal
                </span>
                , delivering end-to-end database design, APIs, and responsive UI.
              </p>
            </div>
          </SpotlightCard>

          {/* Card 2: Education + Animated CGPA Counter */}
          <SpotlightCard className="p-6 flex flex-col justify-between" delay={0.26}>
            <div className="flex items-center justify-between mb-4">
              <div className="p-3 rounded-2xl bg-cyan-500/10 text-cyan-600 dark:text-cyan-400">
                <GraduationCap size={24} />
              </div>
              <span className="text-xs font-mono uppercase tracking-widest text-slate-400 font-bold">
                Education
              </span>
            </div>

            <div>
              <div className="text-4xl font-black text-slate-900 dark:text-white tracking-tight mb-1">
                <AnimatedCounter target={8.65} decimals={2} />
                <span className="text-sm font-mono font-semibold text-cyan-500 ml-2">CGPA</span>
              </div>
              <p className="text-sm font-semibold text-slate-700 dark:text-slate-200">
                Bachelor of Computer Applications
              </p>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
                Noida International University • 2026
              </p>
            </div>
          </SpotlightCard>

          {/* Card 3: Core Stack Matrix */}
          <SpotlightCard className="p-6 flex flex-col justify-between" delay={0.34}>
            <div className="flex items-center justify-between mb-4">
              <div className="p-3 rounded-2xl bg-blue-500/10 text-blue-600 dark:text-blue-400">
                <Layers size={24} />
              </div>
              <span className="text-xs font-mono uppercase tracking-widest text-slate-400 font-bold">
                Core Stack
              </span>
            </div>

            <div className="grid grid-cols-2 gap-2">
              {stack.map((item) => (
                <div
                  key={item.name}
                  className="px-3 py-2 rounded-xl bg-slate-100/80 dark:bg-slate-800/70 border border-slate-200/70 dark:border-slate-700/60 flex items-center justify-between"
                >
                  <span className="text-xs font-bold text-slate-800 dark:text-slate-200">
                    {item.name}
                  </span>
                  <span className="w-1.5 h-1.5 rounded-full bg-cyan-500" />
                </div>
              ))}
            </div>
          </SpotlightCard>

          {/* Card 4: CTA Action Bar (Full Width of Right Column) */}
          <SpotlightCard className="md:col-span-2 p-6 flex flex-col sm:flex-row items-center justify-between gap-4" delay={0.42}>
            <div className="flex items-center gap-3 text-center sm:text-left">
              <div className="hidden sm:flex p-3 rounded-2xl bg-emerald-500/10 text-emerald-500">
                <Globe size={22} />
              </div>
              <div>
                <p className="text-base font-bold text-slate-900 dark:text-white">
                  Ready to build something impactful?
                </p>
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  Available for Full-Stack &amp; Software Engineering roles.
                </p>
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-center gap-3">
              <a
                href="https://wa.me/+919044893809?text=Hi Dharmraj, I saw your portfolio and want to hire you!"
                target="_blank"
                rel="noreferrer"
                className="group inline-flex items-center gap-2 px-6 py-3 bg-cyan-600 hover:bg-cyan-500 text-white font-bold rounded-xl transition-all font-mono uppercase text-xs tracking-wider shadow-lg shadow-cyan-500/25 active:scale-95"
              >
                <span>Hire Me</span>
                <ArrowUpRight
                  size={16}
                  className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                />
              </a>

              <a
                href="/resume.pdf"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 px-6 py-3 border border-slate-300 dark:border-slate-700 hover:border-cyan-500 text-slate-700 dark:text-slate-200 hover:text-cyan-600 dark:hover:text-cyan-400 font-bold rounded-xl transition-all font-mono uppercase text-xs tracking-wider active:scale-95"
              >
                <FileText size={15} />
                <span>My Resume</span>
              </a>
            </div>
          </SpotlightCard>

        </div>
      </div>
    </section>
  );
};

export default About;