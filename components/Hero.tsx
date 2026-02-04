
import React from 'react';
import { motion } from 'framer-motion';
import { ChevronRight } from 'lucide-react';

const Hero: React.FC = () => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.3
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 12, filter: 'blur(8px)' },
    visible: { 
      opacity: 1, 
      y: 0, 
      filter: 'blur(0px)',
      transition: { duration: 1.2, ease: [0.22, 1, 0.36, 1] }
    }
  };

  const words = "Building AI products that feel human.".split(" ");

  return (
    <section className="relative min-h-screen flex items-center px-6 md:px-24 py-20">
      <div className="container mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
        
        {/* Left Column */}
        <motion.div 
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="max-w-xl"
        >
          {/* Animated Glow Behind Text */}
          <div className="absolute -z-10 top-1/2 left-1/4 -translate-y-1/2 -translate-x-1/2 w-96 h-96 bg-violet-600/10 blur-[100px] rounded-full animate-pulse" />

          <h1 className="text-5xl md:text-7xl font-bold tracking-tight mb-6 leading-[1.1]">
            {words.map((word, i) => (
              <motion.span 
                key={i} 
                className="inline-block mr-3"
                variants={itemVariants}
              >
                {word}
              </motion.span>
            ))}
          </h1>

          <motion.p 
            variants={itemVariants}
            className="text-lg md:text-xl text-white/60 mb-10 font-light tracking-wide"
          >
            Developer • Product thinker • AI + Web
          </motion.p>

          <motion.div variants={itemVariants} className="flex flex-wrap gap-4">
            <button className="px-8 py-4 bg-white text-black font-medium rounded-full hover:bg-violet-500 hover:text-white transition-all duration-500 flex items-center group">
              View Work
              <ChevronRight className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </button>
            <button className="px-8 py-4 border border-white/10 rounded-full hover:bg-white/5 transition-all duration-500 font-light tracking-wide">
              Get in touch
            </button>
          </motion.div>
        </motion.div>

        {/* Right Column */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.9, rotate: -2 }}
          animate={{ opacity: 1, scale: 1, rotate: 0 }}
          transition={{ duration: 1.8, ease: [0.22, 1, 0.36, 1], delay: 0.5 }}
          className="relative hidden lg:block"
        >
          <div className="relative z-10 w-full aspect-square max-w-md mx-auto">
            {/* Visual Element: Floating Glass Shapes */}
            <div className="absolute inset-0 rounded-full bg-gradient-to-tr from-violet-500/20 to-transparent blur-2xl animate-pulse" />
            <motion.div 
              animate={{ 
                y: [0, -20, 0],
                rotate: [0, 5, 0]
              }}
              transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
              className="glass absolute inset-0 rounded-3xl overflow-hidden shadow-2xl flex items-center justify-center"
            >
              {/* Abstract 3D Representation */}
              <div className="relative w-48 h-48 border-2 border-violet-500/30 rounded-full flex items-center justify-center animate-spin-slow">
                 <div className="w-32 h-32 border border-violet-400/20 rounded-full flex items-center justify-center animate-pulse">
                    <div className="w-16 h-16 bg-violet-500/40 rounded-full blur-md" />
                 </div>
              </div>
              <div className="absolute inset-0 bg-gradient-to-b from-transparent via-violet-500/5 to-transparent" />
            </motion.div>
          </div>

          {/* Halo Glow */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[120%] h-[120%] bg-violet-600/5 blur-[120px] rounded-full pointer-events-none" />
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;
