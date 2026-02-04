
import React from 'react';
import { motion } from 'framer-motion';

const SectionDivider: React.FC = () => {
  return (
    <div className="relative w-full h-px flex items-center justify-center my-12 pointer-events-none overflow-hidden">
      <motion.div 
        initial={{ width: 0 }}
        whileInView={{ width: '100%' }}
        viewport={{ once: true }}
        transition={{ duration: 1.5, ease: [0.22, 1, 0.36, 1] }}
        className="h-[1px] bg-gradient-to-r from-transparent via-white/10 to-transparent"
      />
      <motion.div 
        initial={{ scale: 0, opacity: 0 }}
        whileInView={{ scale: 1, opacity: 1 }}
        viewport={{ once: true }}
        transition={{ 
          duration: 0.8, 
          delay: 0.5, 
          type: 'spring', 
          stiffness: 100 
        }}
        className="absolute left-1/2 -translate-x-1/2 w-1.5 h-1.5 bg-violet-500 rounded-full blur-[2px]"
      />
      <motion.div 
        animate={{ scale: [1, 1.5, 1], opacity: [0.3, 0.1, 0.3] }}
        transition={{ duration: 2, repeat: Infinity }}
        className="absolute left-1/2 -translate-x-1/2 w-4 h-4 bg-violet-500/20 rounded-full"
      />
    </div>
  );
};

export default SectionDivider;
