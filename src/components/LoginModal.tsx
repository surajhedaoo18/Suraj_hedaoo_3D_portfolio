import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, Lock, Shield, Key } from 'lucide-react';
import { SiteSettings } from '../types';
import { Logo } from './Logo';
import { signInWithGoogle, ensureFirebaseAuth } from '../services/firebase';

interface LoginModalProps {
  isOpen: boolean;
  siteSettings?: SiteSettings;
  onClose: () => void;
  onLoginSuccess: (username: string) => void;
}

export const LoginModal: React.FC<LoginModalProps> = ({ isOpen, siteSettings, onClose, onLoginSuccess }) => {
  const [username, setUsername] = useState('suraj.hedaoo');
  const [password, setPassword] = useState('••••••••');
  const [error, setError] = useState('');
  const [isGoogleLoading, setIsGoogleLoading] = useState(false);

  if (!isOpen) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    await ensureFirebaseAuth();
    onLoginSuccess(username || 'Suraj Hedaoo');
    onClose();
  };

  const handleDemoLogin = async () => {
    await ensureFirebaseAuth();
    onLoginSuccess('Suraj Hedaoo (Admin)');
    onClose();
  };

  const handleGoogleSignIn = async () => {
    try {
      setIsGoogleLoading(true);
      setError('');
      const user = await signInWithGoogle();
      if (user) {
        onLoginSuccess(user.displayName || user.email || 'Admin User');
        onClose();
      }
    } catch (err: any) {
      console.error('Google Auth Error:', err);
      setError('Google Sign-In cancelled or failed.');
    } finally {
      setIsGoogleLoading(false);
    }
  };

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-[9990] flex items-center justify-center p-4">
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 bg-[#060709]/85 backdrop-blur-md"
        />

        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 15 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 15 }}
          className="relative w-full max-w-md bg-[#161B22] border border-white/10 rounded-2xl p-6 shadow-2xl z-10"
        >
          <div className="flex items-center justify-between mb-6 border-b border-white/10 pb-4">
            <Logo siteSettings={siteSettings} size="sm" darkMode={true} />
            <button
              onClick={onClose}
              className="p-1.5 text-[#A9B0BB] hover:text-white rounded-lg transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-xs font-medium text-[#A9B0BB] mb-1">
                Username or Email
              </label>
              <input
                type="text"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                className="w-full bg-[#0E1014] border border-white/10 rounded-xl px-3.5 py-2.5 text-xs font-sans text-[#F5F7FA] focus:outline-none focus:border-[#D97706] focus:ring-1 focus:ring-[#D97706]/30 transition-all"
              />
            </div>

            <div>
              <label className="block text-xs font-medium text-[#A9B0BB] mb-1">
                Password
              </label>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full bg-[#0E1014] border border-white/10 rounded-xl px-3.5 py-2.5 text-xs font-sans text-[#F5F7FA] focus:outline-none focus:border-[#D97706] focus:ring-1 focus:ring-[#D97706]/30 transition-all"
              />
            </div>

            {error && (
              <div className="p-2.5 rounded-xl bg-[#EF4444]/10 border border-[#EF4444]/30 text-[#EF4444] text-xs font-sans text-center">
                {error}
              </div>
            )}

            <button
              type="submit"
              className="w-full py-2.5 rounded-xl bg-[#D97706] hover:bg-[#F6B73C] text-black font-semibold text-xs transition-all shadow-md"
            >
              Sign In to Dashboard
            </button>

            <button
              type="button"
              onClick={handleGoogleSignIn}
              disabled={isGoogleLoading}
              className="w-full py-2.5 rounded-xl bg-[#4285F4] hover:bg-[#3367D6] text-white font-semibold text-xs transition-all flex items-center justify-center gap-2 shadow-sm disabled:opacity-50"
            >
              <svg className="w-4 h-4 bg-white rounded-full p-0.5" viewBox="0 0 24 24">
                <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" />
                <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" />
                <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l2.85-2.22.81-.63z" />
                <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.52 6.16-4.52z" />
              </svg>
              <span>{isGoogleLoading ? 'Connecting Google Auth...' : 'Sign In with Google (Firebase)'}</span>
            </button>

            <div className="relative my-4 text-center">
              <div className="absolute inset-0 flex items-center">
                <div className="w-full border-t border-white/10" />
              </div>
              <span className="relative px-2 bg-[#161B22] text-xs font-sans text-[#A9B0BB]">
                Recruiter Demo Access
              </span>
            </div>

            <button
              type="button"
              onClick={handleDemoLogin}
              className="w-full py-2.5 rounded-xl bg-[#1B2129] hover:bg-[#222933] border border-white/10 text-[#F5F7FA] font-semibold text-xs transition-all flex items-center justify-center gap-2 shadow-sm"
            >
              <Key className="w-4 h-4 text-[#D97706]" />
              <span>One-Click Demo Admin Login</span>
            </button>
          </form>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
