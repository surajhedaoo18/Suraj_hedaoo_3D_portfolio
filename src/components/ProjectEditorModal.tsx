import React, { useState, useEffect } from 'react';
import { createPortal } from 'react-dom';
import { motion, AnimatePresence } from 'motion/react';
import {
  X,
  Plus,
  Trash2,
  ArrowUp,
  ArrowDown,
  Layers,
  Box,
  FileText,
  Image as ImageIcon,
  Film,
  Globe,
  Save,
  Sparkles,
  Sliders,
  Check,
  CheckCircle2,
  Cpu,
  Search,
  Tag,
  RefreshCw
} from 'lucide-react';
import { Project, CategoryItem, ProjectMediaItem, PassType } from '../types';

interface ProjectEditorModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSave: (project: Project) => Promise<boolean | void> | boolean | void;
  editingProject: Project | null;
  categories: CategoryItem[];
  onShowToast?: (type: 'success' | 'error' | 'info', title: string, desc?: string) => void;
}

const DEFAULT_PASSES = {
  final: 'https://images.unsplash.com/photo-1518709268805-4e9042af9f23?q=80&w=1600&auto=format&fit=crop',
  wireframe: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?q=80&w=1600&auto=format&fit=crop',
  albedo: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?q=80&w=1600&auto=format&fit=crop',
  normal: 'https://images.unsplash.com/photo-1579783900882-c0d3dad7b119?q=80&w=1600&auto=format&fit=crop',
  lighting: 'https://images.unsplash.com/photo-1509198397868-475647b2a1e5?q=80&w=1600&auto=format&fit=crop',
};

const blankProjectForm = (categories: CategoryItem[]): Project => ({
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
  videoUrl: '',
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
  passes: { ...DEFAULT_PASSES },
  gallery: [
    {
      id: `m-${Date.now()}-1`,
      type: 'image',
      url: 'https://images.unsplash.com/photo-1518709268805-4e9042af9f23?q=80&w=1600&auto=format&fit=crop',
      caption: 'Hero Render — Key Shot',
      description: 'Primary camera perspective highlighting lighting and assets.',
      altText: 'Hero render view',
      displayOrder: 1,
    },
  ],
  artisticNotes: ['Modular construction for real-time engine efficiency and seamless tiling.'],
  date: new Date().toLocaleString('en-US', { month: 'long', year: 'numeric' }),
  viewsCount: 0,
  likesCount: 0,
  seo: {
    metaTitle: '',
    metaDescription: '',
    ogImage: '',
  },
});

export const ProjectEditorModal: React.FC<ProjectEditorModalProps> = ({
  isOpen,
  onClose,
  onSave,
  editingProject,
  categories,
  onShowToast,
}) => {
  const [formData, setFormData] = useState<Project>(() =>
    editingProject ? { ...editingProject } : blankProjectForm(categories)
  );
  const [softwareInput, setSoftwareInput] = useState('');
  const [tagsInput, setTagsInput] = useState('');
  const [mapTypesInput, setMapTypesInput] = useState('');
  const [activeTabSection, setActiveTabSection] = useState<'all' | 'basic' | 'media'>('all');
  const [isSaving, setIsSaving] = useState(false);

  // Prevent background page scrolling when modal is open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [isOpen]);

  // Handle ESC key press to close modal
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isOpen) {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  // Re-initialize state when editingProject or isOpen changes
  useEffect(() => {
    if (isOpen) {
      if (editingProject) {
        setFormData({
          ...editingProject,
          passes: { ...DEFAULT_PASSES, ...(editingProject.passes || {}) },
          specs: {
            polyCount: '120,000 Tris',
            triangles: '120,000',
            textureResolution: '4096 x 4096 (PBR)',
            mapTypes: ['Albedo', 'Normal', 'Roughness', 'AO'],
            renderEngine: 'Unreal Engine 5',
            targetPipeline: 'Game-Ready Environment',
            ...(editingProject.specs || {}),
          },
          seo: {
            metaTitle: '',
            metaDescription: '',
            ogImage: '',
            ...(editingProject.seo || {}),
          },
        });
        setSoftwareInput((editingProject.software || []).join(', '));
        setTagsInput((editingProject.tags || []).join(', '));
        setMapTypesInput((editingProject.specs?.mapTypes || []).join(', '));
      } else {
        const blank = blankProjectForm(categories);
        setFormData(blank);
        setSoftwareInput(blank.software.join(', '));
        setTagsInput(blank.tags.join(', '));
        setMapTypesInput(blank.specs.mapTypes.join(', '));
      }
    }
  }, [isOpen, editingProject, categories]);

  if (!isOpen) return null;

  // Form Submit Handler
  const handleSubmit = async (e: React.FormEvent, targetStatus?: 'published' | 'draft') => {
    e.preventDefault();
    if (!formData.title.trim()) {
      if (onShowToast) {
        onShowToast('error', 'Project Title Required', 'Please enter a project title before saving.');
      }
      return;
    }

    setIsSaving(true);
    try {
      const matchedCat = categories.find((c) => c.slug === formData.category);
      const categoryLabel = matchedCat ? matchedCat.name : formData.categoryLabel || 'Environment Art';

      const projectToSave: Project = {
        ...formData,
        status: targetStatus || formData.status || 'published',
        slug: formData.slug.trim() || formData.title.toLowerCase().replace(/[^a-z0-9]+/g, '-'),
        categoryLabel,
        software: softwareInput
          .split(',')
          .map((s) => s.trim())
          .filter(Boolean),
        tags: tagsInput
          .split(',')
          .map((t) => t.trim())
          .filter(Boolean),
        specs: {
          ...formData.specs,
          mapTypes: mapTypesInput
            .split(',')
            .map((m) => m.trim())
            .filter(Boolean),
        },
      };

      const result = await onSave(projectToSave);
      if (result !== false) {
        onClose();
      }
    } catch (err) {
      console.error('Save failed in modal:', err);
    } finally {
      setIsSaving(false);
    }
  };

  // Media Gallery Handlers
  const handleAddMediaItem = () => {
    const newItem: ProjectMediaItem = {
      id: `media-${Date.now()}`,
      type: 'image',
      url: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?q=80&w=1600&auto=format&fit=crop',
      caption: 'Render Breakdown Angle',
      description: 'Detail overview of mesh & textures.',
      displayOrder: (formData.gallery || []).length + 1,
    };
    setFormData((prev) => ({
      ...prev,
      gallery: [...(prev.gallery || []), newItem],
    }));
  };

  const handleUpdateMediaItem = (index: number, updated: Partial<ProjectMediaItem>) => {
    const gallery = [...(formData.gallery || [])];
    gallery[index] = { ...gallery[index], ...updated };
    setFormData((prev) => ({ ...prev, gallery }));
  };

  const handleRemoveMediaItem = (index: number) => {
    const gallery = (formData.gallery || []).filter((_, i) => i !== index);
    setFormData((prev) => ({ ...prev, gallery }));
  };

  const handleMoveMediaItem = (index: number, direction: 'up' | 'down') => {
    const gallery = [...(formData.gallery || [])];
    const targetIdx = direction === 'up' ? index - 1 : index + 1;
    if (targetIdx < 0 || targetIdx >= gallery.length) return;
    const temp = gallery[index];
    gallery[index] = gallery[targetIdx];
    gallery[targetIdx] = temp;
    gallery.forEach((item, idx) => (item.displayOrder = idx + 1));
    setFormData((prev) => ({ ...prev, gallery }));
  };

  // Artistic Notes Handlers
  const handleAddArtisticNote = () => {
    setFormData((prev) => ({
      ...prev,
      artisticNotes: [...(prev.artisticNotes || []), 'New workflow & artistic detail note.'],
    }));
  };

  const handleUpdateArtisticNote = (index: number, text: string) => {
    const notes = [...(formData.artisticNotes || [])];
    notes[index] = text;
    setFormData((prev) => ({ ...prev, artisticNotes: notes }));
  };

  const handleRemoveArtisticNote = (index: number) => {
    const notes = (formData.artisticNotes || []).filter((_, i) => i !== index);
    setFormData((prev) => ({ ...prev, artisticNotes: notes }));
  };

  return createPortal(
    <AnimatePresence>
      <div
        className="fixed inset-0 z-[99999] flex items-center justify-center p-2 sm:p-4 md:p-6 overflow-hidden"
        role="dialog"
        aria-modal="true"
        aria-labelledby="modal-title"
      >
        {/* Semi-transparent Dark Backdrop */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 bg-black/80 backdrop-blur-md cursor-pointer"
        />

        {/* Modal Window Container */}
        <motion.div
          initial={{ opacity: 0, scale: 0.96, y: 15 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.96, y: 15 }}
          transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
          className="relative w-[95vw] max-w-[1400px] h-[92vh] max-h-[95vh] bg-[#161B22] border border-white/10 rounded-2xl shadow-2xl overflow-hidden z-10 flex flex-col my-auto"
        >
          {/* FIXED STICKY MODAL HEADER */}
          <div className="flex-shrink-0 flex items-center justify-between px-4 sm:px-6 py-3.5 border-b border-white/10 bg-[#0E1014] z-20">
            <div className="flex items-center gap-3 min-w-0">
              <div className="p-2 rounded-lg bg-[#D97706]/20 border border-[#D97706] shrink-0">
                <Sparkles className="w-5 h-5 text-[#F6B73C]" />
              </div>
              <div className="min-w-0">
                <h3 id="modal-title" className="text-base sm:text-lg font-bold text-[#F5F7FA] font-sans truncate">
                  {editingProject ? 'Edit Portfolio Project' : 'Create New Portfolio Project'}
                </h3>
                <p className="text-[11px] font-mono text-[#A9B0BB] truncate">
                  {editingProject ? `ID: ${formData.id}` : 'Fill in the fields below to publish to your 3D portfolio.'}
                </p>
              </div>
            </div>

            <div className="flex items-center gap-2 shrink-0">
              <span className="hidden sm:inline-block px-2.5 py-1 rounded bg-[#1B2129] border border-white/10 text-[10px] font-mono text-[#A9B0BB]">
                ESC to close
              </span>
              <button
                type="button"
                onClick={onClose}
                className="p-2 text-[#A9B0BB] hover:text-white hover:bg-white/10 rounded-lg transition-colors"
                aria-label="Close Modal"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
          </div>

          {/* SECTION QUICK FILTER TABS JUMP BAR */}
          <div className="flex-shrink-0 flex items-center gap-1 sm:gap-2 px-4 sm:px-6 py-2 bg-[#12161D] border-b border-white/5 overflow-x-auto no-scrollbar text-xs font-mono z-10">
            <span className="text-[#A9B0BB] text-[10px] uppercase mr-1 hidden md:inline">Jump to:</span>
            {[
              { id: 'all', label: 'All Sections' },
              { id: 'basic', label: '1. Basic Info & Software Stack' },
              { id: 'media', label: '2. Cover, Video & Gallery' },
            ].map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveTabSection(tab.id as any)}
                className={`px-3 py-1 rounded-md whitespace-nowrap transition-colors ${
                  activeTabSection === tab.id
                    ? 'bg-[#D97706]/20 text-[#F6B73C] border border-[#D97706]/40 font-bold'
                    : 'text-[#A9B0BB] hover:text-white hover:bg-white/5'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          {/* SCROLLABLE MODAL FORM BODY */}
          <form
            id="project-editor-form"
            onSubmit={(e) => handleSubmit(e)}
            className="flex-1 overflow-y-auto p-4 sm:p-6 space-y-6 scroll-smooth min-h-0"
          >
            {/* 1. BASIC INFORMATION & TAXONOMY */}
            {(activeTabSection === 'all' || activeTabSection === 'basic') && (
              <div className="bg-[#1B2129] p-4 sm:p-5 rounded-xl border border-white/10 space-y-4 shadow-lg">
                <div className="flex items-center justify-between border-b border-white/10 pb-2.5">
                  <h4 className="text-xs font-mono text-[#F6B73C] uppercase tracking-wider font-bold flex items-center gap-2">
                    <FileText className="w-4 h-4 text-[#D97706]" />
                    <span>1. Basic Project Details & Taxonomy</span>
                  </h4>
                  <span className="text-[10px] font-mono text-[#A9B0BB]">Core metadata</span>
                </div>

                {/* Title & Slug */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-[10px] font-mono text-[#A9B0BB] uppercase mb-1">
                      Project Title <span className="text-red-400">*</span>
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. Forgotten Ancient Sanctuary"
                      value={formData.title}
                      onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                      className="w-full bg-[#0E1014] border border-white/10 rounded-lg px-3.5 py-2.5 text-xs sm:text-sm text-white focus:border-[#D97706] focus:outline-none transition-colors"
                    />
                  </div>

                  <div>
                    <label className="block text-[10px] font-mono text-[#A9B0BB] uppercase mb-1">
                      URL Slug
                    </label>
                    <input
                      type="text"
                      placeholder="e.g. forgotten-ancient-sanctuary"
                      value={formData.slug}
                      onChange={(e) => setFormData({ ...formData, slug: e.target.value })}
                      className="w-full bg-[#0E1014] border border-white/10 rounded-lg px-3.5 py-2.5 text-xs sm:text-sm text-white font-mono focus:border-[#D97706] focus:outline-none transition-colors"
                    />
                  </div>
                </div>

                {/* Category, Status, Featured */}
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <div>
                    <label className="block text-[10px] font-mono text-[#A9B0BB] uppercase mb-1">
                      Category
                    </label>
                    <select
                      value={formData.category}
                      onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                      className="w-full bg-[#0E1014] border border-white/10 rounded-lg px-3.5 py-2.5 text-xs sm:text-sm text-white focus:border-[#D97706] focus:outline-none transition-colors"
                    >
                      {categories.map((c) => (
                        <option key={c.id} value={c.slug}>
                          {c.icon} {c.name}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="block text-[10px] font-mono text-[#A9B0BB] uppercase mb-1">
                      Publication Status
                    </label>
                    <select
                      value={formData.status || 'published'}
                      onChange={(e) => setFormData({ ...formData, status: e.target.value as any })}
                      className="w-full bg-[#0E1014] border border-white/10 rounded-lg px-3.5 py-2.5 text-xs sm:text-sm text-white focus:border-[#D97706] focus:outline-none transition-colors"
                    >
                      <option value="published">🟢 Published</option>
                      <option value="draft">🟡 Draft</option>
                      <option value="archived">🔴 Archived</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-[10px] font-mono text-[#A9B0BB] uppercase mb-1">
                      Featured Setting
                    </label>
                    <div className="pt-0.5">
                      <label className="inline-flex items-center gap-2.5 cursor-pointer text-xs font-mono text-white p-2.5 rounded-lg bg-[#0E1014] border border-white/10 w-full hover:border-white/20 transition-colors">
                        <input
                          type="checkbox"
                          checked={formData.featured}
                          onChange={(e) => setFormData({ ...formData, featured: e.target.checked })}
                          className="w-4 h-4 rounded border-white/20 bg-black text-[#D97706] focus:ring-0 focus:ring-offset-0 cursor-pointer"
                        />
                        <span className={formData.featured ? 'text-[#F6B73C] font-bold' : 'text-[#A9B0BB]'}>
                          Feature on Hero / Carousel
                        </span>
                      </label>
                    </div>
                  </div>
                </div>

                {/* Short Description */}
                <div>
                  <label className="block text-[10px] font-mono text-[#A9B0BB] uppercase mb-1">
                    Short Description (1-2 Sentences for Portfolio Grid Cards)
                  </label>
                  <input
                    type="text"
                    placeholder="Brief high-impact tagline summarizing the environment..."
                    value={formData.shortDescription}
                    onChange={(e) => setFormData({ ...formData, shortDescription: e.target.value })}
                    className="w-full bg-[#0E1014] border border-white/10 rounded-lg px-3.5 py-2.5 text-xs sm:text-sm text-white focus:border-[#D97706] focus:outline-none transition-colors"
                  />
                </div>

                {/* Full Description */}
                <div>
                  <label className="block text-[10px] font-mono text-[#A9B0BB] uppercase mb-1">
                    Full Narrative Description (Supports paragraphs & detailed breakdown)
                  </label>
                  <textarea
                    rows={4}
                    placeholder="Comprehensive project narrative detailing inspiration, technical execution, lighting, and modeling..."
                    value={formData.fullDescription}
                    onChange={(e) => setFormData({ ...formData, fullDescription: e.target.value })}
                    className="w-full bg-[#0E1014] border border-white/10 rounded-lg px-3.5 py-2 text-xs sm:text-sm text-white font-sans focus:border-[#D97706] focus:outline-none transition-colors"
                  />
                </div>

                {/* Software Stack & Tags */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-[10px] font-mono text-[#A9B0BB] uppercase mb-1">
                      Software Stack (Comma separated)
                    </label>
                    <input
                      type="text"
                      value={softwareInput}
                      onChange={(e) => setSoftwareInput(e.target.value)}
                      placeholder="Unreal Engine 5, Autodesk Maya, Substance 3D Painter"
                      className="w-full bg-[#0E1014] border border-white/10 rounded-lg px-3.5 py-2.5 text-xs sm:text-sm text-white focus:border-[#D97706] focus:outline-none transition-colors"
                    />
                  </div>

                  <div>
                    <label className="block text-[10px] font-mono text-[#A9B0BB] uppercase mb-1">
                      Project Tags (Comma separated)
                    </label>
                    <input
                      type="text"
                      value={tagsInput}
                      onChange={(e) => setTagsInput(e.target.value)}
                      placeholder="Environment, UE5, Game Art, PBR"
                      className="w-full bg-[#0E1014] border border-white/10 rounded-lg px-3.5 py-2.5 text-xs sm:text-sm text-white focus:border-[#D97706] focus:outline-none transition-colors"
                    />
                  </div>
                </div>
              </div>
            )}

            {/* 2. MEDIA COVERS & VIDEO EMBEDS */}
            {(activeTabSection === 'all' || activeTabSection === 'media') && (
              <div className="bg-[#1B2129] p-4 sm:p-5 rounded-xl border border-white/10 space-y-4 shadow-lg">
                <div className="flex items-center justify-between border-b border-white/10 pb-2.5">
                  <h4 className="text-xs font-mono text-[#F6B73C] uppercase tracking-wider font-bold flex items-center gap-2">
                    <ImageIcon className="w-4 h-4 text-[#D97706]" />
                    <span>2. Cover Image & Primary Video URLs</span>
                  </h4>
                  <span className="text-[10px] font-mono text-[#A9B0BB]">Hero assets</span>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-[10px] font-mono text-[#A9B0BB] uppercase mb-1">
                      Cover Image URL (Direct image URL)
                    </label>
                    <input
                      type="text"
                      value={formData.coverImage}
                      onChange={(e) => setFormData({ ...formData, coverImage: e.target.value })}
                      placeholder="https://images.unsplash.com/photo-..."
                      className="w-full bg-[#0E1014] border border-white/10 rounded-lg px-3.5 py-2.5 text-xs text-white font-mono focus:border-[#D97706] focus:outline-none transition-colors"
                    />
                    {formData.coverImage && (
                      <div className="mt-2 relative aspect-video rounded-lg overflow-hidden border border-white/10 bg-black/50 max-h-32">
                        <img
                          src={formData.coverImage}
                          alt="Cover Preview"
                          className="w-full h-full object-cover"
                          referrerPolicy="no-referrer"
                        />
                        <span className="absolute bottom-1 right-1 px-1.5 py-0.5 rounded bg-black/80 text-[9px] font-mono text-[#F6B73C]">
                          Cover Preview
                        </span>
                      </div>
                    )}
                  </div>

                  <div className="space-y-3">
                    <div>
                      <label className="block text-[10px] font-mono text-[#A9B0BB] uppercase mb-1">
                        YouTube Video URL (For Unreal Cinematics / Trailers)
                      </label>
                      <input
                        type="text"
                        placeholder="https://www.youtube.com/watch?v=..."
                        value={formData.youtubeUrl || ''}
                        onChange={(e) => setFormData({ ...formData, youtubeUrl: e.target.value })}
                        className="w-full bg-[#0E1014] border border-white/10 rounded-lg px-3.5 py-2.5 text-xs text-white font-mono focus:border-[#D97706] focus:outline-none transition-colors"
                      />
                    </div>

                    <div>
                      <label className="block text-[10px] font-mono text-[#A9B0BB] uppercase mb-1">
                        Direct Video URL (MP4 / WebM for video loops)
                      </label>
                      <input
                        type="text"
                        placeholder="https://example.com/render-loop.mp4"
                        value={formData.videoUrl || ''}
                        onChange={(e) => setFormData({ ...formData, videoUrl: e.target.value })}
                        className="w-full bg-[#0E1014] border border-white/10 rounded-lg px-3.5 py-2.5 text-xs text-white font-mono focus:border-[#D97706] focus:outline-none transition-colors"
                      />
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* 3. MEDIA GALLERY STACK MANAGER */}
            {(activeTabSection === 'all' || activeTabSection === 'media') && (
              <div className="bg-[#1B2129] p-4 sm:p-5 rounded-xl border border-white/10 space-y-4 shadow-lg">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between border-b border-white/10 pb-2.5 gap-2">
                  <h4 className="text-xs font-mono text-[#F6B73C] uppercase tracking-wider font-bold flex items-center gap-2">
                    <Film className="w-4 h-4 text-[#D97706]" />
                    <span>3. Media Gallery Stack (ArtStation Vertical Render Stream)</span>
                  </h4>
                  <button
                    type="button"
                    onClick={handleAddMediaItem}
                    className="self-start sm:self-auto px-3 py-1.5 rounded-lg bg-[#D97706]/20 border border-[#D97706] text-[#F6B73C] text-xs font-mono font-bold uppercase flex items-center gap-1.5 hover:bg-[#D97706]/30 transition-colors"
                  >
                    <Plus className="w-3.5 h-3.5" />
                    <span>Add Render Item</span>
                  </button>
                </div>

                <div className="space-y-3">
                  {(formData.gallery || []).length === 0 ? (
                    <div className="p-6 text-center border border-dashed border-white/10 rounded-lg bg-[#0E1014]">
                      <p className="text-xs text-[#A9B0BB] font-mono">No gallery items added yet.</p>
                      <button
                        type="button"
                        onClick={handleAddMediaItem}
                        className="mt-2 text-xs text-[#F6B73C] hover:underline font-mono"
                      >
                        + Add first render shot
                      </button>
                    </div>
                  ) : (
                    (formData.gallery || []).map((item, index) => (
                      <div
                        key={item.id || index}
                        className="p-3.5 bg-[#0E1014] rounded-xl border border-white/10 space-y-3"
                      >
                        <div className="flex items-center justify-between text-xs font-mono">
                          <span className="text-[#F6B73C] font-bold flex items-center gap-2">
                            <span className="w-5 h-5 rounded-full bg-[#D97706]/20 border border-[#D97706] text-[10px] flex items-center justify-center text-white">
                              {index + 1}
                            </span>
                            Render Item #{index + 1} ({item.type.toUpperCase()})
                          </span>

                          <div className="flex items-center gap-1">
                            <button
                              type="button"
                              onClick={() => handleMoveMediaItem(index, 'up')}
                              disabled={index === 0}
                              className="p-1 text-[#A9B0BB] hover:text-white disabled:opacity-20"
                              title="Move Up"
                            >
                              <ArrowUp className="w-4 h-4" />
                            </button>
                            <button
                              type="button"
                              onClick={() => handleMoveMediaItem(index, 'down')}
                              disabled={index === (formData.gallery || []).length - 1}
                              className="p-1 text-[#A9B0BB] hover:text-white disabled:opacity-20"
                              title="Move Down"
                            >
                              <ArrowDown className="w-4 h-4" />
                            </button>
                            <button
                              type="button"
                              onClick={() => handleRemoveMediaItem(index)}
                              className="p-1 text-red-400 hover:text-red-300 ml-2"
                              title="Delete Item"
                            >
                              <Trash2 className="w-4 h-4" />
                            </button>
                          </div>
                        </div>

                        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                          <div>
                            <label className="block text-[9px] font-mono text-[#A9B0BB] uppercase mb-1">
                              Media Type
                            </label>
                            <select
                              value={item.type}
                              onChange={(e) =>
                                handleUpdateMediaItem(index, { type: e.target.value as any })
                              }
                              className="w-full bg-[#161B22] border border-white/10 rounded-lg px-2.5 py-2 text-xs text-white focus:border-[#D97706] focus:outline-none"
                            >
                              <option value="image">🖼 Image URL</option>
                              <option value="video">🎥 Direct Video URL</option>
                              <option value="youtube">🎬 YouTube Embed URL</option>
                            </select>
                          </div>

                          <div className="sm:col-span-2">
                            <label className="block text-[9px] font-mono text-[#A9B0BB] uppercase mb-1">
                              Media URL
                            </label>
                            <input
                              type="text"
                              value={item.url}
                              onChange={(e) => handleUpdateMediaItem(index, { url: e.target.value })}
                              placeholder="https://images.unsplash.com/..."
                              className="w-full bg-[#161B22] border border-white/10 rounded-lg px-2.5 py-2 text-xs text-white font-mono focus:border-[#D97706] focus:outline-none"
                            />
                          </div>
                        </div>

                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                          <input
                            type="text"
                            placeholder="Caption (e.g. Hero Render — Altar View)"
                            value={item.caption || ''}
                            onChange={(e) => handleUpdateMediaItem(index, { caption: e.target.value })}
                            className="w-full bg-[#161B22] border border-white/10 rounded-lg px-2.5 py-2 text-xs text-white focus:border-[#D97706] focus:outline-none"
                          />
                          <input
                            type="text"
                            placeholder="Detailed breakdown / lighting notes"
                            value={item.description || ''}
                            onChange={(e) => handleUpdateMediaItem(index, { description: e.target.value })}
                            className="w-full bg-[#161B22] border border-white/10 rounded-lg px-2.5 py-2 text-xs text-white focus:border-[#D97706] focus:outline-none"
                          />
                        </div>
                      </div>
                    ))
                  )}
                </div>
              </div>
            )}
          </form>

          {/* FIXED STICKY MODAL ACTION FOOTER */}
          <div className="flex-shrink-0 flex items-center justify-between sm:justify-end gap-3 px-4 sm:px-6 py-3.5 border-t border-white/10 bg-[#0E1014] z-20">
            <button
              type="button"
              onClick={onClose}
              disabled={isSaving}
              className="px-4 py-2.5 rounded-lg bg-white/5 hover:bg-white/10 text-white font-mono text-xs uppercase transition-colors disabled:opacity-50"
            >
              Cancel
            </button>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={(e) => handleSubmit(e, 'draft')}
                disabled={isSaving}
                className="px-4 py-2.5 rounded-lg bg-[#1B2129] border border-white/10 hover:border-white/30 text-[#F6B73C] font-mono text-xs uppercase flex items-center gap-1.5 transition-all disabled:opacity-50"
              >
                {isSaving ? <RefreshCw className="w-3.5 h-3.5 animate-spin" /> : <Save className="w-3.5 h-3.5" />}
                <span>Save Draft</span>
              </button>

              <button
                type="button"
                onClick={(e) => handleSubmit(e, 'published')}
                disabled={isSaving}
                className="px-6 py-2.5 rounded-lg bg-[#D97706] hover:bg-[#F6B73C] text-black font-mono font-bold text-xs uppercase flex items-center gap-2 shadow-xl hover:shadow-[0_0_20px_rgba(217,119,6,0.3)] transition-all disabled:opacity-50"
              >
                {isSaving ? <RefreshCw className="w-4 h-4 animate-spin" /> : <Check className="w-4 h-4" />}
                <span>{isSaving ? 'Saving to Firestore...' : 'Save & Publish Project'}</span>
              </button>
            </div>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>,
    document.body
  );
};
