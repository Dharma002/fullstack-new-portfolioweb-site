import React from 'react';
import { Github, Linkedin, Instagram, MessageCircle } from 'lucide-react';
import { motion } from 'framer-motion';

const SocialSidebar = () => {
  const socials = [
    {
      name: "GitHub",
      icon: <Github size={20} />,
      link: "https://github.com/Dharma002",
      // Light Mode & Dark Mode Base Style
      color: "text-slate-800 dark:text-slate-100 bg-slate-100 dark:bg-slate-800/80 border-slate-300 dark:border-slate-700",
      // Hover Effect
      hover: "hover:bg-slate-950 hover:text-white hover:border-slate-900 dark:hover:bg-white dark:hover:text-black dark:hover:border-white shadow-slate-500/20",
    },
    {
      name: "LinkedIn",
      icon: <Linkedin size={20} />,
      link: "https://www.linkedin.com/in/dharmraj-patel-32365034b/",
      color: "text-[#0077b5] bg-[#0077b5]/10 dark:bg-[#0077b5]/20 border-[#0077b5]/30",
      hover: "hover:bg-[#0077b5] hover:text-white hover:border-[#0077b5] hover:shadow-[0_0_15px_rgba(0,119,181,0.5)]",
    },
    {
      name: "Instagram",
      icon: <Instagram size={20} />,
      link: "https://instagram.com/itz__patel_ji___",
      color: "text-[#e1306c] bg-[#e1306c]/10 dark:bg-[#e1306c]/20 border-[#e1306c]/30",
      hover: "hover:bg-gradient-to-tr hover:from-[#f09433] hover:via-[#dc2743] hover:to-[#bc1888] hover:text-white hover:border-transparent hover:shadow-[0_0_15px_rgba(225,48,108,0.5)]",
    },
    {
      name: "WhatsApp",
      icon: <MessageCircle size={20} />,
      link: "https://wa.me/+919044893809",
      color: "text-[#25d366] bg-[#25d366]/10 dark:bg-[#25d366]/20 border-[#25d366]/30",
      hover: "hover:bg-[#25d366] hover:text-white hover:border-[#25d366] hover:shadow-[0_0_15px_rgba(37,211,102,0.5)]",
    },
  ];

  return (
    <div className="fixed left-6 bottom-0 hidden lg:flex flex-col items-center gap-4 z-50">
      <div className="flex flex-col gap-3.5 mb-2">
        {socials.map((social, index) => (
          <motion.a
            key={social.name}
            href={social.link}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={social.name}
            initial={{ opacity: 0, x: -25 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 1.2 + index * 0.1, duration: 0.4 }}
            whileHover={{ y: -4, scale: 1.08 }}
            whileTap={{ scale: 0.95 }}
            className={`
              w-10 h-10 flex items-center justify-center rounded-xl
              border backdrop-blur-md transition-all duration-300 shadow-sm
              ${social.color} ${social.hover}
            `}
          >
            {social.icon}
          </motion.a>
        ))}
      </div>

      {/* Connecting Vertical Gradient Line */}
      <motion.div
        initial={{ height: 0 }}
        animate={{ height: "110px" }}
        transition={{ delay: 1.8, duration: 0.7 }}
        className="w-[2px] bg-gradient-to-b from-cyan-500 via-indigo-500 to-transparent dark:from-cyan-400 dark:via-blue-500 dark:to-transparent"
      />
    </div>
  );
};

export default SocialSidebar;