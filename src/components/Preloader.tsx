import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { SiteSettings } from '../types';
import { Logo } from './Logo';

interface PreloaderProps {
  siteSettings?: SiteSettings;
}

export const Preloader: React.FC<PreloaderProps> = ({ siteSettings }) => {
  const [loading, setLoading] = useState(true);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(timer);
          setTimeout(() => setLoading(false), 400);
          return 100;
        }
        return prev + Math.floor(Math.random() * 25) + 10;
      });
    }, 120);

    return () => clearInterval(timer);
  }, []);

  return (
    <AnimatePresence>
      {loading && (
        <motion.div
          key="preloader"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] } }}
          className="fixed inset-0 z-[10000] bg-[#0E1014] flex flex-col items-center justify-center select-none"
        >
          <div className="w-full max-w-xs text-center px-4 flex flex-col items-center">
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="mb-8 flex flex-col items-center"
            >
              <Logo siteSettings={siteSettings} size="lg" showText={false} className="mb-4" />
              <h1 className="text-2xl sm:text-3xl font-extrabold text-[#F5F7FA] tracking-[0.25em] font-sans uppercase">
                {siteSettings?.artistName || 'SURAJ HEDAOO'}
              </h1>
              <p className="text-[11px] text-[#D97706] tracking-[0.3em] font-mono mt-2 uppercase font-semibold">
                {siteSettings?.professionalTitle || '3D Environment & Unreal Engine Artist'}
              </p>
            </motion.div>

            {/* Progress line */}
            <div className="w-full h-[2px] bg-white/10 rounded-full overflow-hidden relative mb-4">
              <motion.div
                className="h-full bg-gradient-to-r from-[#D97706] to-[#F6B73C] shadow-[0_0_10px_#D97706]"
                style={{ width: `${progress}%` }}
                transition={{ ease: 'easeOut', duration: 0.2 }}
              />
            </div>

            <div className="flex justify-between items-center text-[10px] font-mono text-[#A9B0BB] tracking-wider">
              <span>UNREAL ENGINE 5</span>
              <span>{progress}%</span>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
