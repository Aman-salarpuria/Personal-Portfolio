
import React from 'react';
import { motion } from 'framer-motion';

const About: React.FC = () => {
  const stats = [
    { label: "3+ Shipped Products", color: "violet" },
    { label: "36h Hackathon Build", color: "violet" },
    { label: "500+ Community Members Built", color: "violet" },
  ];

  return (
    <section className="py-32 px-6 flex flex-col items-center">
      <div className="max-w-2xl w-full text-center mb-16">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
          className="space-y-6"
        >
          <p className="text-2xl md:text-3xl font-light text-white/90 leading-relaxed">
            I build <span className="text-violet-400">thoughtful, fast, and practical</span> AI-powered products.
          </p>
          <p className="text-xl md:text-2xl font-light text-white/60 leading-relaxed">
            I focus on creators, automation, and tools that actually get used.
          </p>
          <p className="text-xl md:text-2xl font-light text-white/60 leading-relaxed">
            Right now, I’m exploring full-stack development, AI agents, and scalable product systems.
          </p>
        </motion.div>
      </div>

      <div className="flex flex-wrap justify-center gap-6">
        {stats.map((stat, idx) => (
          <motion.div
            key={idx}
            initial={{ opacity: 0, y: 20, filter: 'blur(10px)' }}
            whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
            whileHover={{ y: -6, boxShadow: "0 10px 40px -10px rgba(139, 92, 246, 0.2)" }}
            viewport={{ once: true }}
            transition={{ 
              duration: 0.8, 
              delay: idx * 0.15,
              ease: [0.22, 1, 0.36, 1] 
            }}
            className="glass px-8 py-4 rounded-full text-sm font-medium tracking-wide text-white/80 flex items-center group cursor-default"
          >
            <div className="w-2 h-2 rounded-full bg-violet-500 mr-3 animate-pulse" />
            {stat.label}
            <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/5 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000" />
          </motion.div>
        ))}
      </div>
    </section>
  );
};

export default About;
