
import React from 'react';
import { motion } from 'framer-motion';
import { Github, Linkedin, Mail } from 'lucide-react';

const Footer: React.FC = () => {
  const socialLinks = [
    { 
      icon: <Github className="w-5 h-5" />, 
      href: "https://github.com/Aman-salarpuria", 
      label: "GitHub" 
    },
    { 
      icon: <Linkedin className="w-5 h-5" />, 
      href: "https://www.linkedin.com/in/aman-salarpuria-9b45b6306/", 
      label: "LinkedIn" 
    },
    { 
      icon: <Mail className="w-5 h-5" />, 
      href: "mailto:amansalarpuria@gmail.com", 
      label: "Email" 
    },
  ];

  return (
    <footer className="py-32 px-6 flex flex-col items-center justify-center text-center">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 1 }}
        className="mb-12"
      >
        <motion.h2 
          animate={{ opacity: [0.6, 1, 0.6] }}
          transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
          className="text-4xl md:text-6xl font-bold tracking-tighter mb-8"
        >
          Let’s build something <span className="text-violet-400">meaningful.</span>
        </motion.h2>
      </motion.div>

      <div className="flex items-center gap-8 mb-20">
        {socialLinks.map((link, idx) => (
          <motion.a
            key={idx}
            href={link.href}
            target="_blank"
            rel="noopener noreferrer"
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            whileHover={{ 
              y: -4, 
              rotate: [0, -5, 5, 0],
              color: '#A78BFA'
            }}
            viewport={{ once: true }}
            transition={{ 
              duration: 0.5, 
              delay: idx * 0.1,
              ease: "easeOut" 
            }}
            className="text-white/30 hover:text-white transition-all duration-300 relative group"
            aria-label={link.label}
          >
            {link.icon}
            <div className="absolute -inset-2 bg-violet-500/20 blur-lg rounded-full opacity-0 group-hover:opacity-100 transition-opacity" />
          </motion.a>
        ))}
      </div>

      <div className="w-full max-w-xs h-[1px] bg-gradient-to-r from-transparent via-white/10 to-transparent mb-8" />
      
      <motion.p 
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        className="text-[10px] uppercase tracking-[0.2em] text-white/20 font-light"
      >
        Designed & coded by <span className="text-white/40">Aman</span>
      </motion.p>
    </footer>
  );
};

export default Footer;
