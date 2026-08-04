import React, { useState } from 'react';
import { motion } from 'motion/react';
import {
  Send,
  Mail,
  Phone,
  MapPin,
  Download,
  CheckCircle2,
  Globe,
  MessageSquare,
  Linkedin,
  ExternalLink,
  AlertCircle,
  Loader2,
  Sparkles,
  UserCheck
} from 'lucide-react';
import { ContactMessage, SiteSettings } from '../types';
import { SocialIcon } from './SocialIcon';

const ALLOWED_PLATFORMS = ['instagram', 'youtube', 'artstation', 'behance'];

interface ContactSectionProps {
  siteSettings: SiteSettings;
  onAddMessage: (msg: Omit<ContactMessage, 'id' | 'createdAt' | 'read'>) => void;
  onDownloadResume: () => void;
  onShowToast: (type: 'success' | 'error' | 'info', title: string, desc?: string) => void;
  darkMode?: boolean;
}

export const ContactSection: React.FC<ContactSectionProps> = ({
  siteSettings,
  onAddMessage,
  onDownloadResume,
  onShowToast,
  darkMode = true,
}) => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    company: '',
    role: 'Recruiter / Talent Acquisition',
    message: '',
  });

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  // Email format validation helper
  const validateEmail = (email: string) => {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const newErrors: Record<string, string> = {};

    if (!formData.name.trim()) {
      newErrors.name = 'Please enter your name';
    }
    if (!formData.email.trim()) {
      newErrors.email = 'Please enter your email address';
    } else if (!validateEmail(formData.email)) {
      newErrors.email = 'Please enter a valid email address';
    }
    if (!formData.subject.trim()) {
      newErrors.subject = 'Please specify a subject';
    }
    if (!formData.message.trim()) {
      newErrors.message = 'Please write a brief message';
    } else if (formData.message.length < 10) {
      newErrors.message = 'Message must be at least 10 characters long';
    }

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      onShowToast('error', 'Validation Error', 'Please check the highlighted fields and try again.');
      return;
    }

    setErrors({});
    setIsSubmitting(true);

    // Simulate secure transmission
    setTimeout(() => {
      onAddMessage({
        name: formData.name.trim(),
        company: formData.company.trim() || 'N/A',
        email: formData.email.trim(),
        role: `${formData.role} — ${formData.subject.trim()}`,
        message: formData.message.trim(),
      });

      setIsSubmitting(false);
      setSubmitted(true);
      onShowToast('success', 'Message Sent Successfully', 'Thank you! Suraj will reply to your message shortly.');

      // Clear after submission
      setTimeout(() => {
        setSubmitted(false);
        setFormData({
          name: '',
          email: '',
          subject: '',
          company: '',
          role: 'Recruiter / Talent Acquisition',
          message: '',
        });
      }, 5000);
    }, 1200);
  };

  return (
    <section id="contact" className={`py-12 sm:py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto relative z-10 border-t transition-colors duration-300 ${
      darkMode ? 'border-white/[0.08]' : 'border-[#E2E8F0]'
    }`}>
      {/* Page Header */}
      <div className="text-center max-w-3xl mx-auto mb-10 sm:mb-16">
        <div className={`inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-medium tracking-wide mb-3 sm:mb-4 border transition-colors duration-300 ${
          darkMode
            ? 'bg-[#D97706]/10 border-[#D97706]/20 text-[#F6B73C]'
            : 'bg-[#F47A20]/10 border-[#F47A20]/20 text-[#F47A20]'
        }`}>
          <Mail className="w-3.5 h-3.5" />
          <span>Direct Contact</span>
        </div>
        <h1 className={`text-2.5xl sm:text-4xl lg:text-5xl font-bold font-heading tracking-tight transition-colors duration-300 ${
          darkMode ? 'text-[#F5F7FA]' : 'text-[#151515]'
        }`}>
          Let's Create Something Amazing Together
        </h1>
        <p className={`text-sm sm:text-sm font-sans mt-2.5 sm:mt-3 max-w-2xl mx-auto leading-relaxed transition-colors duration-300 ${
          darkMode ? 'text-[#A9B0BB]' : 'text-[#5E6673]'
        }`}>
          Interested in collaborating on game environments, discussing studio roles, or reviewing technical breakdowns? Reach out directly or send a message below.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-12 gap-8 lg:gap-10 items-stretch">
        {/* Left Column: Direct Contact Info Cards */}
        <div className="md:col-span-5 h-full">
          <div className={`border rounded-2xl p-6 sm:p-8 space-y-6 shadow-xl transition-colors duration-300 h-full flex flex-col justify-between ${
            darkMode ? 'bg-[#1B2129]/90 border-white/10' : 'bg-white border-[#E2E8F0]'
          }`}>
            <div className="space-y-6">
              <h3 className={`text-lg font-bold font-heading flex items-center gap-2 ${
                darkMode ? 'text-[#F5F7FA]' : 'text-[#151515]'
              }`}>
                <UserCheck className={`w-5 h-5 ${darkMode ? 'text-[#D97706]' : 'text-[#F47A20]'}`} />
                <span>Artist Contact Info</span>
              </h3>

              <div className="space-y-4">
                {/* Name */}
                <div className={`flex items-start gap-3 p-3.5 rounded-xl border ${
                  darkMode ? 'bg-[#0E1014] border-white/5' : 'bg-[#F5F7FA] border-[#E2E8F0]'
                }`}>
                  <div className={`w-9 h-9 rounded-lg border flex items-center justify-center shrink-0 ${
                    darkMode ? 'bg-[#161B22] border-white/10 text-[#D97706]' : 'bg-white border-[#E2E8F0] text-[#F47A20]'
                  }`}>
                    <UserCheck className="w-4 h-4" />
                  </div>
                  <div>
                    <span className={`block text-[10px] font-sans uppercase tracking-wider ${
                      darkMode ? 'text-[#A9B0BB]' : 'text-[#5E6673]'
                    }`}>Artist Name</span>
                    <span className={`block text-sm font-bold font-sans ${
                      darkMode ? 'text-[#F5F7FA]' : 'text-[#151515]'
                    }`}>
                      {siteSettings.artistName}
                    </span>
                  </div>
                </div>

                {/* Email */}
                <a
                  href={`mailto:${siteSettings.email}`}
                  className={`flex items-start justify-between p-3.5 rounded-xl border transition-colors group ${
                    darkMode
                      ? 'bg-[#0E1014] border-white/5 hover:border-[#D97706]/50'
                      : 'bg-[#F5F7FA] border-[#E2E8F0] hover:border-[#F47A20]/50'
                  }`}
                >
                  <div className="flex items-start gap-3 min-w-0">
                    <div className={`w-9 h-9 rounded-lg border flex items-center justify-center shrink-0 ${
                      darkMode ? 'bg-[#161B22] border-white/10 text-[#D97706]' : 'bg-white border-[#E2E8F0] text-[#F47A20]'
                    }`}>
                      <Mail className="w-4 h-4" />
                    </div>
                    <div className="min-w-0">
                      <span className={`block text-[10px] font-sans uppercase tracking-wider ${
                        darkMode ? 'text-[#A9B0BB]' : 'text-[#5E6673]'
                      }`}>Direct Email</span>
                      <span className={`block text-xs sm:text-sm font-semibold font-sans transition-colors break-all ${
                        darkMode ? 'text-[#F5F7FA] group-hover:text-[#F6B73C]' : 'text-[#151515] group-hover:text-[#F47A20]'
                      }`}>
                        {siteSettings.email}
                      </span>
                    </div>
                  </div>
                  <ExternalLink className={`w-4 h-4 shrink-0 mt-2 ml-2 ${
                    darkMode ? 'text-[#A9B0BB] group-hover:text-[#F6B73C]' : 'text-[#5E6673] group-hover:text-[#F47A20]'
                  }`} />
                </a>

                {/* Phone */}
                <a
                  href={`tel:${siteSettings.phone.replace(/\s+/g, '')}`}
                  className={`flex items-start justify-between p-3.5 rounded-xl border transition-colors group ${
                    darkMode
                      ? 'bg-[#0E1014] border-white/5 hover:border-[#D97706]/50'
                      : 'bg-[#F5F7FA] border-[#E2E8F0] hover:border-[#F47A20]/50'
                  }`}
                >
                  <div className="flex items-start gap-3 min-w-0">
                    <div className={`w-9 h-9 rounded-lg border flex items-center justify-center text-[#16C784] shrink-0 ${
                      darkMode ? 'bg-[#161B22] border-white/10' : 'bg-white border-[#E2E8F0]'
                    }`}>
                      <Phone className="w-4 h-4" />
                    </div>
                    <div className="min-w-0">
                      <span className={`block text-[10px] font-sans uppercase tracking-wider ${
                        darkMode ? 'text-[#A9B0BB]' : 'text-[#5E6673]'
                      }`}>Phone Number</span>
                      <span className={`block text-sm font-semibold font-sans transition-colors ${
                        darkMode ? 'text-[#F5F7FA] group-hover:text-[#16C784]' : 'text-[#151515] group-hover:text-[#16C784]'
                      }`}>
                        {siteSettings.phone}
                      </span>
                    </div>
                  </div>
                  <ExternalLink className={`w-4 h-4 shrink-0 mt-2 ml-2 ${
                    darkMode ? 'text-[#A9B0BB] group-hover:text-[#16C784]' : 'text-[#5E6673] group-hover:text-[#16C784]'
                  }`} />
                </a>

                {/* Location */}
                <div className={`flex items-start gap-3 p-3.5 rounded-xl border ${
                  darkMode ? 'bg-[#0E1014] border-white/5' : 'bg-[#F5F7FA] border-[#E2E8F0]'
                }`}>
                  <div className={`w-9 h-9 rounded-lg border flex items-center justify-center shrink-0 ${
                    darkMode ? 'bg-[#161B22] border-white/10 text-[#D97706]' : 'bg-white border-[#E2E8F0] text-[#F47A20]'
                  }`}>
                    <MapPin className="w-4 h-4" />
                  </div>
                  <div>
                    <span className={`block text-[10px] font-sans uppercase tracking-wider ${
                      darkMode ? 'text-[#A9B0BB]' : 'text-[#5E6673]'
                    }`}>Location</span>
                    <span className={`block text-sm font-bold font-sans ${
                      darkMode ? 'text-[#F5F7FA]' : 'text-[#151515]'
                    }`}>
                      {siteSettings.location}
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* Resume Action */}
            <div className="pt-4">
              <button
                onClick={onDownloadResume}
                className="group w-full py-3.5 rounded-xl bg-[#16C784] hover:bg-[#12A16A] text-white font-semibold text-xs transition-all duration-200 hover:-translate-y-0.5 active:scale-95 flex items-center justify-center gap-2 shadow-md"
              >
                <Download className="w-4 h-4" />
                <span>Download Artist Resume</span>
              </button>
            </div>
          </div>
        </div>

        {/* Right Column: Contact Form */}
        <div className={`md:col-span-7 h-full flex flex-col justify-between p-6 sm:p-8 rounded-2xl border shadow-xl relative transition-colors duration-300 ${
          darkMode ? 'bg-[#1B2129]/90 border-white/10' : 'bg-white border-[#E2E8F0]'
        }`}>
          <div>
            <h3 className={`text-xl font-bold font-heading mb-1 flex items-center gap-2 ${
              darkMode ? 'text-[#F5F7FA]' : 'text-[#151515]'
            }`}>
              <MessageSquare className={`w-5 h-5 ${darkMode ? 'text-[#D97706]' : 'text-[#F47A20]'}`} />
              <span>Send Direct Message</span>
            </h3>
            <p className={`text-xs font-sans mb-6 ${darkMode ? 'text-[#A9B0BB]' : 'text-[#5E6673]'}`}>
              Fill out the form below for hiring inquiries, project reviews, or studio opportunities.
            </p>

            {submitted ? (
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className={`py-12 px-6 text-center space-y-4 rounded-xl border ${
                  darkMode ? 'bg-[#0E1014] border-[#16C784]/40' : 'bg-[#F5F7FA] border-[#16C784]/40'
                }`}
              >
                <CheckCircle2 className="w-14 h-14 text-[#16C784] mx-auto" />
                <h4 className={`text-xl font-bold font-heading ${darkMode ? 'text-[#F5F7FA]' : 'text-[#151515]'}`}>Message Received!</h4>
                <p className={`text-xs font-sans max-w-md mx-auto leading-relaxed ${darkMode ? 'text-[#A9B0BB]' : 'text-[#5E6673]'}`}>
                  Thank you for reaching out. Suraj Hedaoo has received your message and will respond to your email ({formData.email}) promptly.
                </p>
              </motion.div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4" noValidate>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className={`block text-xs font-medium mb-1 ${
                      darkMode ? 'text-[#A9B0BB]' : 'text-[#5E6673]'
                    }`}>
                      Your Name *
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. Lead Art Director / Recruiter"
                      value={formData.name}
                      onChange={(e) => {
                        setFormData({ ...formData, name: e.target.value });
                        if (errors.name) setErrors({ ...errors, name: '' });
                      }}
                      className={`w-full border rounded-xl px-3.5 py-2.5 text-xs font-sans focus:outline-none transition-all duration-200 ${
                        darkMode
                          ? 'bg-[#0E1014] text-[#F5F7FA] placeholder-[#A9B0BB]/40 border-white/10 focus:border-[#D97706]'
                          : 'bg-[#F5F7FA] text-[#151515] placeholder-[#5E6673]/40 border-[#E2E8F0] focus:border-[#F47A20]'
                      } ${errors.name ? 'border-[#EF4444] focus:ring-1 focus:ring-[#EF4444]' : ''}`}
                    />
                    {errors.name && (
                      <span className="text-xs text-[#EF4444] font-sans mt-1 block flex items-center gap-1">
                        <AlertCircle className="w-3 h-3" /> {errors.name}
                      </span>
                    )}
                  </div>

                  <div>
                    <label className={`block text-xs font-medium mb-1 ${
                      darkMode ? 'text-[#A9B0BB]' : 'text-[#5E6673]'
                    }`}>
                      Email Address *
                    </label>
                    <input
                      type="email"
                      required
                      placeholder="name@studio.com"
                      value={formData.email}
                      onChange={(e) => {
                        setFormData({ ...formData, email: e.target.value });
                        if (errors.email) setErrors({ ...errors, email: '' });
                      }}
                      className={`w-full border rounded-xl px-3.5 py-2.5 text-xs font-sans focus:outline-none transition-all duration-200 ${
                        darkMode
                          ? 'bg-[#0E1014] text-[#F5F7FA] placeholder-[#A9B0BB]/40 border-white/10 focus:border-[#D97706]'
                          : 'bg-[#F5F7FA] text-[#151515] placeholder-[#5E6673]/40 border-[#E2E8F0] focus:border-[#F47A20]'
                      } ${errors.email ? 'border-[#EF4444] focus:ring-1 focus:ring-[#EF4444]' : ''}`}
                    />
                    {errors.email && (
                      <span className="text-xs text-[#EF4444] font-sans mt-1 block flex items-center gap-1">
                        <AlertCircle className="w-3 h-3" /> {errors.email}
                      </span>
                    )}
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className={`block text-xs font-medium mb-1 ${
                      darkMode ? 'text-[#A9B0BB]' : 'text-[#5E6673]'
                    }`}>
                      Subject / Position *
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. Junior 3D Environment Artist Role"
                      value={formData.subject}
                      onChange={(e) => {
                        setFormData({ ...formData, subject: e.target.value });
                        if (errors.subject) setErrors({ ...errors, subject: '' });
                      }}
                      className={`w-full border rounded-xl px-3.5 py-2.5 text-xs font-sans focus:outline-none transition-all duration-200 ${
                        darkMode
                          ? 'bg-[#0E1014] text-[#F5F7FA] placeholder-[#A9B0BB]/40 border-white/10 focus:border-[#D97706]'
                          : 'bg-[#F5F7FA] text-[#151515] placeholder-[#5E6673]/40 border-[#E2E8F0] focus:border-[#F47A20]'
                      } ${errors.subject ? 'border-[#EF4444] focus:ring-1 focus:ring-[#EF4444]' : ''}`}
                    />
                    {errors.subject && (
                      <span className="text-xs text-[#EF4444] font-sans mt-1 block flex items-center gap-1">
                        <AlertCircle className="w-3 h-3" /> {errors.subject}
                      </span>
                    )}
                  </div>

                  <div>
                    <label className={`block text-xs font-medium mb-1 ${
                      darkMode ? 'text-[#A9B0BB]' : 'text-[#5E6673]'
                    }`}>
                      Studio / Company
                    </label>
                    <input
                      type="text"
                      placeholder="e.g. Game Studio / CGI Agency"
                      value={formData.company}
                      onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                      className={`w-full border rounded-xl px-3.5 py-2.5 text-xs font-sans focus:outline-none transition-all duration-200 ${
                        darkMode
                          ? 'bg-[#0E1014] text-[#F5F7FA] placeholder-[#A9B0BB]/40 border-white/10 focus:border-[#D97706]'
                          : 'bg-[#F5F7FA] text-[#151515] placeholder-[#5E6673]/40 border-[#E2E8F0] focus:border-[#F47A20]'
                      }`}
                    />
                  </div>
                </div>

                <div>
                  <div className="flex justify-between items-center mb-1">
                    <label className={`block text-xs font-medium ${
                      darkMode ? 'text-[#A9B0BB]' : 'text-[#5E6673]'
                    }`}>
                      Message Details *
                    </label>
                    <span className={`text-[11px] font-sans ${
                      darkMode ? 'text-[#A9B0BB]' : 'text-[#5E6673]'
                    }`}>
                      {formData.message.length} / 1000
                    </span>
                  </div>
                  <textarea
                    rows={4}
                    required
                    maxLength={1000}
                    placeholder="Share details regarding job roles, interview schedules, or portfolio feedback..."
                    value={formData.message}
                    onChange={(e) => {
                      setFormData({ ...formData, message: e.target.value });
                      if (errors.message) setErrors({ ...errors, message: '' });
                    }}
                    className={`w-full border rounded-xl px-3.5 py-2.5 text-xs font-sans focus:outline-none transition-all duration-200 ${
                      darkMode
                        ? 'bg-[#0E1014] text-[#F5F7FA] placeholder-[#A9B0BB]/40 border-white/10 focus:border-[#D97706]'
                        : 'bg-[#F5F7FA] text-[#151515] placeholder-[#5E6673]/40 border-[#E2E8F0] focus:border-[#F47A20]'
                    } ${errors.message ? 'border-[#EF4444] focus:ring-1 focus:ring-[#EF4444]' : ''}`}
                  />
                  {errors.message && (
                    <span className="text-xs text-[#EF4444] font-sans mt-1 block flex items-center gap-1">
                      <AlertCircle className="w-3 h-3" /> {errors.message}
                    </span>
                  )}
                </div>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className={`group w-full py-3.5 rounded-xl font-semibold text-xs transition-all duration-200 hover:-translate-y-0.5 active:scale-95 shadow-md flex items-center justify-center gap-2 disabled:opacity-50 ${
                    darkMode
                      ? 'bg-[#D97706] hover:bg-[#F6B73C] text-black'
                      : 'bg-[#F47A20] hover:bg-[#e06912] text-white'
                  }`}
                >
                  {isSubmitting ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin" />
                      <span>Transmitting Message...</span>
                    </>
                  ) : (
                    <>
                      <Send className="w-4 h-4" />
                      <span>Send Message to Suraj</span>
                    </>
                  )}
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};
