import React, { useState } from 'react';
import { motion, useMotionTemplate, useMotionValue } from 'framer-motion';
import {
  SiDjango,
  SiPython,
  SiDotnet,
  SiReact,
  SiTailwindcss,
  SiHtml5,
  SiCss3,
  SiJavascript,
  SiSqlite,
  SiPostgresql,
  SiGithub,
  SiVite,
  SiBootstrap,
} from 'react-icons/si';
import { Terminal, Server, Layout, Wrench } from 'lucide-react';

// Official VS Code SVG Icon
const VsCodeIcon = () => (
  <svg viewBox="0 0 24 24" className="w-9 h-9 fill-[#007ACC]">
    <path d="M23.15 2.587L18.21.21a1.494 1.494 0 0 0-1.705.29l-9.46 8.63-4.12-3.128a.999.999 0 0 0-1.276.057L.327 7.261A1 1 0 0 0 .326 8.74L3.899 12 .326 15.26a1 1 0 0 0 .001 1.479L1.65 17.94a.999.999 0 0 0 1.276.057l4.12-3.128 9.46 8.63a1.492 1.492 0 0 0 1.704.29l4.942-2.377A1.5 1.5 0 0 0 24 20.06V3.939a1.5 1.5 0 0 0-.85-1.352zm-5.146 14.861L10.826 12l7.178-5.448v10.896z" />
  </svg>
);

// Official Visual Studio SVG Icon
const VisualStudioIcon = () => (
  <svg viewBox="0 0 24 24" className="w-9 h-9 fill-[#865FC5]">
    <path d="M17.5 2L8.7 10.1 3.6 6.2 1 7.6v8.8l2.6 1.4 5.1-3.9L17.5 22l5.5-2.6V4.6L17.5 2zm0 14.3L11.8 12l5.7-4.3v8.6z" />
  </svg>
);

// 1. Mouse-Tracking Spotlight Bento Container
const SpotlightCategoryCard = ({ children, className = "", delay = 0 }) => {
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  function handleMouseMove({ currentTarget, clientX, clientY }) {
    const { left, top } = currentTarget.getBoundingClientRect();
    mouseX.set(clientX - left);
    mouseY.set(clientY - top);
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.7, delay, ease: [0.22, 1, 0.36, 1] }}
      onMouseMove={handleMouseMove}
      className={`group relative rounded-3xl border border-slate-200/80 dark:border-slate-800 bg-white/80 dark:bg-slate-900/70 backdrop-blur-xl overflow-hidden shadow-xl transition-shadow duration-500 hover:shadow-cyan-500/10 ${className}`}
    >
      {/* Radial Cursor Surface Glow */}
      <motion.div
        className="pointer-events-none absolute -inset-px rounded-3xl opacity-0 transition duration-300 group-hover:opacity-100"
        style={{
          background: useMotionTemplate`
            radial-gradient(
              450px circle at ${mouseX}px ${mouseY}px,
              rgba(6, 182, 212, 0.14),
              transparent 80%
            )
          `,
        }}
      />
      {/* Radial Cursor Border Glow */}
      <motion.div
        className="pointer-events-none absolute -inset-px rounded-3xl opacity-0 transition duration-300 group-hover:opacity-100"
        style={{
          background: useMotionTemplate`
            radial-gradient(
              260px circle at ${mouseX}px ${mouseY}px,
              rgba(6, 182, 212, 0.4),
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

// 2. Individual Animated Skill Tile
const SkillTile = ({ skill, index }) => {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.85, y: 16 }}
      whileInView={{ opacity: 1, scale: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{
        duration: 0.5,
        delay: 0.15 + index * 0.06,
        ease: [0.22, 1, 0.36, 1],
      }}
      whileHover={{ y: -6, scale: 1.04 }}
      whileTap={{ scale: 0.97 }}
      className="group/tile relative flex flex-col items-center justify-center p-5 rounded-2xl bg-slate-50/90 dark:bg-slate-950/60 border border-slate-200/70 dark:border-slate-800/90 hover:border-cyan-500/50 transition-colors duration-300 shadow-sm hover:shadow-lg overflow-hidden cursor-default"
    >
      {/* Subtle Brand Glow Behind Icon on Hover */}
      <div
        className="pointer-events-none absolute w-16 h-16 rounded-full blur-xl opacity-0 group-hover/tile:opacity-35 transition-opacity duration-500"
        style={{ backgroundColor: skill.glow }}
      />

      {/* Animated Icon */}
      <motion.div className="relative z-10 text-4xl mb-3 flex items-center justify-center transition-transform duration-300 group-hover/tile:scale-110 group-hover/tile:-rotate-3">
        {skill.icon}
      </motion.div>

      {/* Skill Name */}
      <span className="relative z-10 text-slate-700 dark:text-slate-200 group-hover/tile:text-cyan-600 dark:group-hover/tile:text-cyan-400 text-[11px] font-bold uppercase tracking-widest text-center transition-colors">
        {skill.name}
      </span>

      {/* Subtle Tag */}
      <span className="relative z-10 mt-1 text-[9px] font-mono text-slate-400 dark:text-slate-500">
        {skill.level}
      </span>
    </motion.div>
  );
};

const Skills = () => {
  const [activeFilter, setActiveFilter] = useState("All");

  const skillCategories = [
    {
      id: "backend",
      title: "Backend & Databases",
      subtitle: "Server-side architecture, APIs & data modeling",
      badgeIcon: <Server size={18} className="text-emerald-500" />,
      skills: [
        {
          name: "Django",
          level: "Python Framework",
          glow: "#10b981",
          icon: <SiDjango className="text-emerald-700 dark:text-emerald-400" />,
        },
        {
          name: "ASP.NET Core",
          level: "C# Framework",
          glow: "#512bd4",
          icon: <SiDotnet className="text-[#512bd4] dark:text-[#8b5cf6]" />,
        },
        {
          name: "Python",
          level: "Core Language",
          glow: "#3776ab",
          icon: <SiPython className="text-[#3776ab]" />,
        },
        {
          name: "PostgreSQL",
          level: "Relational DB",
          glow: "#336791",
          icon: <SiPostgresql className="text-[#336791] dark:text-sky-400" />,
        },
        {
          name: "SQLite",
          level: "Embedded DB",
          glow: "#38bdf8",
          icon: <SiSqlite className="text-[#003b57] dark:text-sky-300" />,
        },
      ],
    },
    {
      id: "frontend",
      title: "Frontend & UI",
      subtitle: "Interactive, responsive & modern web interfaces",
      badgeIcon: <Layout size={18} className="text-cyan-500" />,
      skills: [
        {
          name: "React.js",
          level: "UI Library",
          glow: "#61dafb",
          icon: <SiReact className="text-[#61dafb]" />,
        },
        {
          name: "Tailwind",
          level: "Utility CSS",
          glow: "#06b6d4",
          icon: <SiTailwindcss className="text-[#06b6d4]" />,
        },
        {
          name: "JavaScript",
          level: "ES6+ Logic",
          glow: "#f7df1e",
          icon: (
            <SiJavascript className="text-[#eab308] dark:text-[#f7df1e] rounded" />
          ),
        },
        {
          name: "HTML5",
          level: "Semantic Web",
          glow: "#e34f26",
          icon: <SiHtml5 className="text-[#e34f26]" />,
        },
        {
          name: "CSS3",
          level: "Styling & Grid",
          glow: "#1572b6",
          icon: <SiCss3 className="text-[#1572b6]" />,
        },
        {
          name: "Bootstrap",
          level: "UI Kit",
          glow: "#7952b3",
          icon: <SiBootstrap className="text-[#7952b3] dark:text-purple-400" />,
        },
      ],
    },
    {
      id: "tools",
      title: "IDEs, Build Tools & Workflow",
      subtitle: "Code editors, fast bundling & version control",
      badgeIcon: <Wrench size={18} className="text-blue-500" />,
      fullWidth: true,
      skills: [
        {
          name: "VS Code",
          level: "Code Editor",
          glow: "#007ACC",
          icon: <VsCodeIcon />,
        },
        {
          name: "Visual Studio",
          level: ".NET IDE",
          glow: "#865FC5",
          icon: <VisualStudioIcon />,
        },
        {
          name: "Vite",
          level: "Build Tool",
          glow: "#646cff",
          icon: <SiVite className="text-[#646cff]" />,
        },
        {
          name: "GitHub",
          level: "Version Control",
          glow: "#94a3b8",
          icon: <SiGithub className="text-slate-800 dark:text-white" />,
        },
      ],
    },
  ];

  const filters = ["All", "Backend", "Frontend", "Tools"];

  const filteredCategories = skillCategories.filter((cat) => {
    if (activeFilter === "All") return true;
    return cat.id === activeFilter.toLowerCase();
  });

  return (
    <section className="relative min-h-screen pt-28 pb-20 px-6 md:px-20 max-w-7xl mx-auto bg-transparent overflow-hidden">
      
      {/* Background Ambient Glow */}
      <motion.div
        animate={{ scale: [1, 1.15, 1], opacity: [0.12, 0.22, 0.12] }}
        transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
        className="pointer-events-none absolute top-24 left-1/2 -translate-x-1/2 w-[520px] h-[520px] rounded-full bg-cyan-500/20 blur-[140px] -z-10"
      />

      {/* Section Header */}
      <div className="text-center mb-12">
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-cyan-500/10 border border-cyan-500/25 text-cyan-600 dark:text-cyan-400 font-mono text-xs uppercase tracking-widest mb-4"
        >
          <Terminal size={13} />
          <span>02. Capabilities</span>
        </motion.div>

        <div className="overflow-hidden">
          <motion.h1
            initial={{ y: "100%", opacity: 0 }}
            whileInView={{ y: "0%", opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
            className="text-4xl md:text-6xl font-black text-slate-900 dark:text-white tracking-tight"
          >
            Technical{" "}
            <span className="bg-gradient-to-r from-cyan-500 to-blue-500 bg-clip-text text-transparent">
              Stack.
            </span>
          </motion.h1>
        </div>

        <motion.p
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2, duration: 0.6 }}
          className="mt-3 text-slate-500 dark:text-slate-400 text-sm md:text-base max-w-xl mx-auto"
        >
          Technologies and frameworks I use to architect scalable backends and modern web interfaces.
        </motion.p>

        {/* Interactive Sliding Filter Tabs */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3, duration: 0.6 }}
          className="mt-8 inline-flex flex-wrap justify-center gap-1.5 p-1.5 rounded-2xl bg-slate-100/90 dark:bg-slate-900/80 border border-slate-200/80 dark:border-slate-800 backdrop-blur-md"
        >
          {filters.map((tab) => {
            const isActive = activeFilter === tab;
            return (
              <button
                key={tab}
                onClick={() => setActiveFilter(tab)}
                className={`relative px-4 py-2 rounded-xl text-xs font-mono font-bold uppercase tracking-wider transition-colors ${
                  isActive
                    ? "text-white"
                    : "text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white"
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="activeSkillTab"
                    transition={{ type: "spring", stiffness: 320, damping: 26 }}
                    className="absolute inset-0 rounded-xl bg-cyan-600 shadow-md shadow-cyan-500/25 -z-10"
                  />
                )}
                {tab}
              </button>
            );
          })}
        </motion.div>
      </div>

      {/* Bento Grid of Skill Categories */}
      <motion.div layout className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {filteredCategories.map((cat, index) => (
          <SpotlightCategoryCard
            key={cat.id}
            delay={index * 0.12}
            className={`p-7 md:p-8 ${
              cat.fullWidth && activeFilter === "All" ? "md:col-span-2" : ""
            }`}
          >
            {/* Card Header */}
            <div className="flex items-start justify-between gap-4 mb-7 pb-4 border-b border-slate-200/80 dark:border-slate-800">
              <div>
                <div className="flex items-center gap-2.5">
                  <div className="p-2 rounded-xl bg-slate-100 dark:bg-slate-800 border border-slate-200/70 dark:border-slate-700/70">
                    {cat.badgeIcon}
                  </div>
                  <h3 className="text-xl font-extrabold text-slate-900 dark:text-white">
                    {cat.title}
                  </h3>
                </div>
                <p className="text-xs text-slate-500 dark:text-slate-400 mt-1.5">
                  {cat.subtitle}
                </p>
              </div>

              <span className="px-2.5 py-1 rounded-full text-[11px] font-mono font-bold bg-cyan-500/10 text-cyan-600 dark:text-cyan-400 border border-cyan-500/20">
                {cat.skills.length} Skills
              </span>
            </div>

            {/* Skill Tiles Grid */}
            <div
              className={`grid gap-4 ${
                cat.fullWidth && activeFilter === "All"
                  ? "grid-cols-2 sm:grid-cols-4"
                  : "grid-cols-2 sm:grid-cols-3"
              }`}
            >
              {cat.skills.map((skill, i) => (
                <SkillTile key={skill.name} skill={skill} index={i} />
              ))}
            </div>
          </SpotlightCategoryCard>
        ))}
      </motion.div>
    </section>
  );
};

export default Skills;