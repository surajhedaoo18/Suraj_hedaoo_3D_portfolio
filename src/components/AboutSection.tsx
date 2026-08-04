import React from 'react';
import { motion } from 'motion/react';
import {
  User,
  Download,
  Send,
  Globe,
  Youtube,
  Instagram,
  Linkedin,
  Briefcase,
  Zap,
  ArrowRight,
  ShieldCheck,
  Palette
} from 'lucide-react';
import { SiteSettings } from '../types';
import { SocialIcon } from './SocialIcon';

const ALLOWED_PLATFORMS = ['instagram', 'youtube', 'artstation', 'behance'];

interface AboutSectionProps {
  siteSettings: SiteSettings;
  onContactClick: () => void;
  onDownloadResume: () => void;
  darkMode?: boolean;
}

export const AboutSection: React.FC<AboutSectionProps> = ({
  siteSettings,
  onContactClick,
  onDownloadResume,
  darkMode = true,
}) => {
  const [photoError, setPhotoError] = React.useState(false);

  React.useEffect(() => {
    setPhotoError(false);
  }, [siteSettings.artistPhotoUrl]);

  return (
    <section id="about" className={`py-12 sm:py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto relative z-10 border-t transition-colors duration-300 ${
      darkMode ? 'border-white/[0.08]' : 'border-[#E2E8F0]'
    }`}>
      {/* 1. ABOUT HERO */}
      <div className="text-center max-w-3xl mx-auto mb-10 sm:mb-16">
        <div className={`inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-medium tracking-wide mb-3 sm:mb-4 border transition-colors duration-300 ${
          darkMode
            ? 'bg-[#D97706]/10 border-[#D97706]/20 text-[#F6B73C]'
            : 'bg-[#F47A20]/10 border-[#F47A20]/20 text-[#F47A20]'
        }`}>
          <User className="w-3.5 h-3.5" />
          <span>Artist Profile</span>
        </div>
        <h1 className={`text-3xl sm:text-5xl lg:text-6xl font-bold tracking-tight font-heading transition-colors duration-300 ${
          darkMode ? 'text-[#F5F7FA]' : 'text-[#151515]'
        }`}>
          About Me
        </h1>
        <p className={`text-sm sm:text-base font-sans mt-2 sm:mt-3 leading-relaxed transition-colors duration-300 ${
          darkMode ? 'text-[#A9B0BB]' : 'text-[#5E6673]'
        }`}>
          Focused Environment & Unreal Engine Artist dedicated to real-time artwork quality and technical precision.
        </p>
      </div>

      {/* 2. PROFESSIONAL BIO & PHOTO CARD LAYOUT */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start mb-12 sm:mb-20">
        {/* Left Side: Photo Card with ONLY Portrait Photograph and 2 Buttons */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="lg:col-span-5"
        >
          <div className={`border rounded-2xl p-4 sm:p-5 shadow-md relative overflow-hidden transition-colors duration-300 ${
            darkMode ? 'bg-[#161B22]/90 border-white/10' : 'bg-white border-[#E2E8F0]'
          }`}>
            {/* Portrait Photograph */}
            <div className={`relative w-full aspect-[4/5] overflow-hidden rounded-xl border mb-4 flex items-center justify-center transition-colors duration-300 ${
              darkMode ? 'bg-[#0E1014] border-white/10' : 'bg-[#F5F7FA] border-[#E2E8F0]'
            }`}>
              {siteSettings.artistPhotoUrl && !photoError ? (
                <img
                  src={siteSettings.artistPhotoUrl}
                  alt={siteSettings.photoAltText || `${siteSettings.artistName} Portrait`}
                  onError={() => setPhotoError(true)}
                  className="w-full h-full object-cover transition-transform duration-500 hover:scale-105"
                  referrerPolicy="no-referrer"
                />
              ) : (
                <div className={`w-full h-full flex flex-col items-center justify-center p-6 text-center ${
                  darkMode ? 'bg-gradient-to-b from-[#161B22] to-[#0E1014] text-[#A9B0BB]' : 'bg-gradient-to-b from-white to-[#F5F7FA] text-[#5E6673]'
                }`}>
                  <div className={`w-20 h-20 rounded-full border-2 flex items-center justify-center mb-3 ${
                    darkMode ? 'border-[#D97706]/40 bg-[#0E1014]' : 'border-[#F47A20]/40 bg-white'
                  }`}>
                    <User className={`w-10 h-10 ${darkMode ? 'text-[#D97706]' : 'text-[#F47A20]'}`} />
                  </div>
                  <span className={`text-sm font-bold font-heading ${darkMode ? 'text-[#F5F7FA]' : 'text-[#151515]'}`}>{siteSettings.artistName}</span>
                  <span className={`text-[10px] font-mono mt-1 uppercase tracking-wider ${darkMode ? 'text-[#D97706]' : 'text-[#F47A20]'}`}>{siteSettings.professionalTitle}</span>
                </div>
              )}
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-80 pointer-events-none" />
              <div className="absolute bottom-3 left-3 right-3 text-left">
                <span className="block text-sm font-bold text-white font-heading">{siteSettings.artistName}</span>
                <span className={`block text-[10px] font-mono uppercase ${darkMode ? 'text-[#F6B73C]' : 'text-[#F47A20]'}`}>{siteSettings.professionalTitle}</span>
              </div>
            </div>

            {/* ONLY TWO BUTTONS BELOW THE PHOTOGRAPH */}
            <div className="flex flex-col sm:flex-row gap-3">
              <button
                onClick={onDownloadResume}
                className="group flex-1 min-h-[44px] py-3 px-4 rounded-xl bg-[#16C784] hover:bg-[#12A16A] text-white font-semibold text-xs transition-all duration-200 hover:-translate-y-0.5 active:scale-95 flex items-center justify-center gap-2 shadow-sm"
              >
                <Download className="w-4 h-4" />
                <span>Download Resume</span>
              </button>
              <button
                onClick={onContactClick}
                className={`group flex-1 min-h-[44px] py-3 px-4 rounded-xl font-semibold text-xs transition-all duration-200 hover:-translate-y-0.5 active:scale-95 flex items-center justify-center gap-2 shadow-sm ${
                  darkMode ? 'bg-[#D97706] hover:bg-[#F6B73C] text-black' : 'bg-[#F47A20] hover:bg-[#e06912] text-white'
                }`}
              >
                <Send className="w-4 h-4" />
                <span>Contact Artist</span>
              </button>
            </div>
          </div>
        </motion.div>

        {/* Right Side: Professional Biography & Skill Badges */}
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="lg:col-span-7 space-y-8"
        >
          <div>
            <div className={`inline-flex items-center gap-2 text-xs font-mono uppercase tracking-widest mb-2 font-semibold ${
              darkMode ? 'text-[#D97706]' : 'text-[#F47A20]'
            }`}>
              <User className="w-3.5 h-3.5" />
              <span>Professional Biography</span>
            </div>
            <h3 className={`text-2xl sm:text-3xl font-bold font-heading leading-tight ${
              darkMode ? 'text-[#F5F7FA]' : 'text-[#151515]'
            }`}>
              3D Environment & Real-Time Unreal Engine Artist
            </h3>
          </div>

          <div className="space-y-4 text-sm sm:text-base font-sans leading-relaxed">
            <p className={`text-base sm:text-lg leading-relaxed font-medium ${
              darkMode ? 'text-[#F5F7FA]' : 'text-[#151515]'
            }`}>
              {siteSettings.bioShort}
            </p>
            <div className={`whitespace-pre-line leading-relaxed space-y-4 ${
              darkMode ? 'text-[#A9B0BB]' : 'text-[#5E6673]'
            }`}>
              {siteSettings.bioFull}
            </div>
          </div>

          {/* Skill Badges */}
          <div className={`pt-6 border-t ${darkMode ? 'border-white/10' : 'border-[#E2E8F0]'}`}>
            <span className={`block text-xs font-mono uppercase tracking-widest font-semibold mb-4 ${
              darkMode ? 'text-[#D97706]' : 'text-[#F47A20]'
            }`}>
              TECHNICAL & ARTISTIC SKILLS
            </span>
            <div className="flex flex-wrap gap-2.5">
              {[
                'Environment Art',
                'Unreal Engine 5',
                'Look Development',
                'Lighting',
                'PBR Workflow',
                'Hard Surface Modeling',
                'ArchViz',
                'Cinematics'
              ].map((skill) => (
                <div
                  key={skill}
                  className={`px-3.5 py-2 rounded-xl border text-xs font-medium transition-all flex items-center gap-2 shadow-sm ${
                    darkMode
                      ? 'bg-[#1B2129] border-white/10 hover:border-[#D97706]/60 text-[#F5F7FA]'
                      : 'bg-white border-[#E2E8F0] hover:border-[#F47A20]/60 text-[#151515]'
                  }`}
                >
                  <span className={`w-1.5 h-1.5 rounded-full ${darkMode ? 'bg-[#D97706]' : 'bg-[#F47A20]'}`} />
                  <span>{skill}</span>
                </div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>

      {/* 4. CAREER GOAL */}
      <div className={`border rounded-2xl p-8 sm:p-10 mb-16 relative overflow-hidden shadow-xl transition-colors duration-300 ${
        darkMode ? 'bg-[#1B2129]/90 border-white/10' : 'bg-white border-[#E2E8F0]'
      }`}>
        <div className="max-w-3xl space-y-4">
          <div className={`inline-flex items-center gap-2 text-xs font-medium uppercase tracking-wider ${
            darkMode ? 'text-[#D97706]' : 'text-[#F47A20]'
          }`}>
            <Briefcase className="w-4 h-4" />
            <span>Career Opportunities</span>
          </div>

          <h3 className={`text-2xl sm:text-3xl font-bold font-heading ${
            darkMode ? 'text-[#F5F7FA]' : 'text-[#151515]'
          }`}>
            Seeking Opportunities Within Professional Game Studios
          </h3>

          <p className={`text-sm font-sans leading-relaxed ${
            darkMode ? 'text-[#A9B0BB]' : 'text-[#5E6673]'
          }`}>
            {siteSettings.careerGoal}
          </p>

          <div className="pt-4 flex flex-wrap gap-2 text-xs font-sans font-medium">
            <span className={`px-3 py-1.5 rounded-lg border ${
              darkMode ? 'bg-[#0E1014] border-white/10 text-[#F5F7FA]' : 'bg-[#F5F7FA] border-[#E2E8F0] text-[#151515]'
            }`}>
              💼 Full-Time Roles
            </span>
            <span className={`px-3 py-1.5 rounded-lg border ${
              darkMode ? 'bg-[#0E1014] border-white/10 text-[#F5F7FA]' : 'bg-[#F5F7FA] border-[#E2E8F0] text-[#151515]'
            }`}>
              🎓 Studio Internships
            </span>
            <span className={`px-3 py-1.5 rounded-lg border ${
              darkMode ? 'bg-[#0E1014] border-white/10 text-[#F5F7FA]' : 'bg-[#F5F7FA] border-[#E2E8F0] text-[#151515]'
            }`}>
              ⚡ Freelance Contracts
            </span>
            <span className={`px-3 py-1.5 rounded-lg border text-[#16C784] ${
              darkMode ? 'bg-[#0E1014] border-white/10' : 'bg-[#F5F7FA] border-[#E2E8F0]'
            }`}>
              🌐 Remote / Hybrid / On-site
            </span>
          </div>
        </div>
      </div>

      {/* 5. SOCIAL LINKS */}
      <div className={`text-center pt-8 border-t ${darkMode ? 'border-white/10' : 'border-[#E2E8F0]'}`}>
        <span className={`block text-xs font-medium uppercase tracking-wider mb-4 ${
          darkMode ? 'text-[#A9B0BB]' : 'text-[#5E6673]'
        }`}>
          Official Links
        </span>

        <div className="flex flex-wrap justify-center gap-3">
          {siteSettings.socialLinks
            .filter(
              (link) =>
                link.enabled !== false &&
                link.url &&
                link.url.trim().length > 0 &&
                ALLOWED_PLATFORMS.includes(link.platform.toLowerCase().trim())
            )
            .map((link) => (
              <a
                key={link.id || link.platform}
                href={link.url.trim()}
                target="_blank"
                rel="noopener noreferrer"
                className={`px-4 py-2.5 rounded-xl border text-xs font-medium transition-all duration-200 hover:-translate-y-0.5 shadow-md flex items-center gap-2 group ${
                  darkMode
                    ? 'bg-[#1B2129] border-white/10 hover:border-[#D97706]/60 hover:text-[#F6B73C] text-[#F5F7FA]'
                    : 'bg-white border-[#E2E8F0] hover:border-[#F47A20]/60 hover:text-[#F47A20] text-[#151515]'
                }`}
              >
                <SocialIcon platform={link.platform} className={`w-4 h-4 ${
                  darkMode ? 'text-[#D97706] group-hover:text-[#F6B73C]' : 'text-[#F47A20]'
                }`} />
                <span>{link.platform}</span>
                <ArrowRight className="w-3.5 h-3.5 opacity-0 group-hover:opacity-100 group-hover:translate-x-0.5 transition-all" />
              </a>
            ))}
        </div>
      </div>
    </section>
  );
};
