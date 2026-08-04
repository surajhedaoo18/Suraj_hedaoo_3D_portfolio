import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Logo } from './Logo';
import { SocialIcon } from './SocialIcon';
import { ProjectEditorModal } from './ProjectEditorModal';
import {
  Shield,
  Plus,
  Trash2,
  Star,
  Mail,
  Check,
  Layers,
  Eye,
  RefreshCw,
  X,
  Edit2,
  Copy,
  Tag,
  FolderPlus,
  Tv,
  Image as ImageIcon,
  Video,
  Search,
  ArrowUp,
  ArrowDown,
  Settings,
  FileText,
  Globe,
  User,
  Save,
  Download,
  Sparkles,
  Upload,
  AlertTriangle,
  CheckCircle,
  Lock,
  Camera,
  Palette
} from 'lucide-react';
import { Project, ContactMessage, CategoryItem, ProjectMediaItem, SiteSettings, SocialLink, UserState } from '../types';

interface CMSDashboardProps {
  projects: Project[];
  categories: CategoryItem[];
  messages: ContactMessage[];
  siteSettings: SiteSettings;
  userState?: UserState;
  onAddProject: (project: Project) => void;
  onUpdateProject: (project: Project) => void;
  onToggleFeatured: (id: string) => void;
  onDeleteProject: (id: string) => void;
  onSaveCategories: (categories: CategoryItem[]) => void;
  onMarkMessageRead: (id: string) => void;
  onDeleteMessage: (id: string) => void;
  onSaveSettings: (settings: SiteSettings) => void;
  onShowToast: (type: 'success' | 'error' | 'info', title: string, desc?: string) => void;
}

export const CMSDashboard: React.FC<CMSDashboardProps> = ({
  projects,
  categories,
  messages,
  siteSettings,
  userState,
  onAddProject,
  onUpdateProject,
  onToggleFeatured,
  onDeleteProject,
  onSaveCategories,
  onMarkMessageRead,
  onDeleteMessage,
  onSaveSettings,
  onShowToast,
}) => {
  const [activeTab, setActiveTab] = useState<'projects' | 'categories' | 'messages' | 'settings' | 'branding'>('projects');
  const [showProjectModal, setShowProjectModal] = useState(false);
  const [editingProject, setEditingProject] = useState<Project | null>(null);
  const [cmsSearch, setCmsSearch] = useState('');

  // Branding & Assets Form State
  const [brandingLogoUrl, setBrandingLogoUrl] = useState(siteSettings.logoUrl || '');
  const [brandingLogoAlt, setBrandingLogoAlt] = useState(siteSettings.logoAltText || `${siteSettings.artistName} Logo`);

  const [brandingPhotoUrl, setBrandingPhotoUrl] = useState(siteSettings.artistPhotoUrl || '');
  const [brandingPhotoAlt, setBrandingPhotoAlt] = useState(siteSettings.photoAltText || `${siteSettings.artistName} Portrait`);

  const [brandingResumeUrl, setBrandingResumeUrl] = useState(siteSettings.resumeUrl || '');
  const [brandingResumeFileName, setBrandingResumeFileName] = useState(siteSettings.resumeFileName || 'Suraj_Hedaoo_3D_Artist_Resume.pdf');

  // Extract helper for the 4 allowed social platforms
  const getSocialUrl = (platformName: string) => {
    const item = siteSettings.socialLinks?.find(
      (s) => s.platform.toLowerCase().trim() === platformName.toLowerCase().trim()
    );
    return item ? item.url : '';
  };

  const [brandingInstagram, setBrandingInstagram] = useState(getSocialUrl('Instagram') || 'https://www.instagram.com/surajhedaoo.art');
  const [brandingYoutube, setBrandingYoutube] = useState(getSocialUrl('YouTube') || 'https://www.youtube.com/@surajhedaoo3d');
  const [brandingArtstation, setBrandingArtstation] = useState(getSocialUrl('ArtStation') || 'https://www.artstation.com');
  const [brandingBehance, setBrandingBehance] = useState(getSocialUrl('Behance') || 'https://www.behance.net/surajhedaoo');

  const [brandingSaving, setBrandingSaving] = useState<string | null>(null);
  const [deleteConfirmModal, setDeleteConfirmModal] = useState<{
    isOpen: boolean;
    type: 'logo' | 'photo' | 'resume' | null;
  }>({ isOpen: false, type: null });

  // Sync state if siteSettings prop changes
  React.useEffect(() => {
    setBrandingLogoUrl(siteSettings.logoUrl || '');
    setBrandingLogoAlt(siteSettings.logoAltText || `${siteSettings.artistName} Logo`);
    setBrandingPhotoUrl(siteSettings.artistPhotoUrl || '');
    setBrandingPhotoAlt(siteSettings.photoAltText || `${siteSettings.artistName} Portrait`);
    setBrandingResumeUrl(siteSettings.resumeUrl || '');
    setBrandingResumeFileName(siteSettings.resumeFileName || 'Suraj_Hedaoo_3D_Artist_Resume.pdf');

    setBrandingInstagram(getSocialUrl('Instagram') || '');
    setBrandingYoutube(getSocialUrl('YouTube') || '');
    setBrandingArtstation(getSocialUrl('ArtStation') || '');
    setBrandingBehance(getSocialUrl('Behance') || '');
  }, [siteSettings]);

  const hasUnsavedLogoChanges =
    brandingLogoUrl !== (siteSettings.logoUrl || '') ||
    brandingLogoAlt !== (siteSettings.logoAltText || `${siteSettings.artistName} Logo`);

  const hasUnsavedPhotoChanges =
    brandingPhotoUrl !== (siteSettings.artistPhotoUrl || '') ||
    brandingPhotoAlt !== (siteSettings.photoAltText || `${siteSettings.artistName} Portrait`);

  const hasUnsavedResumeChanges =
    brandingResumeUrl !== (siteSettings.resumeUrl || '') ||
    brandingResumeFileName !== (siteSettings.resumeFileName || 'Suraj_Hedaoo_3D_Artist_Resume.pdf');

  const hasUnsavedSocialChanges =
    brandingInstagram !== (getSocialUrl('Instagram') || '') ||
    brandingYoutube !== (getSocialUrl('YouTube') || '') ||
    brandingArtstation !== (getSocialUrl('ArtStation') || '') ||
    brandingBehance !== (getSocialUrl('Behance') || '');

  const hasAnyUnsavedChanges =
    hasUnsavedLogoChanges || hasUnsavedPhotoChanges || hasUnsavedResumeChanges || hasUnsavedSocialChanges;

  // Handle local image file upload converting to Data URL for instant preview & Cloudinary simulation
  const handleLogoFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      if (file.size > 5 * 1024 * 1024) {
        onShowToast('error', 'File Too Large', 'Please select an image smaller than 5MB.');
        return;
      }
      const reader = new FileReader();
      reader.onloadend = () => {
        if (typeof reader.result === 'string') {
          setBrandingLogoUrl(reader.result);
          onShowToast('info', 'Logo Loaded for Preview', 'Click "Save Logo" to publish permanently to Firestore.');
        }
      };
      reader.readAsDataURL(file);
    }
  };

  const handlePhotoFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      if (file.size > 8 * 1024 * 1024) {
        onShowToast('error', 'File Too Large', 'Please select a photo smaller than 8MB.');
        return;
      }
      const reader = new FileReader();
      reader.onloadend = () => {
        if (typeof reader.result === 'string') {
          setBrandingPhotoUrl(reader.result);
          onShowToast('info', 'Photo Loaded for Preview', 'Click "Save Profile Image" to publish permanently to Firestore.');
        }
      };
      reader.readAsDataURL(file);
    }
  };

  // 1. Save Website Logo Handler
  const handleSaveLogo = async () => {
    setBrandingSaving('logo');
    const updatedSettings: SiteSettings = {
      ...siteSettings,
      logoUrl: brandingLogoUrl.trim(),
      logoAltText: brandingLogoAlt.trim(),
      updatedDate: new Date().toLocaleString('en-US', {
        dateStyle: 'medium',
        timeStyle: 'short',
      }),
      updatedBy: userState?.username || 'suraj.hedaoo',
    };

    try {
      await onSaveSettings(updatedSettings);
      onShowToast(
        'success',
        'Website Logo Saved!',
        'Logo updated and permanently saved in Firestore. Updated across Navigation, Footer, Login, Mobile Nav & CMS.'
      );
    } catch (err) {
      onShowToast('error', 'Save Failed', 'Could not save Website Logo to Firestore.');
    } finally {
      setBrandingSaving(null);
    }
  };

  // 2. Save About Profile Photo Handler
  const handleSavePhoto = async () => {
    setBrandingSaving('photo');
    const updatedSettings: SiteSettings = {
      ...siteSettings,
      artistPhotoUrl: brandingPhotoUrl.trim(),
      photoAltText: brandingPhotoAlt.trim(),
      updatedDate: new Date().toLocaleString('en-US', {
        dateStyle: 'medium',
        timeStyle: 'short',
      }),
      updatedBy: userState?.username || 'suraj.hedaoo',
    };

    try {
      await onSaveSettings(updatedSettings);
      onShowToast(
        'success',
        'About Profile Image Saved!',
        'Profile photograph updated and permanently saved in Firestore.'
      );
    } catch (err) {
      onShowToast('error', 'Save Failed', 'Could not save Profile Image to Firestore.');
    } finally {
      setBrandingSaving(null);
    }
  };

  // 3. Save Resume (PDF) Handler
  const handleSaveResume = async () => {
    setBrandingSaving('resume');
    const updatedSettings: SiteSettings = {
      ...siteSettings,
      resumeUrl: brandingResumeUrl.trim(),
      resumeFileName: brandingResumeFileName.trim() || 'Suraj_Hedaoo_3D_Artist_Resume.pdf',
      updatedDate: new Date().toLocaleString('en-US', {
        dateStyle: 'medium',
        timeStyle: 'short',
      }),
      updatedBy: userState?.username || 'suraj.hedaoo',
    };

    try {
      await onSaveSettings(updatedSettings);
      onShowToast(
        'success',
        'Resume PDF Saved!',
        'Resume link permanently saved to Firestore. Download Resume buttons across the site now use this URL.'
      );
    } catch (err) {
      onShowToast('error', 'Save Failed', 'Could not save Resume to Firestore.');
    } finally {
      setBrandingSaving(null);
    }
  };

  // 4. Save Social Profiles Handler (Only 4 Platforms)
  const handleSaveSocials = async () => {
    setBrandingSaving('socials');
    const newSocialLinks: SocialLink[] = [
      { id: 's-instagram', platform: 'Instagram', url: brandingInstagram.trim(), enabled: true },
      { id: 's-youtube', platform: 'YouTube', url: brandingYoutube.trim(), enabled: true },
      { id: 's-artstation', platform: 'ArtStation', url: brandingArtstation.trim(), enabled: true },
      { id: 's-behance', platform: 'Behance', url: brandingBehance.trim(), enabled: true },
    ];

    const updatedSettings: SiteSettings = {
      ...siteSettings,
      socialLinks: newSocialLinks,
      updatedDate: new Date().toLocaleString('en-US', {
        dateStyle: 'medium',
        timeStyle: 'short',
      }),
      updatedBy: userState?.username || 'suraj.hedaoo',
    };

    try {
      await onSaveSettings(updatedSettings);
      onShowToast(
        'success',
        'Social Profiles Saved!',
        'Instagram, YouTube, ArtStation, and Behance URLs permanently saved to Firestore.'
      );
    } catch (err) {
      onShowToast('error', 'Save Failed', 'Could not save Social Profiles to Firestore.');
    } finally {
      setBrandingSaving(null);
    }
  };

  // Confirm Delete Asset Handler
  const handleConfirmDelete = async () => {
    if (!deleteConfirmModal.type) return;

    const target = deleteConfirmModal.type;
    setBrandingSaving(target);

    const updatedSettings: SiteSettings = { ...siteSettings };

    if (target === 'logo') {
      updatedSettings.logoUrl = '';
      setBrandingLogoUrl('');
    } else if (target === 'photo') {
      updatedSettings.artistPhotoUrl = '';
      setBrandingPhotoUrl('');
    } else if (target === 'resume') {
      updatedSettings.resumeUrl = '';
      setBrandingResumeUrl('');
    }

    updatedSettings.updatedDate = new Date().toLocaleString('en-US', {
      dateStyle: 'medium',
      timeStyle: 'short',
    });
    updatedSettings.updatedBy = userState?.username || 'suraj.hedaoo';

    try {
      await onSaveSettings(updatedSettings);
      onShowToast(
        'info',
        'Asset Cleared',
        `${target === 'logo' ? 'Website Logo' : target === 'photo' ? 'Profile Image' : 'Resume URL'} deleted permanently from Firestore.`
      );
    } catch (e) {
      onShowToast('error', 'Delete Failed', 'Failed to update Firestore.');
    } finally {
      setBrandingSaving(null);
      setDeleteConfirmModal({ isOpen: false, type: null });
    }
  };

  // Settings State Form
  const [settingsForm, setSettingsForm] = useState<SiteSettings>(siteSettings);

  const handleSaveSettingsSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSaveSettings(settingsForm);
    onShowToast('success', 'Site Settings Saved', 'Artist details, social links, and resume settings updated successfully!');
  };

  const handleToggleSocialLink = (id: string) => {
    setSettingsForm((prev) => ({
      ...prev,
      socialLinks: prev.socialLinks.map((s) => (s.id === id ? { ...s, enabled: !s.enabled } : s)),
    }));
  };

  const handleUpdateSocialUrl = (id: string, url: string) => {
    setSettingsForm((prev) => ({
      ...prev,
      socialLinks: prev.socialLinks.map((s) => (s.id === id ? { ...s, url } : s)),
    }));
  };

  // Category Modal State
  const [showCategoryModal, setShowCategoryModal] = useState(false);
  const [editingCategory, setEditingCategory] = useState<CategoryItem | null>(null);
  const [categoryForm, setCategoryForm] = useState({ name: '', slug: '', icon: '🎮', description: '' });

  // Project Form Initial Blank State
  const blankProjectForm = (): Project => ({
    id: `proj-${Date.now()}`,
    slug: `new-project-${Date.now()}`,
    title: '',
    category: categories[0]?.slug || 'environment',
    categoryLabel: categories[0]?.name || 'Environment Art',
    shortDescription: '',
    fullDescription: '',
    featured: false,
    status: 'published',
    coverImage: 'https://images.unsplash.com/photo-1518709268805-4e9042af9f23?q=80&w=1600&auto=format&fit=crop',
    youtubeUrl: '',
    software: ['Unreal Engine 5', 'Autodesk Maya', 'Substance 3D Painter'],
    tags: ['Environment', 'UE5', 'Game Art', 'PBR'],
    specs: {
      polyCount: '120,000 Tris',
      triangles: '120,000',
      textureResolution: '4096 x 4096 (PBR)',
      mapTypes: ['Albedo', 'Normal', 'Roughness', 'AO'],
      renderEngine: 'Unreal Engine 5',
      targetPipeline: 'Game-Ready Environment',
    },
    passes: {
      final: 'https://images.unsplash.com/photo-1518709268805-4e9042af9f23?q=80&w=1600&auto=format&fit=crop',
      wireframe: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?q=80&w=1600&auto=format&fit=crop',
      albedo: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?q=80&w=1600&auto=format&fit=crop',
      normal: 'https://images.unsplash.com/photo-1579783900882-c0d3dad7b119?q=80&w=1600&auto=format&fit=crop',
      lighting: 'https://images.unsplash.com/photo-1509198397868-475647b2a1e5?q=80&w=1600&auto=format&fit=crop',
    },
    gallery: [
      {
        id: `m-1`,
        type: 'image',
        url: 'https://images.unsplash.com/photo-1518709268805-4e9042af9f23?q=80&w=1600&auto=format&fit=crop',
        caption: 'Hero Render — Key Angle',
        description: 'Primary camera perspective.',
        altText: 'Hero render',
        displayOrder: 1,
      },
    ],
    artisticNotes: ['Modular construction for real-time engine efficiency.'],
    date: 'August 2026',
    viewsCount: 150,
    likesCount: 22,
    seo: {
      metaTitle: '',
      metaDescription: '',
    },
  });

  // Open modal for new project
  const handleOpenNewProject = () => {
    setEditingProject(null);
    setShowProjectModal(true);
  };

  // Open modal for editing existing project
  const handleOpenEditProject = (p: Project) => {
    setEditingProject(p);
    setShowProjectModal(true);
  };

  // Duplicate project
  const handleDuplicateProject = (p: Project) => {
    const clone: Project = {
      ...p,
      id: `proj-${Date.now()}`,
      slug: `${p.slug}-copy-${Math.floor(Math.random() * 1000)}`,
      title: `${p.title} (Copy)`,
      viewsCount: 0,
      likesCount: 0,
    };
    onAddProject(clone);
  };

  // Category CRUD Handlers
  const handleOpenNewCategory = () => {
    setEditingCategory(null);
    setCategoryForm({ name: '', slug: '', icon: '🎮', description: '' });
    setShowCategoryModal(true);
  };

  const handleOpenEditCategory = (cat: CategoryItem) => {
    setEditingCategory(cat);
    setCategoryForm({ name: cat.name, slug: cat.slug, icon: cat.icon, description: cat.description || '' });
    setShowCategoryModal(true);
  };

  const handleSaveCategory = (e: React.FormEvent) => {
    e.preventDefault();
    if (!categoryForm.name) return;
    const generatedSlug = categoryForm.slug || categoryForm.name.toLowerCase().replace(/[^a-z0-9]+/g, '-');

    if (editingCategory) {
      const updated = categories.map((c) =>
        c.id === editingCategory.id ? { ...c, ...categoryForm, slug: generatedSlug } : c
      );
      onSaveCategories(updated);
    } else {
      const newCat: CategoryItem = {
        id: `cat-${Date.now()}`,
        name: categoryForm.name,
        slug: generatedSlug,
        icon: categoryForm.icon || '🎮',
        description: categoryForm.description,
      };
      onSaveCategories([...categories, newCat]);
    }
    setShowCategoryModal(false);
  };

  const handleDeleteCategory = (catId: string) => {
    if (categories.length <= 1) return;
    onSaveCategories(categories.filter((c) => c.id !== catId));
  };

  // Filtered projects for table
  const filteredCmsProjects = projects.filter((p) => {
    if (!cmsSearch.trim()) return true;
    const q = cmsSearch.toLowerCase();
    return p.title.toLowerCase().includes(q) || p.category.toLowerCase().includes(q);
  });

  const totalViews = projects.reduce((acc, p) => acc + p.viewsCount, 0);

  return (
    <section id="cms" className="py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto relative z-10">
      {/* CMS Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between mb-8 border-b border-white/10 pb-6 gap-4">
        <div className="flex items-center gap-4">
          <Logo siteSettings={siteSettings} size="lg" darkMode={true} />
          <div>
            <div className="inline-flex items-center gap-2 text-xs font-mono text-[#D97706] uppercase tracking-widest mb-1 font-semibold">
              <Shield className="w-4 h-4" />
              <span>ARTIST PORTFOLIO CMS & MEDIA MANAGER</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-[#F5F7FA] font-sans">
              CONTENT MANAGEMENT SYSTEM
            </h2>
          </div>
        </div>

        <div className="flex items-center gap-3 mt-4 md:mt-0">
          <button
            onClick={handleOpenNewProject}
            className="px-4 py-2 rounded-lg bg-[#D97706] hover:bg-[#F6B73C] text-black font-mono font-bold text-xs uppercase tracking-wider transition-all flex items-center gap-2 shadow-lg"
          >
            <Plus className="w-4 h-4" />
            <span>Create New Project</span>
          </button>
        </div>
      </div>

      {/* Analytics Summary */}
      <div className="grid grid-cols-1 sm:grid-cols-4 gap-4 mb-8">
        <div className="p-4 rounded-xl bg-[#161B22] border border-white/10 flex items-center justify-between">
          <div>
            <span className="text-[10px] font-mono text-[#A9B0BB] uppercase">TOTAL PROJECTS</span>
            <div className="text-2xl font-bold font-sans text-[#F5F7FA] mt-0.5">{projects.length}</div>
          </div>
          <Layers className="w-6 h-6 text-[#D97706]" />
        </div>

        <div className="p-4 rounded-xl bg-[#161B22] border border-white/10 flex items-center justify-between">
          <div>
            <span className="text-[10px] font-mono text-[#A9B0BB] uppercase">CATEGORIES</span>
            <div className="text-2xl font-bold font-sans text-[#F5F7FA] mt-0.5">{categories.length}</div>
          </div>
          <FolderPlus className="w-6 h-6 text-[#F6B73C]" />
        </div>

        <div className="p-4 rounded-xl bg-[#161B22] border border-white/10 flex items-center justify-between">
          <div>
            <span className="text-[10px] font-mono text-[#A9B0BB] uppercase">UNREAD MESSAGES</span>
            <div className="text-2xl font-bold font-sans text-[#F5F7FA] mt-0.5">
              {messages.filter((m) => !m.read).length}
            </div>
          </div>
          <Mail className="w-6 h-6 text-[#16C784]" />
        </div>

        <div className="p-4 rounded-xl bg-[#161B22] border border-white/10 flex items-center justify-between">
          <div>
            <span className="text-[10px] font-mono text-[#A9B0BB] uppercase">TOTAL IMPRESSIONS</span>
            <div className="text-2xl font-bold font-sans text-[#F6B73C] mt-0.5">{totalViews.toLocaleString()}</div>
          </div>
          <Eye className="w-6 h-6 text-[#F6B73C]" />
        </div>
      </div>

      {/* Tabs */}
      <div className="flex gap-2 mb-6 border-b border-white/10 pb-2 overflow-x-auto">
        <button
          onClick={() => setActiveTab('projects')}
          className={`px-4 py-2 rounded-lg text-xs font-mono uppercase tracking-wider transition-all border ${
            activeTab === 'projects'
              ? 'bg-[#1B2129] border-[#D97706] text-[#F6B73C] font-bold'
              : 'text-[#A9B0BB] border-transparent hover:text-white'
          }`}
        >
          Project Manager ({projects.length})
        </button>

        <button
          onClick={() => setActiveTab('categories')}
          className={`px-4 py-2 rounded-lg text-xs font-mono uppercase tracking-wider transition-all border ${
            activeTab === 'categories'
              ? 'bg-[#1B2129] border-[#D97706] text-[#F6B73C] font-bold'
              : 'text-[#A9B0BB] border-transparent hover:text-white'
          }`}
        >
          Dynamic Categories ({categories.length})
        </button>

        <button
          onClick={() => setActiveTab('messages')}
          className={`px-4 py-2 rounded-lg text-xs font-mono uppercase tracking-wider transition-all border relative ${
            activeTab === 'messages'
              ? 'bg-[#1B2129] border-[#D97706] text-[#F6B73C] font-bold'
              : 'text-[#A9B0BB] border-transparent hover:text-white'
          }`}
        >
          Recruiter Messages ({messages.length})
          {messages.some((m) => !m.read) && (
            <span className="ml-2 px-1.5 py-0.2 rounded-full bg-[#16C784] text-black text-[9px] font-bold">
              NEW
            </span>
          )}
        </button>

        <button
          onClick={() => setActiveTab('settings')}
          className={`px-4 py-2 rounded-lg text-xs font-mono uppercase tracking-wider transition-all border flex items-center gap-1.5 ${
            activeTab === 'settings'
              ? 'bg-[#1B2129] border-[#D97706] text-[#F6B73C] font-bold'
              : 'text-[#A9B0BB] border-transparent hover:text-white'
          }`}
        >
          <Settings className="w-3.5 h-3.5 text-[#D97706]" />
          <span>Site & Resume Settings</span>
        </button>

        <button
          onClick={() => setActiveTab('branding')}
          className={`px-4 py-2 rounded-lg text-xs font-mono uppercase tracking-wider transition-all border flex items-center gap-1.5 relative ${
            activeTab === 'branding'
              ? 'bg-[#1B2129] border-[#D97706] text-[#F6B73C] font-bold shadow-md'
              : 'text-[#A9B0BB] border-transparent hover:text-white'
          }`}
        >
          <Sparkles className="w-3.5 h-3.5 text-[#F6B73C]" />
          <span>Branding & Assets</span>
          {hasAnyUnsavedChanges && (
            <span className="w-2 h-2 rounded-full bg-[#D97706] animate-pulse" />
          )}
        </button>
      </div>

      {/* TAB 1: PROJECTS MANAGEMENT */}
      {activeTab === 'projects' && (
        <div className="space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 bg-[#161B22] p-3 rounded-xl border border-white/10">
            <div className="relative flex-1">
              <Search className="w-4 h-4 text-[#A9B0BB] absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                placeholder="Search projects by title or category..."
                value={cmsSearch}
                onChange={(e) => setCmsSearch(e.target.value)}
                className="w-full bg-[#0E1014] border border-white/10 rounded-lg pl-9 pr-4 py-2 text-xs font-mono text-[#F5F7FA] focus:outline-none focus:border-[#D97706]"
              />
            </div>
          </div>

          <div className="bg-[#1B2129] border border-white/10 rounded-xl overflow-hidden shadow-2xl">
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs font-mono text-[#F5F7FA]">
                <thead className="bg-[#0E1014] text-[#A9B0BB] uppercase border-b border-white/10">
                  <tr>
                    <th className="px-4 py-3">Project</th>
                    <th className="px-4 py-3">Category</th>
                    <th className="px-4 py-3">Status</th>
                    <th className="px-4 py-3">Featured</th>
                    <th className="px-4 py-3">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/5">
                  {filteredCmsProjects.map((p) => (
                    <tr key={p.id} className="hover:bg-white/[0.02] transition-colors">
                      <td className="px-4 py-3 flex items-center gap-3">
                        <img
                          src={p.coverImage}
                          alt={p.title}
                          className="w-12 h-12 object-cover rounded-md border border-white/10 shrink-0"
                          referrerPolicy="no-referrer"
                        />
                        <div>
                          <span className="font-bold text-[#F5F7FA] block font-sans text-sm">
                            {p.title}
                          </span>
                          <span className="text-[10px] text-[#A9B0BB]">/{p.slug}</span>
                        </div>
                      </td>

                      <td className="px-4 py-3 text-[#D97706] uppercase">{p.categoryLabel}</td>

                      <td className="px-4 py-3">
                        <span
                          className={`px-2 py-0.5 rounded text-[10px] font-bold uppercase ${
                            p.status === 'published'
                              ? 'bg-green-500/20 text-green-400 border border-green-500/30'
                              : 'bg-yellow-500/20 text-yellow-400 border border-yellow-500/30'
                          }`}
                        >
                          {p.status || 'published'}
                        </span>
                      </td>

                      <td className="px-4 py-3">
                        <button
                          onClick={() => onToggleFeatured(p.id)}
                          className={`px-2.5 py-1 rounded text-[10px] font-bold flex items-center gap-1 ${
                            p.featured
                              ? 'bg-[#D97706]/20 border border-[#D97706] text-[#F6B73C]'
                              : 'bg-white/5 text-[#A9B0BB] border border-white/10 hover:text-white'
                          }`}
                        >
                          <Star className="w-3 h-3" />
                          <span>{p.featured ? 'Featured' : 'Standard'}</span>
                        </button>
                      </td>

                      <td className="px-4 py-3">
                        <div className="flex items-center gap-2">
                          <button
                            onClick={() => handleOpenEditProject(p)}
                            className="p-1.5 text-blue-400 hover:text-blue-300 hover:bg-blue-500/20 rounded transition-colors"
                            title="Edit Project"
                          >
                            <Edit2 className="w-4 h-4" />
                          </button>
                          <button
                            onClick={() => handleDuplicateProject(p)}
                            className="p-1.5 text-yellow-400 hover:text-yellow-300 hover:bg-yellow-500/20 rounded transition-colors"
                            title="Duplicate Project"
                          >
                            <Copy className="w-4 h-4" />
                          </button>
                          <button
                            onClick={() => onDeleteProject(p.id)}
                            className="p-1.5 text-red-400 hover:text-red-300 hover:bg-red-500/20 rounded transition-colors"
                            title="Delete Project"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {/* TAB 2: DYNAMIC CATEGORIES MANAGEMENT */}
      {activeTab === 'categories' && (
        <div className="space-y-6">
          <div className="flex items-center justify-between">
            <p className="text-xs text-[#A9B0BB] font-mono">
              Manage project categories dynamically. Categories added here update the Portfolio filter chips automatically.
            </p>
            <button
              onClick={handleOpenNewCategory}
              className="px-3 py-1.5 rounded-lg bg-[#D97706] text-black font-mono font-bold text-xs uppercase flex items-center gap-1.5"
            >
              <Plus className="w-4 h-4" />
              <span>Add Category</span>
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {categories.map((cat) => (
              <div
                key={cat.id}
                className="p-5 rounded-xl bg-[#161B22] border border-white/10 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-2xl">{cat.icon}</span>
                    <span className="text-[10px] font-mono text-[#D97706] uppercase bg-[#D97706]/10 px-2 py-0.5 rounded">
                      slug: {cat.slug}
                    </span>
                  </div>
                  <h4 className="text-base font-bold text-[#F5F7FA] font-sans">{cat.name}</h4>
                  <p className="text-xs text-[#A9B0BB] font-sans mt-1 leading-relaxed">
                    {cat.description || 'Custom project category.'}
                  </p>
                </div>

                <div className="flex items-center justify-end gap-2 pt-4 border-t border-white/5 mt-4">
                  <button
                    onClick={() => handleOpenEditCategory(cat)}
                    className="p-1.5 text-blue-400 hover:text-blue-300 rounded"
                  >
                    <Edit2 className="w-4 h-4" />
                  </button>
                  {categories.length > 1 && (
                    <button
                      onClick={() => handleDeleteCategory(cat.id)}
                      className="p-1.5 text-red-400 hover:text-red-300 rounded"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* TAB 3: RECRUITER MESSAGES */}
      {activeTab === 'messages' && (
        <div className="space-y-4">
          {messages.length > 0 ? (
            messages.map((m) => (
              <div
                key={m.id}
                className={`p-5 rounded-xl border transition-all ${
                  m.read
                    ? 'bg-[#161B22] border-white/10'
                    : 'bg-[#1B2129] border-[#D97706]/60 shadow-[0_0_15px_rgba(217,119,6,0.15)]'
                }`}
              >
                <div className="flex flex-col sm:flex-row sm:items-center justify-between mb-3 pb-2 border-b border-white/5">
                  <div>
                    <span className="font-bold text-sm text-[#F5F7FA] font-sans">{m.name}</span>
                    <span className="text-xs text-[#D97706] font-mono ml-2">
                      ({m.company || 'Direct Recruiter'} - {m.role})
                    </span>
                  </div>
                  <div className="text-[10px] font-mono text-[#A9B0BB] mt-1 sm:mt-0">
                    {m.createdAt}
                  </div>
                </div>

                <p className="text-xs text-[#A9B0BB] font-sans leading-relaxed mb-4">
                  "{m.message}"
                </p>

                <div className="flex items-center justify-between pt-2">
                  <span className="text-xs font-mono text-[#F6B73C]">{m.email}</span>

                  <div className="flex items-center gap-2">
                    {!m.read && (
                      <button
                        onClick={() => onMarkMessageRead(m.id)}
                        className="px-2.5 py-1 rounded bg-[#16C784]/20 border border-[#16C784]/40 text-[#16C784] text-[10px] font-mono font-bold flex items-center gap-1"
                      >
                        <Check className="w-3 h-3" />
                        <span>Mark Read</span>
                      </button>
                    )}
                    <button
                      onClick={() => onDeleteMessage(m.id)}
                      className="p-1.5 text-red-400 hover:text-red-300 rounded"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </div>
            ))
          ) : (
            <div className="text-center py-16 bg-[#161B22] rounded-xl border border-white/5 text-[#A9B0BB] font-mono text-xs">
              No recruiter messages received yet.
            </div>
          )}
        </div>
      )}

      {/* TAB 4: SITE & RESUME SETTINGS */}
      {activeTab === 'settings' && (
        <form onSubmit={handleSaveSettingsSubmit} className="space-y-8 bg-[#1B2129] p-6 sm:p-8 rounded-2xl border border-white/10 shadow-2xl">
          <div className="flex items-center justify-between border-b border-white/10 pb-4">
            <div>
              <h3 className="text-xl font-bold text-[#F5F7FA] font-sans flex items-center gap-2">
                <Settings className="w-5 h-5 text-[#D97706]" />
                <span>Artist Information & Resume Manager</span>
              </h3>
              <p className="text-xs text-[#A9B0BB] font-sans mt-1">
                Admin can replace resume PDF/text, modify contact information, and edit social media links anytime.
              </p>
            </div>
            <button
              type="submit"
              className="px-5 py-2.5 rounded-lg bg-[#D97706] hover:bg-[#F6B73C] text-black font-mono font-bold text-xs uppercase tracking-wider flex items-center gap-2 shadow-lg"
            >
              <Save className="w-4 h-4" />
              <span>Save Site Settings</span>
            </button>
          </div>

          {/* Section 1: Artist Identity & Contacts */}
          <div className="space-y-4">
            <h4 className="text-xs font-mono text-[#D97706] uppercase tracking-widest font-bold flex items-center gap-2">
              <User className="w-4 h-4" />
              <span>1. ARTIST PROFILE & CONTACTS</span>
            </h4>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div>
                <label className="block text-[10px] font-mono text-[#A9B0BB] uppercase mb-1">Artist Name</label>
                <input
                  type="text"
                  value={settingsForm.artistName}
                  onChange={(e) => setSettingsForm({ ...settingsForm, artistName: e.target.value })}
                  className="w-full bg-[#0E1014] border border-white/10 rounded px-3 py-2 text-xs text-white font-mono"
                />
              </div>

              <div>
                <label className="block text-[10px] font-mono text-[#A9B0BB] uppercase mb-1">Professional Title</label>
                <input
                  type="text"
                  value={settingsForm.professionalTitle}
                  onChange={(e) => setSettingsForm({ ...settingsForm, professionalTitle: e.target.value })}
                  className="w-full bg-[#0E1014] border border-white/10 rounded px-3 py-2 text-xs text-white font-mono"
                />
              </div>

              <div>
                <label className="block text-[10px] font-mono text-[#A9B0BB] uppercase mb-1">Status Badge</label>
                <input
                  type="text"
                  value={settingsForm.status}
                  onChange={(e) => setSettingsForm({ ...settingsForm, status: e.target.value })}
                  className="w-full bg-[#0E1014] border border-white/10 rounded px-3 py-2 text-xs text-white font-mono"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-[10px] font-mono text-[#D97706] uppercase mb-1 font-bold">
                  Custom Brand Logo Image URL (Cloudinary / Web)
                </label>
                <input
                  type="text"
                  placeholder="https://res.cloudinary.com/... or image URL"
                  value={settingsForm.logoUrl || ''}
                  onChange={(e) => setSettingsForm({ ...settingsForm, logoUrl: e.target.value })}
                  className="w-full bg-[#0E1014] border border-[#D97706]/40 rounded px-3 py-2 text-xs text-white font-mono focus:border-[#F6B73C]"
                />
              </div>

              <div>
                <label className="block text-[10px] font-mono text-[#D97706] uppercase mb-1 font-bold">
                  About Section Portrait Photograph URL
                </label>
                <input
                  type="text"
                  placeholder="https://res.cloudinary.com/... or image URL"
                  value={settingsForm.artistPhotoUrl || ''}
                  onChange={(e) => setSettingsForm({ ...settingsForm, artistPhotoUrl: e.target.value })}
                  className="w-full bg-[#0E1014] border border-[#D97706]/40 rounded px-3 py-2 text-xs text-white font-mono focus:border-[#F6B73C]"
                />
              </div>
            </div>

            <div>
              <label className="block text-[10px] font-mono text-[#A9B0BB] uppercase mb-1">Location</label>
              <input
                type="text"
                value={settingsForm.location}
                onChange={(e) => setSettingsForm({ ...settingsForm, location: e.target.value })}
                className="w-full bg-[#0E1014] border border-white/10 rounded px-3 py-2 text-xs text-white font-mono"
              />
            </div>
          </div>

          {/* Section 2: Resume Manager */}
          <div className="space-y-4 pt-4 border-t border-white/10">
            <h4 className="text-xs font-mono text-[#16C784] uppercase tracking-widest font-bold flex items-center gap-2">
              <FileText className="w-4 h-4" />
              <span>2. RESUME FILE & TEXT SPECIFICATION</span>
            </h4>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-[10px] font-mono text-[#A9B0BB] uppercase mb-1">Resume Download File Name</label>
                <input
                  type="text"
                  value={settingsForm.resumeFileName}
                  onChange={(e) => setSettingsForm({ ...settingsForm, resumeFileName: e.target.value })}
                  className="w-full bg-[#0E1014] border border-white/10 rounded px-3 py-2 text-xs text-white font-mono"
                />
              </div>

              <div>
                <label className="block text-[10px] font-mono text-[#A9B0BB] uppercase mb-1">External PDF / Google Drive URL (Optional)</label>
                <input
                  type="url"
                  placeholder="https://drive.google.com/file/d/..."
                  value={settingsForm.resumeUrl}
                  onChange={(e) => setSettingsForm({ ...settingsForm, resumeUrl: e.target.value })}
                  className="w-full bg-[#0E1014] border border-white/10 rounded px-3 py-2 text-xs text-white font-mono"
                />
              </div>
            </div>

            <div>
              <label className="block text-[10px] font-mono text-[#A9B0BB] uppercase mb-1">Resume Plain Text Spec Sheet (Instant Download Fallback)</label>
              <textarea
                rows={6}
                value={settingsForm.resumeContentText}
                onChange={(e) => setSettingsForm({ ...settingsForm, resumeContentText: e.target.value })}
                className="w-full bg-[#0E1014] border border-white/10 rounded px-3 py-2 text-xs text-white font-mono"
              />
            </div>
          </div>

          {/* Section 3: Narrative Bio & Career Goals */}
          <div className="space-y-4 pt-4 border-t border-white/10">
            <h4 className="text-xs font-mono text-[#F6B73C] uppercase tracking-widest font-bold flex items-center gap-2">
              <FileText className="w-4 h-4" />
              <span>3. BIOGRAPHY & CAREER OBJECTIVE</span>
            </h4>

            <div>
              <label className="block text-[10px] font-mono text-[#A9B0BB] uppercase mb-1">Short Elevator Pitch Bio</label>
              <textarea
                rows={2}
                value={settingsForm.bioShort}
                onChange={(e) => setSettingsForm({ ...settingsForm, bioShort: e.target.value })}
                className="w-full bg-[#0E1014] border border-white/10 rounded px-3 py-2 text-xs text-white"
              />
            </div>

            <div>
              <label className="block text-[10px] font-mono text-[#A9B0BB] uppercase mb-1">Full Narrative Biography</label>
              <textarea
                rows={4}
                value={settingsForm.bioFull}
                onChange={(e) => setSettingsForm({ ...settingsForm, bioFull: e.target.value })}
                className="w-full bg-[#0E1014] border border-white/10 rounded px-3 py-2 text-xs text-white"
              />
            </div>

            <div>
              <label className="block text-[10px] font-mono text-[#A9B0BB] uppercase mb-1">Career Goal Statement</label>
              <textarea
                rows={2}
                value={settingsForm.careerGoal}
                onChange={(e) => setSettingsForm({ ...settingsForm, careerGoal: e.target.value })}
                className="w-full bg-[#0E1014] border border-white/10 rounded px-3 py-2 text-xs text-white"
              />
            </div>
          </div>

          {/* Section 4: Social Links */}
          <div className="space-y-4 pt-4 border-t border-white/10">
            <h4 className="text-xs font-mono text-[#D97706] uppercase tracking-widest font-bold flex items-center gap-2">
              <Globe className="w-4 h-4" />
              <span>4. SOCIAL MEDIA PLATFORMS</span>
            </h4>

            <div className="space-y-3">
              {settingsForm.socialLinks.map((s) => (
                <div key={s.id} className="flex items-center gap-3 bg-[#0E1014] p-3 rounded-lg border border-white/5">
                  <input
                    type="checkbox"
                    checked={s.enabled}
                    onChange={() => handleToggleSocialLink(s.id)}
                    className="w-4 h-4 accent-[#D97706]"
                  />
                  <span className="text-xs font-mono font-bold text-[#F5F7FA] w-28 shrink-0">{s.platform}</span>
                  <input
                    type="url"
                    value={s.url}
                    onChange={(e) => handleUpdateSocialUrl(s.id, e.target.value)}
                    placeholder={`https://${s.platform.toLowerCase()}.com/...`}
                    className="flex-1 bg-[#161B22] border border-white/10 rounded px-3 py-1.5 text-xs font-mono text-white"
                  />
                </div>
              ))}
            </div>
          </div>

          <div className="pt-4 border-t border-white/10 flex justify-end">
            <button
              type="submit"
              className="px-6 py-3 rounded-lg bg-[#D97706] hover:bg-[#F6B73C] text-black font-mono font-bold text-xs uppercase tracking-wider flex items-center gap-2 shadow-lg"
            >
              <Save className="w-4 h-4" />
              <span>Save All Settings</span>
            </button>
          </div>
        </form>
      )}

      {/* TAB 5: BRANDING & ASSETS MANAGEMENT */}
      {activeTab === 'branding' && (
        <div className="space-y-8">
          {/* Admin Authorization Check */}
          {userState?.isLoggedIn && userState?.role === 'admin' ? (
            <div className="space-y-8">
              {/* Header Banner */}
              <div className="bg-[#1B2129] p-6 rounded-2xl border border-white/10 shadow-2xl flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div>
                  <div className="inline-flex items-center gap-2 text-xs font-mono text-[#F6B73C] uppercase tracking-widest mb-1 font-semibold">
                    <Sparkles className="w-4 h-4 text-[#F6B73C]" />
                    <span>DYNAMIC BRANDING & ASSETS CONTROL CENTER</span>
                  </div>
                  <h3 className="text-xl font-extrabold text-[#F5F7FA] font-sans">
                    BRANDING & ASSETS
                  </h3>
                  <p className="text-xs text-[#A9B0BB] font-sans mt-1 max-w-3xl">
                    Manage core portfolio assets dynamically. All changes are saved permanently to Firestore and reflect immediately across the entire website without code edits or redeployments.
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-2">
                  <span className="px-3 py-1 rounded-full bg-[#16C784]/10 border border-[#16C784]/30 text-[#16C784] text-[10px] font-mono font-bold flex items-center gap-1.5">
                    <CheckCircle className="w-3.5 h-3.5" />
                    <span>Firestore Connected</span>
                  </span>
                  <span className="px-3 py-1 rounded-full bg-[#D97706]/10 border border-[#D97706]/30 text-[#F6B73C] text-[10px] font-mono font-bold flex items-center gap-1.5">
                    <Lock className="w-3.5 h-3.5" />
                    <span>Admin Only Access</span>
                  </span>
                </div>
              </div>

              {/* Unsaved Changes Pending Banner */}
              {hasAnyUnsavedChanges && (
                <div className="p-4 rounded-xl bg-[#D97706]/15 border border-[#D97706] flex items-center justify-between text-xs font-mono text-[#F6B73C]">
                  <div className="flex items-center gap-2">
                    <AlertTriangle className="w-4 h-4 text-[#D97706] shrink-0" />
                    <span>You have unsaved edits in Branding & Assets. Click "Save" on the respective section to publish permanently to Firestore.</span>
                  </div>
                </div>
              )}

              {/* 4 MANAGEMENT SECTIONS GRID */}
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                {/* 1. WEBSITE LOGO SECTION */}
                <div className="bg-[#1B2129] p-6 rounded-2xl border border-white/10 shadow-xl space-y-6 flex flex-col justify-between">
                  <div className="space-y-6">
                    <div className="flex items-center justify-between border-b border-white/10 pb-4">
                      <div className="flex items-center gap-2">
                        <div className="p-2 rounded-lg bg-[#D97706]/20 border border-[#D97706]">
                          <Palette className="w-5 h-5 text-[#F6B73C]" />
                        </div>
                        <div>
                          <h4 className="text-base font-bold text-white font-sans uppercase">1. Website Logo</h4>
                          <span className="text-[10px] text-[#A9B0BB] font-mono">Updates Header, Footer, Login, Mobile Nav & CMS</span>
                        </div>
                      </div>

                      <span className={`px-2.5 py-0.5 rounded text-[10px] font-mono font-bold uppercase ${
                        brandingLogoUrl ? 'bg-[#16C784]/20 text-[#16C784] border border-[#16C784]/30' : 'bg-[#D97706]/20 text-[#F6B73C] border border-[#D97706]/30'
                      }`}>
                        {brandingLogoUrl ? 'Custom Image Logo' : 'Fallback Monogram'}
                      </span>
                    </div>

                    {/* LIVE PREVIEWS FOR LOGO */}
                    <div className="space-y-3">
                      <label className="block text-[10px] font-mono text-[#D97706] uppercase tracking-wider font-bold">
                        Live Previews Across Website
                      </label>

                      {/* Header Preview (Dark Theme) */}
                      <div className="p-3 bg-[#0E1014] rounded-xl border border-white/10">
                        <span className="block text-[9px] font-mono text-[#A9B0BB] uppercase mb-2">Dark Theme Header Preview</span>
                        <div className="flex items-center justify-between p-3 bg-[#161B22] rounded-lg border border-white/5">
                          <Logo
                            siteSettings={{
                              ...siteSettings,
                              logoUrl: brandingLogoUrl,
                              logoAltText: brandingLogoAlt,
                            }}
                            size="md"
                            darkMode={true}
                          />
                          <span className="text-[10px] font-mono text-[#A9B0BB] border border-white/10 px-2 py-0.5 rounded">Preview</span>
                        </div>
                      </div>

                      {/* Header Preview (Light Theme) */}
                      <div className="p-3 bg-[#0E1014] rounded-xl border border-white/10">
                        <span className="block text-[9px] font-mono text-[#A9B0BB] uppercase mb-2">Light Theme Header Preview</span>
                        <div className="flex items-center justify-between p-3 bg-slate-100 rounded-lg border border-slate-200">
                          <Logo
                            siteSettings={{
                              ...siteSettings,
                              logoUrl: brandingLogoUrl,
                              logoAltText: brandingLogoAlt,
                            }}
                            size="md"
                            darkMode={false}
                          />
                          <span className="text-[10px] font-mono text-slate-500 border border-slate-300 px-2 py-0.5 rounded">Preview</span>
                        </div>
                      </div>
                    </div>

                    {/* INPUT CONTROLS FOR LOGO */}
                    <div className="space-y-4 pt-2 border-t border-white/10">
                      <div>
                        <label className="block text-[10px] font-mono text-[#A9B0BB] uppercase mb-1 font-bold">
                          Cloudinary Logo URL
                        </label>
                        <div className="relative">
                          <input
                            type="text"
                            placeholder="https://res.cloudinary.com/.../my_logo.png"
                            value={brandingLogoUrl}
                            onChange={(e) => setBrandingLogoUrl(e.target.value)}
                            className="w-full bg-[#0E1014] border border-[#D97706]/50 rounded-lg px-3 py-2 text-xs text-white font-mono focus:border-[#F6B73C] focus:outline-none pr-8"
                          />
                          {brandingLogoUrl && (
                            <button
                              type="button"
                              onClick={() => setBrandingLogoUrl('')}
                              className="absolute right-2 top-1/2 -translate-y-1/2 text-[#A9B0BB] hover:text-white"
                            >
                              <X className="w-3.5 h-3.5" />
                            </button>
                          )}
                        </div>
                      </div>

                      {/* File Upload Option */}
                      <div>
                        <label className="block text-[10px] font-mono text-[#A9B0BB] uppercase mb-1">
                          Or Select Local Logo Image File
                        </label>
                        <label className="flex items-center justify-center gap-2 p-2.5 bg-[#0E1014] border border-dashed border-white/20 rounded-lg cursor-pointer hover:border-[#D97706] transition-colors text-xs font-mono text-[#A9B0BB] hover:text-white">
                          <Upload className="w-4 h-4 text-[#D97706]" />
                          <span>Choose Logo Image File (PNG, SVG, JPG)...</span>
                          <input
                            type="file"
                            accept="image/*"
                            onChange={handleLogoFileUpload}
                            className="hidden"
                          />
                        </label>
                      </div>

                      {/* Alt Text Input */}
                      <div>
                        <label className="block text-[10px] font-mono text-[#A9B0BB] uppercase mb-1">
                          Logo Alt Text
                        </label>
                        <input
                          type="text"
                          value={brandingLogoAlt}
                          onChange={(e) => setBrandingLogoAlt(e.target.value)}
                          className="w-full bg-[#0E1014] border border-white/10 rounded-lg px-3 py-2 text-xs text-white font-sans"
                        />
                      </div>
                    </div>
                  </div>

                  {/* ACTION BUTTONS FOR LOGO */}
                  <div className="pt-4 border-t border-white/10 flex flex-wrap items-center justify-between gap-3">
                    <div className="flex items-center gap-2">
                      {brandingLogoUrl && (
                        <button
                          type="button"
                          onClick={() => setDeleteConfirmModal({ isOpen: true, type: 'logo' })}
                          className="px-3 py-2 rounded-lg bg-red-500/10 border border-red-500/30 text-red-400 hover:bg-red-500/20 text-xs font-mono font-bold uppercase flex items-center gap-1.5 transition-all"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                          <span>Delete Logo</span>
                        </button>
                      )}

                      {hasUnsavedLogoChanges && (
                        <button
                          type="button"
                          onClick={() => {
                            setBrandingLogoUrl(siteSettings.logoUrl || '');
                            setBrandingLogoAlt(siteSettings.logoAltText || `${siteSettings.artistName} Logo`);
                          }}
                          className="px-3 py-2 rounded-lg bg-white/5 border border-white/10 text-[#A9B0BB] hover:text-white text-xs font-mono uppercase flex items-center gap-1"
                        >
                          <RefreshCw className="w-3.5 h-3.5" />
                          <span>Reset</span>
                        </button>
                      )}
                    </div>

                    <button
                      type="button"
                      onClick={handleSaveLogo}
                      disabled={brandingSaving === 'logo'}
                      className="px-5 py-2.5 rounded-lg bg-[#D97706] hover:bg-[#F6B73C] text-black font-mono font-bold text-xs uppercase tracking-wider flex items-center gap-2 shadow-lg disabled:opacity-50 transition-all"
                    >
                      {brandingSaving === 'logo' ? (
                        <RefreshCw className="w-4 h-4 animate-spin" />
                      ) : (
                        <Save className="w-4 h-4" />
                      )}
                      <span>Save Logo</span>
                    </button>
                  </div>
                </div>

                {/* 2. ABOUT PROFILE IMAGE SECTION */}
                <div className="bg-[#1B2129] p-6 rounded-2xl border border-white/10 shadow-xl space-y-6 flex flex-col justify-between">
                  <div className="space-y-6">
                    <div className="flex items-center justify-between border-b border-white/10 pb-4">
                      <div className="flex items-center gap-2">
                        <div className="p-2 rounded-lg bg-[#F6B73C]/20 border border-[#F6B73C]">
                          <Camera className="w-5 h-5 text-[#F6B73C]" />
                        </div>
                        <div>
                          <h4 className="text-base font-bold text-white font-sans uppercase">2. About Profile Image</h4>
                          <span className="text-[10px] text-[#A9B0BB] font-mono">Updates portrait photograph in About Section</span>
                        </div>
                      </div>

                      <span className={`px-2.5 py-0.5 rounded text-[10px] font-mono font-bold uppercase ${
                        brandingPhotoUrl ? 'bg-[#16C784]/20 text-[#16C784] border border-[#16C784]/30' : 'bg-[#D97706]/20 text-[#F6B73C] border border-[#D97706]/30'
                      }`}>
                        {brandingPhotoUrl ? 'Custom Image' : 'Fallback Avatar'}
                      </span>
                    </div>

                    {/* LIVE PREVIEW FOR PROFILE PHOTO */}
                    <div className="space-y-3">
                      <label className="block text-[10px] font-mono text-[#D97706] uppercase tracking-wider font-bold">
                        Live Preview (About Section Frame)
                      </label>

                      <div className="p-4 bg-[#0E1014] rounded-xl border border-white/10 flex justify-center">
                        <div className="w-full max-w-[240px] aspect-[4/5] rounded-xl overflow-hidden border border-white/10 relative bg-[#161B22] flex items-center justify-center shadow-2xl">
                          {brandingPhotoUrl ? (
                            <img
                              src={brandingPhotoUrl}
                              alt="Profile Photograph Preview"
                              className="w-full h-full object-cover"
                              referrerPolicy="no-referrer"
                            />
                          ) : (
                            <div className="flex flex-col items-center justify-center p-6 text-center text-[#A9B0BB]">
                              <div className="w-16 h-16 rounded-full border-2 border-[#D97706]/40 flex items-center justify-center mb-2 bg-[#0E1014]">
                                <User className="w-8 h-8 text-[#D97706]" />
                              </div>
                              <span className="text-xs font-bold text-white">{siteSettings.artistName}</span>
                              <span className="text-[9px] text-[#D97706] font-mono uppercase mt-0.5">Silhouette Fallback</span>
                            </div>
                          )}

                          <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent pointer-events-none" />
                          <div className="absolute bottom-3 left-3 right-3 text-left">
                            <span className="block text-xs font-bold text-white font-heading">{siteSettings.artistName}</span>
                            <span className="block text-[9px] text-[#F6B73C] font-mono uppercase">{siteSettings.professionalTitle}</span>
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* INPUT CONTROLS FOR PROFILE PHOTO */}
                    <div className="space-y-4 pt-2 border-t border-white/10">
                      <div>
                        <label className="block text-[10px] font-mono text-[#A9B0BB] uppercase mb-1 font-bold">
                          Cloudinary Image URL
                        </label>
                        <div className="relative">
                          <input
                            type="text"
                            placeholder="https://res.cloudinary.com/.../artist_photo.jpg"
                            value={brandingPhotoUrl}
                            onChange={(e) => setBrandingPhotoUrl(e.target.value)}
                            className="w-full bg-[#0E1014] border border-[#D97706]/50 rounded-lg px-3 py-2 text-xs text-white font-mono focus:border-[#F6B73C] focus:outline-none pr-8"
                          />
                          {brandingPhotoUrl && (
                            <button
                              type="button"
                              onClick={() => setBrandingPhotoUrl('')}
                              className="absolute right-2 top-1/2 -translate-y-1/2 text-[#A9B0BB] hover:text-white"
                            >
                              <X className="w-3.5 h-3.5" />
                            </button>
                          )}
                        </div>
                      </div>

                      {/* File Upload Option */}
                      <div>
                        <label className="block text-[10px] font-mono text-[#A9B0BB] uppercase mb-1">
                          Or Select Local Profile Image File
                        </label>
                        <label className="flex items-center justify-center gap-2 p-2.5 bg-[#0E1014] border border-dashed border-white/20 rounded-lg cursor-pointer hover:border-[#D97706] transition-colors text-xs font-mono text-[#A9B0BB] hover:text-white">
                          <Upload className="w-4 h-4 text-[#D97706]" />
                          <span>Choose Photo File (JPG, PNG, WEBP)...</span>
                          <input
                            type="file"
                            accept="image/*"
                            onChange={handlePhotoFileUpload}
                            className="hidden"
                          />
                        </label>
                      </div>

                      {/* Alt Text Input */}
                      <div>
                        <label className="block text-[10px] font-mono text-[#A9B0BB] uppercase mb-1">
                          Photo Alt Text
                        </label>
                        <input
                          type="text"
                          value={brandingPhotoAlt}
                          onChange={(e) => setBrandingPhotoAlt(e.target.value)}
                          className="w-full bg-[#0E1014] border border-white/10 rounded-lg px-3 py-2 text-xs text-white font-sans"
                        />
                      </div>
                    </div>
                  </div>

                  {/* ACTION BUTTONS FOR PROFILE PHOTO */}
                  <div className="pt-4 border-t border-white/10 flex flex-wrap items-center justify-between gap-3">
                    <div className="flex items-center gap-2">
                      {brandingPhotoUrl && (
                        <button
                          type="button"
                          onClick={() => setDeleteConfirmModal({ isOpen: true, type: 'photo' })}
                          className="px-3 py-2 rounded-lg bg-red-500/10 border border-red-500/30 text-red-400 hover:bg-red-500/20 text-xs font-mono font-bold uppercase flex items-center gap-1.5 transition-all"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                          <span>Delete Image</span>
                        </button>
                      )}

                      {hasUnsavedPhotoChanges && (
                        <button
                          type="button"
                          onClick={() => {
                            setBrandingPhotoUrl(siteSettings.artistPhotoUrl || '');
                            setBrandingPhotoAlt(siteSettings.photoAltText || `${siteSettings.artistName} Portrait`);
                          }}
                          className="px-3 py-2 rounded-lg bg-white/5 border border-white/10 text-[#A9B0BB] hover:text-white text-xs font-mono uppercase flex items-center gap-1"
                        >
                          <RefreshCw className="w-3.5 h-3.5" />
                          <span>Reset</span>
                        </button>
                      )}
                    </div>

                    <button
                      type="button"
                      onClick={handleSavePhoto}
                      disabled={brandingSaving === 'photo'}
                      className="px-5 py-2.5 rounded-lg bg-[#D97706] hover:bg-[#F6B73C] text-black font-mono font-bold text-xs uppercase tracking-wider flex items-center gap-2 shadow-lg disabled:opacity-50 transition-all"
                    >
                      {brandingSaving === 'photo' ? (
                        <RefreshCw className="w-4 h-4 animate-spin" />
                      ) : (
                        <Save className="w-4 h-4" />
                      )}
                      <span>Save Profile Image</span>
                    </button>
                  </div>
                </div>

                {/* 3. RESUME (PDF) SECTION */}
                <div className="bg-[#1B2129] p-6 rounded-2xl border border-white/10 shadow-xl space-y-6 flex flex-col justify-between">
                  <div className="space-y-6">
                    <div className="flex items-center justify-between border-b border-white/10 pb-4">
                      <div className="flex items-center gap-2">
                        <div className="p-2 rounded-lg bg-[#16C784]/20 border border-[#16C784]">
                          <FileText className="w-5 h-5 text-[#16C784]" />
                        </div>
                        <div>
                          <h4 className="text-base font-bold text-white font-sans uppercase">3. Resume (PDF)</h4>
                          <span className="text-[10px] text-[#A9B0BB] font-mono">Powers "Download Resume" buttons across the entire website</span>
                        </div>
                      </div>

                      <span className={`px-2.5 py-0.5 rounded text-[10px] font-mono font-bold uppercase ${
                        brandingResumeUrl ? 'bg-[#16C784]/20 text-[#16C784] border border-[#16C784]/30' : 'bg-[#D97706]/20 text-[#F6B73C] border border-[#D97706]/30'
                      }`}>
                        {brandingResumeUrl ? 'PDF Active' : 'No PDF Set'}
                      </span>
                    </div>

                    {/* RESUME PREVIEW FRAME */}
                    <div className="space-y-3">
                      <label className="block text-[10px] font-mono text-[#D97706] uppercase tracking-wider font-bold">
                        Resume Status & Live Link Preview
                      </label>

                      <div className="p-4 bg-[#0E1014] rounded-xl border border-white/10 space-y-3">
                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-2">
                            <FileText className="w-5 h-5 text-[#16C784]" />
                            <div className="overflow-hidden">
                              <span className="block text-xs font-bold text-white font-mono truncate">{brandingResumeFileName}</span>
                              <span className="block text-[10px] text-[#A9B0BB] font-mono truncate max-w-xs">
                                {brandingResumeUrl ? brandingResumeUrl : 'No Cloudinary PDF URL configured'}
                              </span>
                            </div>
                          </div>

                          {brandingResumeUrl && (
                            <a
                              href={brandingResumeUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="px-3 py-1.5 rounded bg-[#161B22] border border-white/10 text-xs font-mono text-[#16C784] hover:text-white flex items-center gap-1 transition-all shrink-0 ml-2"
                            >
                              <span>Test Link</span>
                            </a>
                          )}
                        </div>
                      </div>
                    </div>

                    {/* INPUT CONTROLS FOR RESUME */}
                    <div className="space-y-4 pt-2 border-t border-white/10">
                      <div>
                        <label className="block text-[10px] font-mono text-[#A9B0BB] uppercase mb-1 font-bold">
                          Cloudinary Resume PDF URL
                        </label>
                        <div className="relative">
                          <input
                            type="text"
                            placeholder="https://res.cloudinary.com/.../suraj_hedaoo_resume.pdf"
                            value={brandingResumeUrl}
                            onChange={(e) => setBrandingResumeUrl(e.target.value)}
                            className="w-full bg-[#0E1014] border border-[#16C784]/50 rounded-lg px-3 py-2 text-xs text-white font-mono focus:border-[#16C784] focus:outline-none pr-8"
                          />
                          {brandingResumeUrl && (
                            <button
                              type="button"
                              onClick={() => setBrandingResumeUrl('')}
                              className="absolute right-2 top-1/2 -translate-y-1/2 text-[#A9B0BB] hover:text-white"
                            >
                              <X className="w-3.5 h-3.5" />
                            </button>
                          )}
                        </div>
                      </div>

                      <div>
                        <label className="block text-[10px] font-mono text-[#A9B0BB] uppercase mb-1">
                          Resume Display Filename
                        </label>
                        <input
                          type="text"
                          value={brandingResumeFileName}
                          onChange={(e) => setBrandingResumeFileName(e.target.value)}
                          className="w-full bg-[#0E1014] border border-white/10 rounded-lg px-3 py-2 text-xs text-white font-mono"
                        />
                      </div>
                    </div>
                  </div>

                  {/* ACTION BUTTONS FOR RESUME */}
                  <div className="pt-4 border-t border-white/10 flex flex-wrap items-center justify-between gap-3">
                    <div className="flex items-center gap-2">
                      {brandingResumeUrl && (
                        <button
                          type="button"
                          onClick={() => setDeleteConfirmModal({ isOpen: true, type: 'resume' })}
                          className="px-3 py-2 rounded-lg bg-red-500/10 border border-red-500/30 text-red-400 hover:bg-red-500/20 text-xs font-mono font-bold uppercase flex items-center gap-1.5 transition-all"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                          <span>Clear Resume</span>
                        </button>
                      )}

                      {hasUnsavedResumeChanges && (
                        <button
                          type="button"
                          onClick={() => {
                            setBrandingResumeUrl(siteSettings.resumeUrl || '');
                            setBrandingResumeFileName(siteSettings.resumeFileName || 'Suraj_Hedaoo_3D_Artist_Resume.pdf');
                          }}
                          className="px-3 py-2 rounded-lg bg-white/5 border border-white/10 text-[#A9B0BB] hover:text-white text-xs font-mono uppercase flex items-center gap-1"
                        >
                          <RefreshCw className="w-3.5 h-3.5" />
                          <span>Reset</span>
                        </button>
                      )}
                    </div>

                    <button
                      type="button"
                      onClick={handleSaveResume}
                      disabled={brandingSaving === 'resume'}
                      className="px-5 py-2.5 rounded-lg bg-[#16C784] hover:bg-[#12A16A] text-black font-mono font-bold text-xs uppercase tracking-wider flex items-center gap-2 shadow-lg disabled:opacity-50 transition-all"
                    >
                      {brandingSaving === 'resume' ? (
                        <RefreshCw className="w-4 h-4 animate-spin" />
                      ) : (
                        <Save className="w-4 h-4" />
                      )}
                      <span>Save Resume</span>
                    </button>
                  </div>
                </div>

                {/* 4. SOCIAL PROFILES SECTION */}
                <div className="bg-[#1B2129] p-6 rounded-2xl border border-white/10 shadow-xl space-y-6 flex flex-col justify-between">
                  <div className="space-y-6">
                    <div className="flex items-center justify-between border-b border-white/10 pb-4">
                      <div className="flex items-center gap-2">
                        <div className="p-2 rounded-lg bg-[#D97706]/20 border border-[#D97706]">
                          <Globe className="w-5 h-5 text-[#F6B73C]" />
                        </div>
                        <div>
                          <h4 className="text-base font-bold text-white font-sans uppercase">4. Social Profiles</h4>
                          <span className="text-[10px] text-[#A9B0BB] font-mono">Allowed platforms: Instagram, YouTube, ArtStation, Behance</span>
                        </div>
                      </div>

                      <span className="px-2.5 py-0.5 rounded text-[10px] font-mono font-bold uppercase bg-[#D97706]/20 text-[#F6B73C] border border-[#D97706]/30">
                        4 Platforms Only
                      </span>
                    </div>

                    {/* THE FOUR PLATFORM INPUTS */}
                    <div className="space-y-4">
                      {/* Instagram */}
                      <div className="p-3 bg-[#0E1014] rounded-xl border border-white/10 space-y-2">
                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-2">
                            <SocialIcon platform="Instagram" className="w-4 h-4 text-[#D97706]" />
                            <span className="text-xs font-bold text-white font-sans">Instagram</span>
                          </div>
                          {brandingInstagram && (
                            <a
                              href={brandingInstagram}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="text-[10px] font-mono text-[#F6B73C] hover:underline flex items-center gap-1"
                            >
                              <span>Test Link</span>
                            </a>
                          )}
                        </div>
                        <input
                          type="url"
                          placeholder="https://www.instagram.com/your_handle"
                          value={brandingInstagram}
                          onChange={(e) => setBrandingInstagram(e.target.value)}
                          className="w-full bg-[#161B22] border border-white/10 rounded-lg px-3 py-2 text-xs text-white font-mono focus:border-[#D97706] focus:outline-none"
                        />
                      </div>

                      {/* YouTube */}
                      <div className="p-3 bg-[#0E1014] rounded-xl border border-white/10 space-y-2">
                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-2">
                            <SocialIcon platform="YouTube" className="w-4 h-4 text-[#D97706]" />
                            <span className="text-xs font-bold text-white font-sans">YouTube</span>
                          </div>
                          {brandingYoutube && (
                            <a
                              href={brandingYoutube}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="text-[10px] font-mono text-[#F6B73C] hover:underline flex items-center gap-1"
                            >
                              <span>Test Link</span>
                            </a>
                          )}
                        </div>
                        <input
                          type="url"
                          placeholder="https://www.youtube.com/@your_channel"
                          value={brandingYoutube}
                          onChange={(e) => setBrandingYoutube(e.target.value)}
                          className="w-full bg-[#161B22] border border-white/10 rounded-lg px-3 py-2 text-xs text-white font-mono focus:border-[#D97706] focus:outline-none"
                        />
                      </div>

                      {/* ArtStation */}
                      <div className="p-3 bg-[#0E1014] rounded-xl border border-white/10 space-y-2">
                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-2">
                            <SocialIcon platform="ArtStation" className="w-4 h-4 text-[#D97706]" />
                            <span className="text-xs font-bold text-white font-sans">ArtStation</span>
                          </div>
                          {brandingArtstation && (
                            <a
                              href={brandingArtstation}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="text-[10px] font-mono text-[#F6B73C] hover:underline flex items-center gap-1"
                            >
                              <span>Test Link</span>
                            </a>
                          )}
                        </div>
                        <input
                          type="url"
                          placeholder="https://www.artstation.com/your_handle"
                          value={brandingArtstation}
                          onChange={(e) => setBrandingArtstation(e.target.value)}
                          className="w-full bg-[#161B22] border border-white/10 rounded-lg px-3 py-2 text-xs text-white font-mono focus:border-[#D97706] focus:outline-none"
                        />
                      </div>

                      {/* Behance */}
                      <div className="p-3 bg-[#0E1014] rounded-xl border border-white/10 space-y-2">
                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-2">
                            <SocialIcon platform="Behance" className="w-4 h-4 text-[#D97706]" />
                            <span className="text-xs font-bold text-white font-sans">Behance</span>
                          </div>
                          {brandingBehance && (
                            <a
                              href={brandingBehance}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="text-[10px] font-mono text-[#F6B73C] hover:underline flex items-center gap-1"
                            >
                              <span>Test Link</span>
                            </a>
                          )}
                        </div>
                        <input
                          type="url"
                          placeholder="https://www.behance.net/your_handle"
                          value={brandingBehance}
                          onChange={(e) => setBrandingBehance(e.target.value)}
                          className="w-full bg-[#161B22] border border-white/10 rounded-lg px-3 py-2 text-xs text-white font-mono focus:border-[#D97706] focus:outline-none"
                        />
                      </div>
                    </div>
                  </div>

                  {/* ACTION BUTTONS FOR SOCIAL PROFILES */}
                  <div className="pt-4 border-t border-white/10 flex flex-wrap items-center justify-between gap-3">
                    <div className="flex items-center gap-2">
                      {hasUnsavedSocialChanges && (
                        <button
                          type="button"
                          onClick={() => {
                            setBrandingInstagram(getSocialUrl('Instagram') || '');
                            setBrandingYoutube(getSocialUrl('YouTube') || '');
                            setBrandingArtstation(getSocialUrl('ArtStation') || '');
                            setBrandingBehance(getSocialUrl('Behance') || '');
                          }}
                          className="px-3 py-2 rounded-lg bg-white/5 border border-white/10 text-[#A9B0BB] hover:text-white text-xs font-mono uppercase flex items-center gap-1"
                        >
                          <RefreshCw className="w-3.5 h-3.5" />
                          <span>Reset</span>
                        </button>
                      )}
                    </div>

                    <button
                      type="button"
                      onClick={handleSaveSocials}
                      disabled={brandingSaving === 'socials'}
                      className="px-5 py-2.5 rounded-lg bg-[#D97706] hover:bg-[#F6B73C] text-black font-mono font-bold text-xs uppercase tracking-wider flex items-center gap-2 shadow-lg disabled:opacity-50 transition-all"
                    >
                      {brandingSaving === 'socials' ? (
                        <RefreshCw className="w-4 h-4 animate-spin" />
                      ) : (
                        <Save className="w-4 h-4" />
                      )}
                      <span>Save Social Profiles</span>
                    </button>
                  </div>
                </div>
              </div>

              {/* PERSISTENT AUDIT METADATA FOOTER */}
              <div className="p-4 bg-[#161B22] rounded-xl border border-white/10 flex flex-col sm:flex-row items-center justify-between text-xs font-mono text-[#A9B0BB] gap-2">
                <div className="flex items-center gap-2">
                  <Shield className="w-4 h-4 text-[#D97706]" />
                  <span>Branding Audit Record:</span>
                  <span className="text-white">Last Modified: {siteSettings.updatedDate || 'Default Initialization'}</span>
                </div>
                <div>
                  <span>Updated By Admin: </span>
                  <span className="text-[#F6B73C] font-bold">{siteSettings.updatedBy || userState?.username || 'suraj.hedaoo'}</span>
                </div>
              </div>
            </div>
          ) : (
            /* ACCESS RESTRICTED SCREEN FOR NON-ADMINS */
            <div className="bg-[#1B2129] border border-red-500/30 rounded-2xl p-12 text-center space-y-4 max-w-2xl mx-auto shadow-2xl">
              <div className="w-16 h-16 rounded-full bg-red-500/10 border border-red-500/30 flex items-center justify-center mx-auto">
                <Lock className="w-8 h-8 text-red-400" />
              </div>
              <h3 className="text-2xl font-bold text-white font-sans uppercase">Administrator Authentication Required</h3>
              <p className="text-xs text-[#A9B0BB] font-mono leading-relaxed">
                Branding & Assets management is restricted exclusively to authenticated Administrators. You are currently logged in with guest / viewer privileges.
              </p>
            </div>
          )}
        </div>
      )}

      {/* FULL RESPONSIVE PROJECT EDITOR MODAL */}
      <ProjectEditorModal
        isOpen={showProjectModal}
        onClose={() => setShowProjectModal(false)}
        onSave={(savedProject) => {
          if (editingProject) {
            onUpdateProject(savedProject);
          } else {
            onAddProject(savedProject);
          }
        }}
        editingProject={editingProject}
        categories={categories}
        onShowToast={onShowToast}
      />

      {/* DYNAMIC CATEGORY MODAL */}
      {showCategoryModal && (
        <div className="fixed inset-0 z-[9996] flex items-center justify-center p-4">
          <div className="fixed inset-0 bg-black/80 backdrop-blur-md" onClick={() => setShowCategoryModal(false)} />

          <div className="relative w-full max-w-md bg-[#161B22] border border-white/10 rounded-2xl p-6 z-10">
            <div className="flex items-center justify-between mb-4 border-b border-white/10 pb-3">
              <h3 className="text-base font-bold text-[#F5F7FA] font-sans">
                {editingCategory ? 'Edit Category' : 'Create New Category'}
              </h3>
              <button onClick={() => setShowCategoryModal(false)} className="text-[#A9B0BB] hover:text-white">
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSaveCategory} className="space-y-4">
              <div>
                <label className="block text-[10px] font-mono text-[#A9B0BB] uppercase mb-1">Category Name</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. LookDev & Shader Art"
                  value={categoryForm.name}
                  onChange={(e) => setCategoryForm({ ...categoryForm, name: e.target.value })}
                  className="w-full bg-[#0E1014] border border-white/10 rounded px-3 py-2 text-xs text-white"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-[10px] font-mono text-[#A9B0BB] uppercase mb-1">Icon (Emoji)</label>
                  <input
                    type="text"
                    placeholder="🎨"
                    value={categoryForm.icon}
                    onChange={(e) => setCategoryForm({ ...categoryForm, icon: e.target.value })}
                    className="w-full bg-[#0E1014] border border-white/10 rounded px-3 py-2 text-xs text-white"
                  />
                </div>

                <div>
                  <label className="block text-[10px] font-mono text-[#A9B0BB] uppercase mb-1">Slug</label>
                  <input
                    type="text"
                    placeholder="lookdev"
                    value={categoryForm.slug}
                    onChange={(e) => setCategoryForm({ ...categoryForm, slug: e.target.value })}
                    className="w-full bg-[#0E1014] border border-white/10 rounded px-3 py-2 text-xs text-white font-mono"
                  />
                </div>
              </div>

              <div>
                <label className="block text-[10px] font-mono text-[#A9B0BB] uppercase mb-1">Description</label>
                <textarea
                  rows={2}
                  value={categoryForm.description}
                  onChange={(e) => setCategoryForm({ ...categoryForm, description: e.target.value })}
                  className="w-full bg-[#0E1014] border border-white/10 rounded px-3 py-2 text-xs text-white"
                />
              </div>

              <button
                type="submit"
                className="w-full py-2.5 rounded bg-[#D97706] hover:bg-[#F6B73C] text-black font-mono font-bold text-xs uppercase mt-2"
              >
                Save Category
              </button>
            </form>
          </div>
        </div>
      )}

      {/* BRANDING ASSET DELETE CONFIRMATION MODAL */}
      {deleteConfirmModal.isOpen && (
        <div className="fixed inset-0 z-[9999] flex items-center justify-center p-4">
          <div
            className="fixed inset-0 bg-black/85 backdrop-blur-md"
            onClick={() => setDeleteConfirmModal({ isOpen: false, type: null })}
          />

          <div className="relative w-full max-w-md bg-[#161B22] border border-red-500/30 rounded-2xl p-6 z-10 shadow-2xl space-y-4">
            <div className="flex items-center gap-3 border-b border-white/10 pb-3">
              <div className="w-10 h-10 rounded-full bg-red-500/10 border border-red-500/30 flex items-center justify-center shrink-0">
                <AlertTriangle className="w-5 h-5 text-red-400" />
              </div>
              <div>
                <h3 className="text-base font-bold text-white font-sans uppercase">
                  Confirm Branding Asset Removal
                </h3>
                <span className="text-[10px] text-red-400 font-mono">Irreversible Action</span>
              </div>
            </div>

            <p className="text-xs text-[#A9B0BB] font-sans leading-relaxed">
              Are you sure you want to clear/delete the{' '}
              <strong className="text-white">
                {deleteConfirmModal.type === 'logo'
                  ? 'Website Logo'
                  : deleteConfirmModal.type === 'photo'
                  ? 'About Profile Image'
                  : 'Resume PDF URL'}
              </strong>{' '}
              from Firestore? The website will revert back to displaying default fallback rendering until updated.
            </p>

            <div className="pt-2 flex items-center justify-end gap-3">
              <button
                type="button"
                onClick={() => setDeleteConfirmModal({ isOpen: false, type: null })}
                className="px-4 py-2 rounded-lg bg-white/5 hover:bg-white/10 text-white font-mono text-xs uppercase"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={handleConfirmDelete}
                disabled={brandingSaving}
                className="px-5 py-2.5 rounded-lg bg-red-600 hover:bg-red-500 text-white font-mono font-bold text-xs uppercase flex items-center gap-2 shadow-lg disabled:opacity-50"
              >
                {brandingSaving ? (
                  <RefreshCw className="w-4 h-4 animate-spin" />
                ) : (
                  <Trash2 className="w-4 h-4" />
                )}
                <span>Confirm Removal</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};

