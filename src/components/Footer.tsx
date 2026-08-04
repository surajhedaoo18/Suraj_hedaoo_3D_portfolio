import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ArrowUp, Mail, Phone, MapPin } from 'lucide-react';
import { SiteSettings } from '../types';
import { Logo } from './Logo';
import { SocialIcon } from './SocialIcon';

const ALLOWED_PLATFORMS = ['instagram', 'youtube', 'artstation', 'behance'];

interface FooterProps {
  siteSettings: SiteSettings;
  onNavClick: (id: string) => void;
  darkMode?: boolean;
}

export const Footer: React.FC<FooterProps> = ({ siteSettings, onNavClick, darkMode = true }) => {
  const [showBackToTop, setShowBackToTop] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setShowBackToTop(window.scrollY > 300);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className={`relative z-10 transition-colors duration-300 pt-16 pb-12 px-4 sm:px-6 lg:px-8 border-t ${
      darkMode ? 'bg-[#0A0C0F] border-white/[0.08]' : 'bg-white border-[#E2E8F0]'
    }`}>
      <div className="max-w-7xl mx-auto space-y-12">
        {/* Top Footer Grid */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-start">
          {/* Brand Info */}
          <div className="md:col-span-5 space-y-3">
            <Logo siteSettings={siteSettings} size="md" darkMode={darkMode} />
            <p className={`text-xs font-sans max-w-sm leading-relaxed transition-colors duration-300 ${
              darkMode ? 'text-[#A9B0BB]' : 'text-[#5E6673]'
            }`}>
              Fresher 3D Environment & Unreal Engine Artist specializing in modular environments, PBR texture baking, and real-time lighting.
            </p>
          </div>

          {/* Quick Navigation Links */}
          <div className="md:col-span-3 space-y-2">
            <span className={`block text-[11px] font-mono uppercase tracking-widest mb-3 ${
              darkMode ? 'text-[#D97706]' : 'text-[#F47A20]'
            }`}>
              NAVIGATION
            </span>
            <div className={`flex flex-col space-y-2 text-xs font-mono ${
              darkMode ? 'text-[#A9B0BB]' : 'text-[#5E6673]'
            }`}>
              <button onClick={() => onNavClick('home')} className={`text-left transition-colors ${
                darkMode ? 'hover:text-[#F6B73C]' : 'hover:text-[#F47A20]'
              }`}>
                HOME
              </button>
              <button onClick={() => onNavClick('portfolio')} className={`text-left transition-colors ${
                darkMode ? 'hover:text-[#F6B73C]' : 'hover:text-[#F47A20]'
              }`}>
                PORTFOLIO
              </button>
              <button onClick={() => onNavClick('about')} className={`text-left transition-colors ${
                darkMode ? 'hover:text-[#F6B73C]' : 'hover:text-[#F47A20]'
              }`}>
                ABOUT
              </button>
              <button onClick={() => onNavClick('contact')} className={`text-left transition-colors ${
                darkMode ? 'hover:text-[#F6B73C]' : 'hover:text-[#F47A20]'
              }`}>
                CONTACT
              </button>
            </div>
          </div>

          {/* Contact Details & Social */}
          <div className="md:col-span-4 space-y-3">
            <span className={`block text-[11px] font-mono uppercase tracking-widest mb-3 ${
              darkMode ? 'text-[#D97706]' : 'text-[#F47A20]'
            }`}>
              CONTACT & PLATFORMS
            </span>
            <div className={`space-y-1.5 text-xs font-mono ${
              darkMode ? 'text-[#A9B0BB]' : 'text-[#5E6673]'
            }`}>
              <div className="flex items-center gap-2">
                <Mail className={`w-3.5 h-3.5 ${darkMode ? 'text-[#D97706]' : 'text-[#F47A20]'}`} />
                <a href={`mailto:${siteSettings.email}`} className={`transition-colors ${
                  darkMode ? 'hover:text-white' : 'hover:text-[#151515]'
                }`}>
                  {siteSettings.email}
                </a>
              </div>
              <div className="flex items-center gap-2">
                <Phone className="w-3.5 h-3.5 text-[#16C784]" />
                <span>{siteSettings.phone}</span>
              </div>
              <div className="flex items-center gap-2">
                <MapPin className={`w-3.5 h-3.5 ${darkMode ? 'text-[#D97706]' : 'text-[#F47A20]'}`} />
                <span>{siteSettings.location}</span>
              </div>
            </div>

            {/* Social Icons Row - Only Instagram, YouTube, ArtStation, Behance with valid URLs */}
            <div className="pt-2 flex flex-wrap gap-2">
              {siteSettings.socialLinks
                .filter(
                  (s) =>
                    s.enabled !== false &&
                    s.url &&
                    s.url.trim().length > 0 &&
                    ALLOWED_PLATFORMS.includes(s.platform.toLowerCase().trim())
                )
                .map((s) => (
                  <a
                    key={s.id || s.platform}
                    href={s.url.trim()}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`p-2.5 rounded-lg border transition-all flex items-center justify-center ${
                      darkMode
                        ? 'bg-[#161B22] border-white/10 text-[#A9B0BB] hover:text-[#F6B73C] hover:border-[#D97706]'
                        : 'bg-[#F5F7FA] border-[#E2E8F0] text-[#5E6673] hover:text-[#F47A20] hover:border-[#F47A20]'
                    }`}
                    title={s.platform}
                  >
                    <SocialIcon platform={s.platform} className="w-4 h-4" />
                  </a>
                ))}
            </div>
          </div>
        </div>

        {/* Divider */}
        <div className={`h-px ${darkMode ? 'bg-white/10' : 'bg-[#E2E8F0]'}`} />

        {/* Bottom Copyright & Back To Top */}
        <div className={`flex flex-col sm:flex-row items-center justify-between gap-4 text-xs font-mono ${
          darkMode ? 'text-[#A9B0BB]' : 'text-[#5E6673]'
        }`}>
          <span>
            © {new Date().getFullYear()} {siteSettings.artistName}. ALL RIGHTS RESERVED.
          </span>
          <span className="text-[10px] uppercase opacity-60">
            3D & GAMING REAL-TIME PORTFOLIO
          </span>
        </div>
      </div>

      {/* Floating Back To Top Button */}
      <AnimatePresence>
        {showBackToTop && (
          <motion.button
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.8 }}
            onClick={scrollToTop}
            className={`fixed bottom-6 right-6 z-40 p-3 rounded-xl shadow-2xl transition-all border flex items-center justify-center ${
              darkMode
                ? 'bg-[#D97706] text-black hover:bg-[#F6B73C] border-[#F6B73C]/50'
                : 'bg-[#F47A20] text-white hover:bg-[#e06912] border-[#F47A20]/50'
            }`}
            title="Back to Top"
            aria-label="Back to Top"
          >
            <ArrowUp className="w-5 h-5 font-bold" />
          </motion.button>
        )}
      </AnimatePresence>
    </footer>
  );
};
