import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Shield, Lock, Menu, X, Sun, Moon, Send, ChevronRight, LogOut } from 'lucide-react';
import { UserState, SiteSettings } from '../types';
import { Logo } from './Logo';

interface NavbarProps {
  activeSection: string;
  setActiveSection: (section: string) => void;
  userState: UserState;
  siteSettings?: SiteSettings;
  onOpenLogin: () => void;
  onLogout: () => void;
  darkMode: boolean;
  onToggleTheme: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  activeSection,
  setActiveSection,
  userState,
  siteSettings,
  onOpenLogin,
  onLogout,
  darkMode,
  onToggleTheme,
}) => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 30);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Prevent background scrolling when mobile menu is open
  useEffect(() => {
    if (mobileMenuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileMenuOpen]);

  const navItems = [
    { id: 'home', label: 'Home' },
    { id: 'portfolio', label: 'Portfolio' },
    { id: 'about', label: 'About' },
    { id: 'contact', label: 'Contact' },
  ];

  const handleNavClick = (id: string) => {
    setActiveSection(id);
    setMobileMenuOpen(false);
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? darkMode
            ? 'bg-[#0E1014]/90 backdrop-blur-md border-b border-white/[0.08] shadow-2xl py-2.5 sm:py-3.5'
            : 'bg-white/95 backdrop-blur-md border-b border-[#E2E8F0] shadow-md py-2.5 sm:py-3.5'
          : 'bg-transparent py-3 sm:py-5'
      }`}
    >
      <div className="max-w-7xl mx-auto px-3.5 sm:px-6 lg:px-8 flex items-center justify-between">
        {/* Brand Logo */}
        <button
          onClick={() => handleNavClick('home')}
          className="group focus:outline-none"
        >
          <Logo siteSettings={siteSettings} size="md" darkMode={darkMode} showText={false} />
        </button>

        {/* Desktop Navigation Links */}
        <nav className="hidden md:flex items-center space-x-8 lg:space-x-10">
          {navItems.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <button
                key={item.id}
                onClick={() => handleNavClick(item.id)}
                className={`relative pb-1 text-[10px] font-medium uppercase tracking-[0.2em] transition-all duration-200 hover:-translate-y-0.5 ${
                  isActive
                    ? darkMode
                      ? 'text-[#D97706] font-bold border-b-2 border-[#D97706]'
                      : 'text-[#F47A20] font-bold border-b-2 border-[#F47A20]'
                    : darkMode
                    ? 'text-[#A9B0BB] hover:text-[#F6B73C]'
                    : 'text-[#151515] hover:text-[#F47A20]'
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </nav>

        {/* Right Actions: Theme Toggle / CMS / Login / Hire */}
        <div className="hidden md:flex items-center space-x-3">
          {/* Theme Toggle Button */}
          <button
            onClick={onToggleTheme}
            className={`p-2 rounded-lg border transition-all duration-200 hover:-translate-y-0.5 active:scale-95 ${
              darkMode
                ? 'bg-[#1B2129] border-white/10 text-[#F6B73C] hover:bg-white/10'
                : 'bg-[#F5F7FA] border-[#E2E8F0] text-[#151515] hover:bg-slate-200'
            }`}
            title={darkMode ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
            aria-label="Toggle Dark/Light Theme"
          >
            {darkMode ? <Sun className="w-4 h-4 text-[#F6B73C]" /> : <Moon className="w-4 h-4 text-[#151515]" />}
          </button>

          {userState.isLoggedIn ? (
            <div className="flex items-center gap-2">
              <button
                onClick={() => handleNavClick('cms')}
                className={`flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-medium font-mono border transition-all duration-200 hover:-translate-y-0.5 active:scale-95 ${
                  activeSection === 'cms'
                    ? darkMode
                      ? 'bg-[#D97706] text-black border-[#D97706]'
                      : 'bg-[#F47A20] text-white border-[#F47A20]'
                    : darkMode
                    ? 'bg-[#1B2129] text-[#F5F7FA] border-white/10 hover:border-[#D97706]/50'
                    : 'bg-white text-[#151515] border-[#E2E8F0] hover:border-[#F47A20]'
                }`}
              >
                <Shield className="w-3.5 h-3.5" />
                <span>CMS Dashboard</span>
              </button>
              <button
                onClick={onLogout}
                className="px-2.5 py-1.5 text-xs text-[#A9B0BB] hover:text-red-400 transition-all duration-200 hover:scale-110 active:scale-95"
                title="Logout"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          ) : (
            <button
              onClick={onOpenLogin}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-mono transition-all duration-200 hover:-translate-y-0.5 active:scale-95 ${
                darkMode
                  ? 'text-[#A9B0BB] hover:text-[#F5F7FA] hover:bg-white/5 border border-transparent hover:border-white/10'
                  : 'text-[#5E6673] hover:text-[#151515] hover:bg-slate-100 border border-transparent hover:border-[#E2E8F0]'
              }`}
            >
              <Lock className={`w-3.5 h-3.5 ${darkMode ? 'text-[#D97706]' : 'text-[#F47A20]'}`} />
              <span>Login</span>
            </button>
          )}

          <a
            href="#contact"
            onClick={(e) => {
              e.preventDefault();
              handleNavClick('contact');
            }}
            className={`inline-flex items-center justify-center px-4 py-2 text-xs font-semibold rounded-lg transition-all duration-200 hover:-translate-y-0.5 active:scale-95 shadow-md hover:shadow-lg ${
              darkMode
                ? 'bg-[#D97706] hover:bg-[#F6B73C] text-black'
                : 'bg-[#F47A20] hover:bg-[#e06912] text-white'
            }`}
          >
            <span>Hire Me</span>
          </a>
        </div>

        {/* Mobile Menu Controls */}
        <div className="md:hidden flex items-center gap-2">
          <button
            onClick={onToggleTheme}
            className={`p-2.5 rounded-xl border transition-all active:scale-95 ${
              darkMode
                ? 'bg-[#1B2129] border-white/10 text-[#F6B73C]'
                : 'bg-slate-100 border-slate-300 text-slate-800'
            }`}
            aria-label="Toggle Theme"
          >
            {darkMode ? <Sun className="w-4 h-4 text-[#F6B73C]" /> : <Moon className="w-4 h-4" />}
          </button>

          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className={`p-2.5 rounded-xl border focus:outline-none active:scale-95 transition-all ${
              darkMode
                ? 'bg-[#1B2129] border-white/10 text-[#F5F7FA]'
                : 'bg-slate-100 border-slate-300 text-slate-900'
            }`}
            aria-label="Toggle navigation menu"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Backdrop & Navigation Overlay Drawer */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <>
            {/* Backdrop to close menu when clicking outside */}
            <motion.div
              key="mobile-backdrop"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              onClick={() => setMobileMenuOpen(false)}
              className="md:hidden fixed inset-0 z-40 bg-black/60 backdrop-blur-sm"
            />

            {/* Premium Mobile Menu Panel */}
            <motion.div
              key="mobile-panel"
              initial={{ opacity: 0, y: -10, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -10, scale: 0.98 }}
              transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
              className={`md:hidden absolute top-full left-3 right-3 z-50 mt-2 p-4 sm:p-5 rounded-2xl border shadow-2xl overflow-hidden backdrop-blur-2xl ${
                darkMode
                  ? 'bg-[#11141A]/95 border-white/15 text-[#F5F7FA] shadow-[0_20px_50px_rgba(0,0,0,0.8)]'
                  : 'bg-white/98 border-slate-200 text-slate-900 shadow-2xl'
              }`}
            >
              {/* Menu Items List */}
              <div className="flex flex-col space-y-2">
                {navItems.map((item) => {
                  const isActive = activeSection === item.id;
                  return (
                    <button
                      key={item.id}
                      onClick={() => handleNavClick(item.id)}
                      className={`w-full min-h-[48px] px-4 py-3 rounded-xl text-xs font-mono font-semibold tracking-widest uppercase transition-all flex items-center justify-between active:scale-[0.98] ${
                        isActive
                          ? darkMode
                            ? 'bg-[#D97706] text-black font-extrabold shadow-lg shadow-[#D97706]/20'
                            : 'bg-[#F47A20] text-white font-extrabold shadow-lg shadow-[#F47A20]/20'
                          : darkMode
                          ? 'text-[#A9B0BB] hover:text-[#F5F7FA] hover:bg-white/5 active:bg-white/10'
                          : 'text-slate-700 hover:text-slate-900 hover:bg-slate-100 active:bg-slate-200'
                      }`}
                    >
                      <span>{item.label}</span>
                      <ChevronRight
                        className={`w-4 h-4 transition-transform ${
                          isActive ? 'rotate-90 text-black' : 'opacity-40'
                        }`}
                      />
                    </button>
                  );
                })}

                {/* Hire Me CTA Button in Mobile Menu */}
                <button
                  onClick={() => handleNavClick('contact')}
                  className={`w-full min-h-[48px] mt-2 px-4 py-3 rounded-xl text-xs font-bold font-sans tracking-wider uppercase transition-all flex items-center justify-center gap-2 active:scale-[0.98] shadow-lg ${
                    darkMode
                      ? 'bg-[#D97706] text-black hover:bg-[#F6B73C] shadow-[#D97706]/20'
                      : 'bg-[#F47A20] text-white hover:bg-[#e06912] shadow-[#F47A20]/20'
                  }`}
                >
                  <Send className="w-3.5 h-3.5" />
                  <span>Hire Me</span>
                </button>
              </div>

              {/* CMS Dashboard / Admin Section */}
              <div className="mt-4 pt-3.5 border-t border-white/10">
                {userState.isLoggedIn ? (
                  <div className="flex flex-col space-y-2">
                    <button
                      onClick={() => handleNavClick('cms')}
                      className="w-full min-h-[48px] px-4 py-3 rounded-xl text-xs font-mono font-bold border transition-all flex items-center justify-center gap-2 bg-[#D97706] text-black border-[#D97706] active:scale-[0.98] shadow-md"
                    >
                      <Shield className="w-4 h-4" />
                      <span>CMS Dashboard</span>
                    </button>
                    <button
                      onClick={() => {
                        setMobileMenuOpen(false);
                        onLogout();
                      }}
                      className="w-full min-h-[40px] px-4 py-2 text-xs font-mono text-[#A9B0BB] hover:text-red-400 flex items-center justify-center gap-2 active:scale-[0.98]"
                    >
                      <LogOut className="w-3.5 h-3.5" />
                      <span>Logout</span>
                    </button>
                  </div>
                ) : (
                  <button
                    onClick={() => {
                      setMobileMenuOpen(false);
                      onOpenLogin();
                    }}
                    className={`w-full min-h-[44px] px-4 py-2.5 rounded-xl text-xs font-mono border transition-all flex items-center justify-center gap-2 active:scale-[0.98] ${
                      darkMode
                        ? 'text-[#A9B0BB] hover:text-[#F5F7FA] bg-[#1B2129]/80 border-white/10 hover:border-white/20'
                        : 'text-slate-700 hover:text-slate-900 bg-slate-100 border-slate-200'
                    }`}
                  >
                    <Lock className={`w-3.5 h-3.5 ${darkMode ? 'text-[#D97706]' : 'text-[#F47A20]'}`} />
                    <span>Login / Admin CMS</span>
                  </button>
                )}
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </header>
  );
};
