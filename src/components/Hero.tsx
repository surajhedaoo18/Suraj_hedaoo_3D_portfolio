import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ArrowDown, Layers, Send, ChevronRight, Sparkles } from 'lucide-react';

interface HeroProps {
  onViewPortfolio: () => void;
  onContactClick: () => void;
  darkMode?: boolean;
}

const ROLES = [
  '3D Environment Artist',
  'Unreal Engine Artist',
  'Lighting Artist',
  'Look Development Artist',
  'ArchViz Artist',
];

export const Hero: React.FC<HeroProps> = ({ onViewPortfolio, onContactClick, darkMode = true }) => {
  const [roleIndex, setRoleIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setRoleIndex((prev) => (prev + 1) % ROLES.length);
    }, 2800);
    return () => clearInterval(interval);
  }, []);

  return (
    <section id="home" className="relative min-h-[85vh] sm:min-h-screen flex flex-col items-center justify-center pt-20 sm:pt-28 pb-8 sm:pb-16 px-4 sm:px-6 lg:px-8 overflow-hidden select-none">
      <div className="max-w-5xl mx-auto text-center relative z-10 flex flex-col items-center w-full">
        {/* Status Eyebrow Badge */}
        <motion.div
          style={{ fontSize: '14px', paddingLeft: '20px', paddingRight: '20px' }}
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className={`inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-medium tracking-wide mb-3 sm:mb-6 border transition-colors duration-300 ${
            darkMode
              ? 'bg-[#D97706]/10 border-[#D97706]/20 text-[#F6B73C]'
              : 'bg-[#F47A20]/10 border-[#F47A20]/20 text-[#F47A20]'
          }`}
        >
          <span className={`w-2 h-2 rounded-full animate-pulse ${darkMode ? 'bg-[#D97706]' : 'bg-[#F47A20]'}`} />
          <span>3D Environment & Unreal Engine Artist</span>
        </motion.div>

        {/* Headline with Clash Display (Same Font as Selected Works) */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: [0.25, 1, 0.5, 1] }}
          className="mb-4 sm:mb-6 text-center w-full max-w-full overflow-hidden"
        >
          <h1 className="text-[2.5rem] leading-[1.0] sm:text-6xl md:text-[84px] lg:text-[100px] font-bold sm:leading-[0.92] uppercase font-hero-name select-none tracking-tight">
            <span
              style={{ maxWidth: '100%', borderStyle: 'none' }}
              className={`block tracking-[0.03em] mb-1.5 sm:mb-4.5 transition-colors duration-300 ${
                darkMode
                  ? 'text-[#F5F5F5] [text-shadow:0_4px_12px_rgba(0,0,0,0.12)] [filter:drop-shadow(0_0_5px_rgba(245,245,245,0.05))]'
                  : 'text-[#151515]'
              }`}
            >
              SURAJ
            </span>
            <span
              style={{ borderWidth: '0px', borderStyle: 'none' }}
              className={`block tracking-[0.03em] transition-colors duration-300 ${
                darkMode
                  ? 'text-[#FF7A00] [text-shadow:0_4px_12px_rgba(0,0,0,0.12)] [filter:drop-shadow(0_0_5px_rgba(255,122,0,0.05))]'
                  : 'text-[#F47A20]'
              }`}
            >
              HEDAOO
            </span>
          </h1>
        </motion.div>

        {/* Skill Pills */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="flex flex-wrap items-center justify-center gap-2 sm:gap-2.5 my-3 sm:my-4 text-xs font-medium tracking-wide w-full"
        >
          {['3D Environments', 'Unreal Engine 5', 'Real-Time Lighting', 'PBR Workflows'].map((skill) => (
            <span
              key={skill}
              className={`px-3.5 py-1.5 sm:px-4 sm:py-2 rounded-full border transition-colors duration-300 ${
                darkMode
                  ? 'bg-[#1B2129]/80 border-white/10 text-[#E2E8F0]'
                  : 'bg-white border-[#E2E8F0] text-[#5E6673] shadow-sm'
              }`}
            >
              {skill}
            </span>
          ))}
        </motion.div>

        {/* Hero Description */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className={`max-w-xl text-center text-base sm:text-base leading-relaxed mb-6 sm:mb-10 font-normal opacity-90 transition-colors duration-300 ${
            darkMode ? 'text-[#A9B0BB]' : 'text-[#5E6673]'
          }`}
        >
          Crafting high-fidelity real-time game environments, cinematic lighting, and technical asset breakdowns designed for AAA production standards.
        </motion.p>

        {/* Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="w-full flex flex-col sm:flex-row gap-3 sm:gap-4 items-center justify-center"
        >
          <button
            onClick={onViewPortfolio}
            className={`w-[90%] sm:w-auto min-h-[48px] px-7 py-3.5 font-semibold text-xs sm:text-sm rounded-xl transition-all duration-300 hover:-translate-y-1 hover:scale-[1.02] active:scale-95 flex items-center justify-center gap-2 group ${
              darkMode
                ? 'bg-[#D97706] hover:bg-[#F6B73C] text-black shadow-md hover:shadow-xl hover:shadow-[#D97706]/20'
                : 'bg-[#F47A20] hover:bg-[#e06912] text-white shadow-md hover:shadow-xl hover:shadow-[#F47A20]/20'
            }`}
          >
            <span>Explore Portfolio</span>
            <ChevronRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />
          </button>

          <button
            onClick={onContactClick}
            className={`w-[90%] sm:w-auto min-h-[48px] px-7 py-3.5 border font-semibold text-xs sm:text-sm rounded-xl transition-all duration-300 hover:-translate-y-1 hover:scale-[1.02] active:scale-95 flex items-center justify-center ${
              darkMode
                ? 'border-white/15 hover:border-[#D97706]/60 text-[#F5F7FA] hover:text-[#F6B73C] bg-[#1B2129]/80 hover:bg-[#232B36] shadow-md hover:shadow-lg'
                : 'border-[#22344A] hover:border-[#22344A] text-[#22344A] hover:text-[#22344A] bg-white hover:bg-[#F5F7FA] shadow-sm'
            }`}
          >
            Contact Artist
          </button>
        </motion.div>

        {/* Scroll Indicator (Hidden on Mobile) */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1, duration: 1 }}
          className={`hidden sm:flex mt-16 sm:mt-20 flex-col items-center justify-center gap-2 text-xs font-medium tracking-wider transition-colors duration-300 ${
            darkMode ? 'text-[#A9B0BB]/70' : 'text-[#5E6673]'
          }`}
        >
          <span>Scroll to explore</span>
          <motion.div
            animate={{ y: [0, 6, 0] }}
            transition={{ repeat: Infinity, duration: 2, ease: 'easeInOut' }}
            className={`w-5 h-8 rounded-full border flex items-start justify-center p-1 transition-colors duration-300 ${
              darkMode ? 'border-white/15' : 'border-[#E2E8F0]'
            }`}
          >
            <div className={`w-1 h-2 rounded-full ${darkMode ? 'bg-[#D97706]' : 'bg-[#F47A20]'}`} />
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};
