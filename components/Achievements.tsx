
import React from 'react';
import { motion } from 'framer-motion';

interface Achievement {
  title: string;
  subtitle?: string;
  blurb: string;
  motionEffect: 'wave' | 'network' | 'particles' | 'pulse' | 'expand' | 'page' | 'graph';
}

const achievements: Achievement[] = [
  {
    title: "Summit AI Hackathon — Winner",
    subtitle: "Team Lead",
    blurb: "Led ideation, system design, and final demo under tight timelines.",
    motionEffect: 'wave'
  },
  {
    title: "Smart India Hackathon (College Level) — Winner",
    subtitle: "Team Lead",
    blurb: "Led collaboration, problem framing, technical execution, and final presentation.",
    motionEffect: 'network'
  },
  {
    title: "GitHub OSSome Hacks, SRM — Top 50 of 3000",
    blurb: "Selected among top contributors in a highly competitive open-source pool.",
    motionEffect: 'particles'
  },
  {
    title: "Threx Hackathon, SRM — Top 12 of 200",
    blurb: "Built and presented a strong working prototype.",
    motionEffect: 'pulse'
  },
  {
    title: "Leadership & Growth — SRM Sports Community",
    subtitle: "Community Lead",
    blurb: "Grew community to 1,000+ members; organized events, managed moderators, drove engagement.",
    motionEffect: 'expand'
  },
  {
    title: "Leadership & Growth — Estate Brew",
    subtitle: "Founder / Editor",
    blurb: "Scaled to 125 subscribers with consistent, structured real estate intelligence.",
    motionEffect: 'page'
  },
  {
    title: "Product — PostPilot v1",
    subtitle: "Founder / Builder",
    blurb: "Shipped v1 and acquired paid users, validating real demand.",
    motionEffect: 'graph'
  }
];

const AchievementCard: React.FC<{ item: Achievement, idx: number }> = ({ item, idx }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30, scale: 0.98 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      whileHover={{ y: -6, background: 'rgba(255, 255, 255, 0.05)' }}
      viewport={{ once: true }}
      transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1], delay: idx * 0.1 }}
      className="group relative glass rounded-2xl p-6 md:p-8 flex flex-col md:flex-row md:items-center justify-between overflow-hidden cursor-default mb-4"
    >
      <div className="relative z-10 flex items-start gap-4">
        <div className="w-1.5 h-1.5 rounded-full bg-violet-500 mt-2.5 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
        <div>
          <h3 className="text-xl font-bold text-white/90 mb-1 group-hover:text-violet-300 transition-colors">
            {item.title}
          </h3>
          {item.subtitle && (
            <span className="text-xs font-semibold tracking-widest text-violet-400/80 uppercase mb-2 block">
              {item.subtitle}
            </span>
          )}
          <p className="text-sm text-white/50 max-w-2xl leading-relaxed">
            {item.blurb}
          </p>
        </div>
      </div>

      {/* Unique BG Motion Visuals */}
      <div className="absolute inset-0 -z-0 pointer-events-none opacity-0 group-hover:opacity-20 transition-opacity duration-700">
        {item.motionEffect === 'wave' && (
           <motion.div 
             animate={{ x: [-200, 400] }}
             transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
             className="w-96 h-full bg-gradient-to-r from-transparent via-violet-500/30 to-transparent"
           />
        )}
        {item.motionEffect === 'pulse' && (
           <div className="absolute inset-0 border border-violet-500/20 animate-pulse rounded-2xl" />
        )}
      </div>

      {/* Top edge glow */}
      <div className="absolute top-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-violet-500/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
    </motion.div>
  );
};

const Achievements: React.FC = () => {
  return (
    <section className="py-24 px-6 md:px-24">
      <div className="container mx-auto">
        <div className="text-center mb-16">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl md:text-5xl font-bold tracking-tight mb-4"
          >
            Achievements & Leadership
          </motion.h2>
          <motion.p 
             initial={{ opacity: 0 }}
             whileInView={{ opacity: 1 }}
             viewport={{ once: true }}
             transition={{ delay: 0.2 }}
             className="text-white/40 font-light"
          >
            Recognitions and roles beyond building software
          </motion.p>
        </div>

        <div className="max-w-5xl mx-auto">
          {achievements.map((item, i) => (
            <AchievementCard key={item.title} item={item} idx={i} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Achievements;
