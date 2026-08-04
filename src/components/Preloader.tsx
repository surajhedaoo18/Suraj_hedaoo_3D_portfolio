import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { SiteSettings } from '../types';
import { Logo } from './Logo';

interface PreloaderProps {
  siteSettings?: SiteSettings;
  isDataLoading?: boolean;
}

export const Preloader: React.FC<PreloaderProps> = ({ siteSettings, isDataLoading = false }) => {
  const [loading, setLoading] = useState(true);
  const [progress, setProgress] = useState(0);
  const [minTimeElapsed, setMinTimeElapsed] = useState(false);

  // Minimum display timer (~1 second for smooth aesthetic load)
  useEffect(() => {
    const minTimer = setTimeout(() => {
      setMinTimeElapsed(true);
    }, 1000);

    // Fallback safety timer so preloader never stays stuck if Firestore/network delays
    const safetyTimer = setTimeout(() => {
      setLoading(false);
    }, 3500);

    return () => {
      clearTimeout(minTimer);
      clearTimeout(safetyTimer);
    };
  }, []);

  // Smooth progress bar animation
  useEffect(() => {
    if (!loading) return;

    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          return 100;
        }
        // Accelerate if Firestore data loading has completed
        const increment = !isDataLoading ? Math.floor(Math.random() * 20) + 15 : Math.floor(Math.random() * 10) + 6;
        const next = prev + increment;
        return next > 100 ? 100 : next;
      });
    }, 60);

    return () => clearInterval(interval);
  }, [loading, isDataLoading]);

  // Automatically dismiss when progress hits 100%, Firestore is loaded, and min time elapsed
  useEffect(() => {
    if (progress >= 100 && !isDataLoading && minTimeElapsed) {
      const dismissTimer = setTimeout(() => {
        setLoading(false);
      }, 150);
      return () => clearTimeout(dismissTimer);
    }
  }, [progress, isDataLoading, minTimeElapsed]);

  return (
    <AnimatePresence>
      {loading && (
        <motion.div
          key="initial-loading-screen"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] } }}
          className="fixed inset-0 z-[99999] bg-[#0E1014] flex flex-col items-center justify-center p-4 select-none overflow-hidden"
        >
          {/* Subtle Ambient Glow Background */}
          <div className="absolute w-96 h-96 bg-[#D97706]/10 rounded-full blur-[120px] pointer-events-none" />

          <div className="w-full max-w-sm text-center flex flex-col items-center relative z-10 px-4">
            {/* 1. Logo */}
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.5 }}
              className="mb-5 flex justify-center"
            >
              <Logo siteSettings={siteSettings} size="lg" showText={false} />
            </motion.div>

            {/* 2. Main Title Text */}
            <motion.h1
              initial={{ y: 10, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="text-xl sm:text-2xl font-bold tracking-[0.18em] text-[#F5F7FA] font-sans uppercase mb-6"
            >
              Loading Portfolio...
            </motion.h1>

            {/* 3. Premium Animated Loading Bar */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="w-full"
            >
              {/* Outer Bar Track */}
              <div className="w-full h-1.5 bg-white/10 rounded-full overflow-hidden relative shadow-inner">
                {/* Inner Gradient Loader Bar */}
                <motion.div
                  className="h-full bg-gradient-to-r from-[#D97706] via-[#FF7A00] to-[#F6B73C] shadow-[0_0_15px_rgba(217,119,6,0.9)] rounded-full relative"
                  style={{ width: `${progress}%` }}
                  transition={{ ease: 'easeOut', duration: 0.15 }}
                >
                  {/* Soft light shimmer line */}
                  <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent animate-pulse" />
                </motion.div>
              </div>

              {/* Progress Percentage aligned with bar */}
              <div className="flex justify-end items-center text-[10px] font-mono text-[#A9B0BB]/70 tracking-widest mt-2 px-0.5">
                <span>{progress}%</span>
              </div>
            </motion.div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

