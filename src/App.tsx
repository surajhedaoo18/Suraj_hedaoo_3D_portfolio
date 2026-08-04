import React, { useState, useEffect } from 'react';
import { INITIAL_PROJECTS, DEFAULT_CATEGORIES, DEFAULT_SITE_SETTINGS } from './data/portfolioData';
import { Project, ContactMessage, UserState, CategoryItem, SiteSettings } from './types';

// Components
import { Preloader } from './components/Preloader';
import { CinematicBackground } from './components/CinematicBackground';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { FeaturedPortfolio } from './components/FeaturedPortfolio';
import { ProjectDetailView } from './components/ProjectDetailView';
import { AboutSection } from './components/AboutSection';
import { ContactSection } from './components/ContactSection';
import { CMSDashboard } from './components/CMSDashboard';
import { LoginModal } from './components/LoginModal';
import { Footer } from './components/Footer';
import { ToastContainer, ToastMessage } from './components/Toast';
import {
  getSiteSettingsFromFirestore,
  saveSiteSettingsToFirestore,
  subscribeToSiteSettings,
  getCategoriesFromFirestore,
  saveCategoriesToFirestore,
  subscribeToCategories,
  getProjectsFromFirestore,
  saveProjectToFirestore,
  deleteProjectFromFirestore,
  subscribeToProjects,
  saveContactMessageToFirestore,
  deleteContactMessageFromFirestore,
  markContactMessageReadInFirestore,
  subscribeToContactMessages,
  ensureMinimalSiteSettingsExist,
  subscribeToAuth,
  logOutFirebase
} from './services/firebase';

export default function App() {
  const [activeSection, setActiveSection] = useState('home');
  const [viewingProject, setViewingProject] = useState<Project | null>(null);
  const [isDataLoading, setIsDataLoading] = useState(true);

  // Dark/Light Theme state (defaulting to dark mode)
  const [darkMode, setDarkMode] = useState<boolean>(() => {
    const saved = localStorage.getItem('suraj_theme_mode');
    if (saved !== null) {
      return saved === 'dark';
    }
    return true;
  });

  // Site Settings (Artist info, bio, resume, social links)
  const [siteSettings, setSiteSettings] = useState<SiteSettings>(() => {
    const saved = localStorage.getItem('suraj_site_settings');
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch (e) {
        console.error('Failed to parse saved site settings', e);
      }
    }
    return DEFAULT_SITE_SETTINGS;
  });

  // Toasts state
  const [toasts, setToasts] = useState<ToastMessage[]>([]);

  const addToast = (type: 'success' | 'error' | 'info', title: string, description?: string) => {
    const id = `toast-${Date.now()}-${Math.random().toString(36).substring(2, 6)}`;
    setToasts((prev) => [...prev, { id, type, title, description }]);
    setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, 4500);
  };

  const dismissToast = (id: string) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  };

  // Load initial projects (starts empty, populated from Firestore)
  const [projects, setProjects] = useState<Project[]>([]);

  // Load dynamic categories (starts empty, populated from Firestore)
  const [categories, setCategories] = useState<CategoryItem[]>([]);


  // Recruiter messages state
  const [messages, setMessages] = useState<ContactMessage[]>(() => {
    const saved = localStorage.getItem('suraj_portfolio_messages');
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch (e) {
        console.error('Failed to parse saved messages', e);
      }
    }
    return [];
  });

  // User auth state
  const [userState, setUserState] = useState<UserState>(() => {
    const saved = localStorage.getItem('suraj_user_state');
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch (e) {
        // ignore
      }
    }
    return { isLoggedIn: false, username: '', role: 'guest' };
  });

  const [loginModalOpen, setLoginModalOpen] = useState(false);

  // Sync state changes to localStorage
  useEffect(() => {
    localStorage.setItem('suraj_theme_mode', darkMode ? 'dark' : 'light');
    if (darkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [darkMode]);

  // Load and subscribe to siteSettings, categories, projects, contact messages, and auth state from Firebase
  useEffect(() => {
    let isMounted = true;

    // Fetch siteSettings (creating if missing) and current categories/projects from Firestore
    ensureMinimalSiteSettingsExist(DEFAULT_SITE_SETTINGS)
      .then(({ siteSettings: remoteSettings, categories: remoteCats, projects: remoteProjs }) => {
        if (!isMounted) return;
        if (remoteSettings) setSiteSettings(remoteSettings);
        setCategories(remoteCats || []);
        setProjects(remoteProjs || []);
        setIsDataLoading(false);
      })
      .catch((err) => {
        console.warn('Firestore initialization fallback:', err);
        if (isMounted) setIsDataLoading(false);
      });

    // Realtime subscriptions
    const unsubSettings = subscribeToSiteSettings((updatedRemote) => {
      if (updatedRemote) {
        setSiteSettings((prev) => ({ ...prev, ...updatedRemote }));
      }
    });

    const unsubCategories = subscribeToCategories((updatedCats) => {
      if (updatedCats) {
        setCategories(updatedCats);
      }
    });

    const unsubProjects = subscribeToProjects((updatedProjs) => {
      if (updatedProjs) {
        setProjects(updatedProjs);
      }
    });

    const unsubMessages = subscribeToContactMessages((remoteMsgs) => {
      if (remoteMsgs) {
        setMessages((prev) => {
          const map = new Map<string, ContactMessage>();
          prev.forEach((m) => map.set(m.id, m));
          remoteMsgs.forEach((m) => map.set(m.id, m));
          return Array.from(map.values());
        });
      }
    });

    const unsubAuth = subscribeToAuth((user) => {
      if (user) {
        setUserState({
          isLoggedIn: true,
          username: user.displayName || user.email || 'Admin',
          role: 'admin',
        });
      }
    });

    return () => {
      isMounted = false;
      if (unsubSettings) unsubSettings();
      if (unsubCategories) unsubCategories();
      if (unsubProjects) unsubProjects();
      if (unsubMessages) unsubMessages();
      if (unsubAuth) unsubAuth();
    };
  }, []);

  // Handlers
  const handleToggleTheme = () => {
    setDarkMode((prev) => !prev);
    addToast('info', `Switched to ${!darkMode ? 'Dark' : 'Light'} Mode`);
  };

  const handleDownloadResume = () => {
    if (siteSettings.resumeUrl && siteSettings.resumeUrl.trim().length > 5) {
      window.open(siteSettings.resumeUrl, '_blank', 'noopener,noreferrer');
      addToast('success', 'Resume Opened', 'Opening resume document in a new tab.');
      return;
    }

    // Download text fallback representation
    const textContent = siteSettings.resumeContentText || `SURAJ HEDAOO\n3D Environment & Unreal Engine Artist`;
    const blob = new Blob([textContent], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = siteSettings.resumeFileName || 'Suraj_Hedaoo_3D_Artist_Resume.txt';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);

    addToast('success', 'Resume Downloaded', `Downloaded ${siteSettings.resumeFileName || 'Artist Resume'}`);
  };

  const handleAddProject = async (newProj: Project): Promise<boolean> => {
    const success = await saveProjectToFirestore(newProj);
    if (success) {
      addToast('success', 'Project Saved Successfully', `"${newProj.title}" is permanently stored in Cloud Firestore.`);
      return true;
    } else {
      addToast('error', 'Firestore Save Failed', 'Could not save project to Cloud Firestore. Please try again.');
      return false;
    }
  };

  const handleUpdateProject = async (updatedProj: Project): Promise<boolean> => {
    const success = await saveProjectToFirestore(updatedProj);
    if (success) {
      if (viewingProject && viewingProject.id === updatedProj.id) {
        setViewingProject(updatedProj);
      }
      addToast('success', 'Project Saved Successfully', `"${updatedProj.title}" changes saved to Cloud Firestore.`);
      return true;
    } else {
      addToast('error', 'Firestore Save Failed', 'Could not sync project updates to Cloud Firestore.');
      return false;
    }
  };

  const handleToggleFeatured = async (id: string) => {
    const target = projects.find((p) => p.id === id);
    if (!target) return;
    const updated = { ...target, featured: !target.featured };
    await saveProjectToFirestore(updated);
  };

  const handleDeleteProject = async (id: string): Promise<boolean> => {
    const success = await deleteProjectFromFirestore(id);
    if (success) {
      if (viewingProject && viewingProject.id === id) {
        setViewingProject(null);
      }
      addToast('info', 'Project Deleted Permanently', 'Project document removed from Cloud Firestore.');
      return true;
    } else {
      addToast('error', 'Firestore Delete Failed', 'Could not delete project from Cloud Firestore.');
      return false;
    }
  };

  const handleSaveCategories = async (newCategories: CategoryItem[]) => {
    setCategories(newCategories);
    addToast('success', 'Categories Saved', 'Updated dynamic category list.');
    const success = await saveCategoriesToFirestore(newCategories);
    if (!success) {
      addToast('error', 'Firestore Save Failed', 'Could not sync categories to Cloud Firestore.');
    }
  };

  const handleSaveSettings = async (newSettings: SiteSettings) => {
    setSiteSettings(newSettings);
    localStorage.setItem('suraj_site_settings', JSON.stringify(newSettings));
    const success = await saveSiteSettingsToFirestore(newSettings);
    if (!success) {
      addToast('error', 'Firestore Save Failed', 'Could not sync settings to Cloud Firestore.');
    }
  };

  const handleAddMessage = async (data: Omit<ContactMessage, 'id' | 'createdAt' | 'read'>) => {
    const newMsg: ContactMessage = {
      ...data,
      id: `msg-${Date.now()}`,
      createdAt: new Date().toLocaleDateString('en-US', {
        month: 'long',
        day: '2-digit',
        year: 'numeric',
      }),
      read: false,
    };
    setMessages((prev) => [newMsg, ...prev]);
    const success = await saveContactMessageToFirestore(newMsg);
    if (!success) {
      addToast('error', 'Message Send Failed', 'Could not send contact message to Cloud Firestore.');
    }
  };

  const handleMarkMessageRead = async (id: string) => {
    setMessages((prev) =>
      prev.map((m) => (m.id === id ? { ...m, read: true } : m))
    );
    await markContactMessageReadInFirestore(id, true);
  };

  const handleDeleteMessage = async (id: string) => {
    setMessages((prev) => prev.filter((m) => m.id !== id));
    await deleteContactMessageFromFirestore(id);
  };

  const handleLoginSuccess = (username: string) => {
    setUserState({
      isLoggedIn: true,
      username,
      role: 'admin',
    });
    setActiveSection('cms');
    setViewingProject(null);
    addToast('success', 'Admin Authenticated', 'Welcome back, Suraj!');
  };

  const handleLogout = async () => {
    setUserState({
      isLoggedIn: false,
      username: '',
      role: 'guest',
    });
    await logOutFirebase();
    if (activeSection === 'cms') {
      setActiveSection('home');
    }
    addToast('info', 'Logged Out', 'Returned to guest portfolio view.');
  };

  const scrollToPortfolio = () => {
    setViewingProject(null);
    setActiveSection('portfolio');
    const el = document.getElementById('portfolio');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  const scrollToContact = () => {
    setViewingProject(null);
    setActiveSection('contact');
    const el = document.getElementById('contact');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  const handleSelectProject = (project: Project) => {
    setViewingProject(project);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Dynamically update favicon and document title
  useEffect(() => {
    if (siteSettings?.logoUrl) {
      let link: HTMLLinkElement | null = document.querySelector("link[rel*='icon']");
      if (!link) {
        link = document.createElement('link');
        link.type = 'image/x-icon';
        link.rel = 'shortcut icon';
        document.getElementsByTagName('head')[0].appendChild(link);
      }
      link.href = siteSettings.logoUrl;
    }
    document.title = `${siteSettings.artistName} — ${siteSettings.professionalTitle}`;
  }, [siteSettings]);

  if (isDataLoading) {
    return (
      <div className="fixed inset-0 bg-[#0E1014] z-[99999] flex flex-col items-center justify-center gap-4 text-white font-mono select-none">
        <div className="w-12 h-12 border-4 border-[#D97706] border-t-transparent rounded-full animate-spin shadow-[0_0_25px_rgba(217,119,6,0.6)]"></div>
        <div className="text-center">
          <p className="text-sm font-bold uppercase tracking-widest text-[#F5F7FA]">Connecting to Cloud Firestore...</p>
          <p className="text-xs text-[#A9B0BB] mt-1 font-mono">Loading portfolio projects & settings</p>
        </div>
      </div>
    );
  }

  return (
    <div
      className={`min-h-screen relative transition-colors duration-300 selection:bg-[#D97706] selection:text-black ${
        darkMode ? 'bg-[#0E1014] text-[#F5F7FA]' : 'bg-[#F8FAFC] text-slate-900'
      }`}
    >
      {/* AAA Preloader */}
      <Preloader siteSettings={siteSettings} />

      {/* Atmospheric Canvas Background (Dark Mode only) */}
      {darkMode && <CinematicBackground />}

      {/* Fixed Navigation */}
      <Navbar
        activeSection={viewingProject ? 'portfolio' : activeSection}
        setActiveSection={(sec) => {
          setViewingProject(null);
          setActiveSection(sec);
        }}
        userState={userState}
        siteSettings={siteSettings}
        onOpenLogin={() => setLoginModalOpen(true)}
        onLogout={handleLogout}
        darkMode={darkMode}
        onToggleTheme={handleToggleTheme}
      />

      {/* Main Content Area */}
      <main>
        {viewingProject ? (
          <ProjectDetailView
            project={viewingProject}
            allProjects={projects}
            onBack={() => setViewingProject(null)}
            onSelectProject={handleSelectProject}
            darkMode={darkMode}
          />
        ) : activeSection === 'cms' && userState.isLoggedIn ? (
          <CMSDashboard
            projects={projects}
            categories={categories}
            messages={messages}
            siteSettings={siteSettings}
            userState={userState}
            onAddProject={handleAddProject}
            onUpdateProject={handleUpdateProject}
            onToggleFeatured={handleToggleFeatured}
            onDeleteProject={handleDeleteProject}
            onSaveCategories={handleSaveCategories}
            onMarkMessageRead={handleMarkMessageRead}
            onDeleteMessage={handleDeleteMessage}
            onSaveSettings={handleSaveSettings}
            onShowToast={addToast}
          />
        ) : (
          <>
            {/* Hero Section */}
            <Hero
              onViewPortfolio={scrollToPortfolio}
              onContactClick={scrollToContact}
              darkMode={darkMode}
            />

            {/* Featured Portfolio Gallery */}
            <FeaturedPortfolio
              projects={projects}
              categories={categories}
              onSelectProject={handleSelectProject}
              darkMode={darkMode}
            />

            {/* About Artist Section */}
            <AboutSection
              siteSettings={siteSettings}
              onContactClick={scrollToContact}
              onDownloadResume={handleDownloadResume}
              darkMode={darkMode}
            />

            {/* Recruiter Contact Section */}
            <ContactSection
              siteSettings={siteSettings}
              onAddMessage={handleAddMessage}
              onDownloadResume={handleDownloadResume}
              onShowToast={addToast}
              darkMode={darkMode}
            />
          </>
        )}
      </main>

      {/* Minimal Footer */}
      <Footer
        siteSettings={siteSettings}
        darkMode={darkMode}
        onNavClick={(id) => {
          setViewingProject(null);
          setActiveSection(id);
          const el = document.getElementById(id);
          if (el) el.scrollIntoView({ behavior: 'smooth' });
        }}
      />

      {/* Authentication Modal */}
      <LoginModal
        isOpen={loginModalOpen}
        siteSettings={siteSettings}
        onClose={() => setLoginModalOpen(false)}
        onLoginSuccess={handleLoginSuccess}
      />

      {/* Toast Notification Manager */}
      <ToastContainer toasts={toasts} onDismiss={dismissToast} />
    </div>
  );
}
