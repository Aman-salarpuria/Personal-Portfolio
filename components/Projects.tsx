
import React from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, Github, ExternalLink } from 'lucide-react';

interface Project {
  title: string;
  tag: string;
  oneLiner: string;
  description: string;
  tech: string[];
  motionType: 'data' | 'news' | 'legal' | 'document' | 'network' | 'bubble' | 'blockchain';
  github?: string;
  demo?: string;
}

const projects: Project[] = [
  {
    title: "PostPilot",
    tag: "AI Content Intelligence Platform",
    oneLiner: "A data- and analytics-driven content engine that learns from social platforms and creates high-performing posts automatically.",
    description: "Analyzes creator performance using transformers, pandas, and matplotlib; generates optimized text and image carousels; instantly posts across platforms.",
    tech: ["Transformers", "Pandas", "Matplotlib", "AI APIs", "Social APIs"],
    motionType: 'data',
    github: "https://github.com/Aman-salarpuria/postpilot",
    demo: "https://postpilot-omega.vercel.app"
  },
  {
    title: "Estate Brew",
    tag: "Automated Real Estate Intelligence System",
    oneLiner: "A RAG system that retrieves real-time real estate news and converts it into a clean, structured, preformatted newsletter.",
    description: "Pulls web articles, retrieves key insights with RAG, outputs a consistent daily newsletter.",
    tech: ["RAG", "Web scraping", "LLMs", "Automated formatting"],
    motionType: 'news',
    github: "https://github.com/Aman-salarpuria/EstateBrew-Automation-"
  },
  {
    title: "FinGenie",
    tag: "NLP-Based Financial Law Assistant",
    oneLiner: "A fine-tuned language model that understands Indian tax law and provides intelligent financial guidance.",
    description: "Trained on Indian financial/tax law datasets to reason over regulations and clarify compliance.",
    tech: ["Fine-tuning", "NLP", "Legal datasets", "LLMs"],
    motionType: 'legal',
    github: "https://github.com/Aman-salarpuria/Fingenie-indian_ai_accountant"
  },
  {
    title: "LLM Chunk Summarization Tool",
    tag: "Intelligent Document Processing System",
    oneLiner: "A Python tool that summarizes massive documents by intelligently chunking and processing them with LLMs.",
    description: "Splits long PDFs/chat logs into chunks, summarizes each, and stitches insights together.",
    tech: ["Python", "LLMs", "Text processing", "Chunking"],
    motionType: 'document',
    github: "https://github.com/Aman-salarpuria/llm-chuck-based-summarizer"
  },
  {
    title: "Smart Job Tracker",
    tag: "AI-Powered Recruitment & Career Intelligence System",
    oneLiner: "A modular Node.js backend that analyzes resumes, matches jobs, and provides an AI-powered career assistant.",
    description: "AI resume parsing, job matching, Redis caching, and career chatbot; modular and scalable architecture.",
    tech: ["Node.js", "Redis", "AI matching", "Modular architecture"],
    motionType: 'network',
    github: "https://github.com/Aman-salarpuria/SmartJobsBoard"
  },
  {
    title: "Reddit Automated Outreach Tool",
    tag: "Community Automation System",
    oneLiner: "A tool that scrapes subreddit members and sends automated, responsible outreach messages.",
    description: "Collects users, filters intelligently, sends personalized messages for legitimate community updates.",
    tech: ["Web scraping", "Automation", "Messaging", "Community tools"],
    motionType: 'bubble',
    github: "https://github.com/Aman-salarpuria/redditautopm"
  },
  {
    title: "Secure ID",
    tag: "Self-Sovereign Identity (Experiment)",
    oneLiner: "A blockchain-based self-sovereign identity system using NFTs, cloud storage, and virtual emails.",
    description: "Explores decentralized identity via blockchain storage, NFT credentials, and virtual emails.",
    tech: ["Blockchain", "NFTs", "Decentralized storage", "Digital identity"],
    motionType: 'blockchain',
    github: "https://github.com/Aman-salarpuria/SecureID-v1-patch/tree/b1"
  }
];

const ProjectCard: React.FC<{ project: Project, idx: number }> = ({ project, idx }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 40, scale: 0.97 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      whileHover={{ y: -8 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1], delay: idx * 0.05 }}
      className="group relative glass rounded-3xl p-8 flex flex-col h-full overflow-hidden"
    >
      {/* Background Motion Visuals based on Type */}
      <div className="absolute inset-0 -z-10 opacity-20 group-hover:opacity-40 transition-opacity duration-700">
        {project.motionType === 'data' && (
          <div className="absolute inset-0 flex items-center">
            <motion.div 
              animate={{ x: [-100, 400] }}
              transition={{ duration: 4, repeat: Infinity, ease: "linear" }}
              className="w-full h-[1px] bg-gradient-to-r from-transparent via-violet-500 to-transparent"
            />
          </div>
        )}
        {project.motionType === 'news' && (
           <div className="absolute inset-0 bg-[linear-gradient(rgba(139,92,246,0.1)_1px,transparent_1px)] bg-[size:100%_20px] animate-pulse" />
        )}
        {project.motionType === 'legal' && (
           <div className="absolute inset-0 opacity-[0.2]" style={{ backgroundImage: 'linear-gradient(#ffffff 0.5px, transparent 0.5px), linear-gradient(90deg, #ffffff 0.5px, transparent 0.5px)', backgroundSize: '40px 40px' }} />
        )}
        {project.motionType === 'blockchain' && (
           <div className="absolute inset-0 flex items-center justify-center">
             <motion.div 
               animate={{ rotate: 360 }}
               transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
               className="w-64 h-64 border border-violet-500/20 rounded-lg"
             />
           </div>
        )}
      </div>

      <div className="mb-4">
        <span className="text-[10px] uppercase tracking-widest text-violet-400 font-bold px-3 py-1 bg-violet-500/10 rounded-full">
          {project.tag}
        </span>
      </div>

      <h2 className="text-2xl font-bold mb-2 group-hover:text-violet-300 transition-colors">
        {project.title}
      </h2>

      <p className="text-sm text-white/90 font-medium mb-3 italic">
        "{project.oneLiner}"
      </p>

      <p className="text-sm text-white/50 mb-6 leading-relaxed flex-grow">
        {project.description}
      </p>

      <div className="flex flex-wrap gap-2 mb-6">
        {project.tech.map((t) => (
          <span key={t} className="text-[10px] px-2 py-1 rounded bg-white/5 text-white/40 border border-white/5">
            {t}
          </span>
        ))}
      </div>

      <div className="mt-auto flex items-center justify-between">
        <a 
          href={project.demo || project.github} 
          target="_blank" 
          rel="noopener noreferrer" 
          className="flex items-center text-xs font-semibold tracking-widest uppercase text-white/60 hover:text-white transition-colors group/btn"
        >
          {project.demo ? 'View Demo' : 'View Code'}
          <ArrowUpRight className="ml-2 w-3 h-3 group-hover/btn:translate-x-1 group-hover/btn:-translate-y-1 transition-transform" />
        </a>
        <div className="flex gap-4">
          {project.github && (
            <a href={project.github} target="_blank" rel="noopener noreferrer" className="text-white/30 hover:text-white transition-colors">
              <Github className="w-4 h-4" />
            </a>
          )}
          {project.demo && (
            <a href={project.demo} target="_blank" rel="noopener noreferrer" className="text-white/30 hover:text-white transition-colors">
              <ExternalLink className="w-4 h-4" />
            </a>
          )}
        </div>
      </div>

      {/* Top Edge Glow */}
      <div className="absolute top-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-violet-500/50 to-transparent scale-x-0 group-hover:scale-x-100 transition-transform duration-700" />
    </motion.div>
  );
};

const Projects: React.FC = () => {
  return (
    <section className="py-24 px-6 md:px-24">
      <div className="container mx-auto">
        <div className="mb-16">
          <motion.h2 
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="text-4xl md:text-5xl font-bold tracking-tight mb-4"
          >
            Selected Work
          </motion.h2>
          <motion.div 
            initial={{ width: 0 }}
            whileInView={{ width: 80 }}
            viewport={{ once: true }}
            className="h-1 bg-violet-500"
          />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-8">
          {projects.map((p, i) => (
            <ProjectCard key={p.title} project={p} idx={i} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
