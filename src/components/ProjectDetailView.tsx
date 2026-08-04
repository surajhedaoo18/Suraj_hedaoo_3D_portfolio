import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  ArrowLeft,
  Calendar,
  Layers,
  Sparkles,
  Share2,
  Copy,
  Check,
  ChevronLeft,
  ChevronRight,
  Maximize2,
  X,
  ExternalLink,
  Play,
  Film,
  Tag,
  Eye,
  Heart,
  Box,
  Cpu,
  Tv,
  Linkedin,
  Twitter,
  Facebook
} from 'lucide-react';
import { Project, ProjectMediaItem } from '../types';
import { ProjectCard } from './ProjectCard';

interface ProjectDetailViewProps {
  project: Project;
  allProjects: Project[];
  onBack: () => void;
  onSelectProject: (project: Project) => void;
  darkMode?: boolean;
}

export const ProjectDetailView: React.FC<ProjectDetailViewProps> = ({
  project,
  allProjects,
  onBack,
  onSelectProject,
  darkMode = true,
}) => {
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const [copiedLink, setCopiedLink] = useState(false);
  const [likes, setLikes] = useState(project.likesCount);
  const [hasLiked, setHasLiked] = useState(false);

  // Scroll to top when project changes
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [project.id]);

  // Handle keyboard events for Lightbox
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (lightboxIndex === null) return;
      if (e.key === 'Escape') setLightboxIndex(null);
      if (e.key === 'ArrowLeft') {
        setLightboxIndex((prev) => (prev !== null && prev > 0 ? prev - 1 : galleryItems.length - 1));
      }
      if (e.key === 'ArrowRight') {
        setLightboxIndex((prev) => (prev !== null && prev < galleryItems.length - 1 ? prev + 1 : 0));
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [lightboxIndex]);

  // Construct vertical gallery items
  const galleryItems: ProjectMediaItem[] = project.gallery && project.gallery.length > 0
    ? [...project.gallery].sort((a, b) => a.displayOrder - b.displayOrder)
    : [
        {
          id: 'cover',
          type: 'image',
          url: project.coverImage,
          caption: `${project.title} — Primary Hero Render`,
          description: project.shortDescription,
          altText: project.title,
          displayOrder: 1,
        },
        ...Object.entries(project.passes).map(([passKey, url], index) => ({
          id: passKey,
          type: 'image' as const,
          url: url || project.coverImage,
          caption: `${passKey.toUpperCase()} Technical Render Pass`,
          description: `Baked shader map inspection pass (${passKey}).`,
          altText: `${project.title} ${passKey} pass`,
          displayOrder: index + 2,
        })),
      ];

  // YouTube Helper
  const getYouTubeEmbedUrl = (url: string) => {
    const regExp = /^.*(youtu.be\/|v\/|u\/\w\/|embed\/|watch\?v=|\&v=)([^#\&\?]*).*/;
    const match = url.match(regExp);
    return match && match[2].length === 11
      ? `https://www.youtube.com/embed/${match[2]}?autoplay=0&rel=0`
      : url;
  };

  // Handle Like
  const handleToggleLike = () => {
    if (!hasLiked) {
      setLikes((prev) => prev + 1);
      setHasLiked(true);
    } else {
      setLikes((prev) => prev - 1);
      setHasLiked(false);
    }
  };

  // Copy Link
  const handleCopyLink = () => {
    const shareUrl = window.location.href;
    navigator.clipboard.writeText(shareUrl);
    setCopiedLink(true);
    setTimeout(() => setCopiedLink(false), 2500);
  };

  // Related projects in same category or matching tags
  const relatedProjects = allProjects
    .filter((p) => p.id !== project.id && (p.category === project.category || p.software.some(s => project.software.includes(s))))
    .slice(0, 3);

  // Prev / Next project navigation
  const currentIndex = allProjects.findIndex((p) => p.id === project.id);
  const prevProject = currentIndex > 0 ? allProjects[currentIndex - 1] : null;
  const nextProject = currentIndex < allProjects.length - 1 ? allProjects[currentIndex + 1] : null;

  return (
    <div className={`min-h-screen pt-20 pb-24 px-4 sm:px-6 lg:px-8 relative z-10 transition-colors duration-300 ${
      darkMode ? 'bg-[#0E1014] text-[#F5F7FA]' : 'bg-[#F5F7FA] text-[#151515]'
    }`}>
      <div className="max-w-6xl mx-auto">
        {/* Back Navigation & Breadcrumb */}
        <div className={`flex items-center justify-between mb-8 pb-4 border-b ${
          darkMode ? 'border-white/10' : 'border-[#E2E8F0]'
        }`}>
          <button
            onClick={onBack}
            className={`inline-flex items-center gap-2 px-4 py-2 rounded-lg border text-xs font-mono font-bold uppercase transition-all ${
              darkMode
                ? 'bg-[#161B22] border-white/10 hover:border-[#D97706] text-[#A9B0BB] hover:text-[#F5F7FA]'
                : 'bg-white border-[#E2E8F0] hover:border-[#F47A20] text-[#5E6673] hover:text-[#151515]'
            }`}
          >
            <ArrowLeft className={`w-4 h-4 ${darkMode ? 'text-[#D97706]' : 'text-[#F47A20]'}`} />
            <span>Back to Portfolio</span>
          </button>

          <div className="flex items-center gap-3">
            <button
              onClick={handleToggleLike}
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border text-xs font-mono transition-all ${
                hasLiked
                  ? 'bg-red-500/20 border-red-500 text-red-400 font-bold'
                  : darkMode
                    ? 'bg-[#161B22] border-white/10 text-[#A9B0BB] hover:text-white'
                    : 'bg-white border-[#E2E8F0] text-[#5E6673] hover:text-[#151515]'
              }`}
            >
              <Heart className={`w-3.5 h-3.5 ${hasLiked ? 'fill-red-400 text-red-400' : ''}`} />
              <span>{likes}</span>
            </button>

            <button
              onClick={handleCopyLink}
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border text-xs font-mono transition-all relative ${
                darkMode
                  ? 'bg-[#161B22] border-white/10 text-[#A9B0BB] hover:text-white'
                  : 'bg-white border-[#E2E8F0] text-[#5E6673] hover:text-[#151515]'
              }`}
            >
              {copiedLink ? <Check className="w-3.5 h-3.5 text-[#16C784]" /> : <Share2 className="w-3.5 h-3.5" />}
              <span>{copiedLink ? 'Link Copied!' : 'Share'}</span>
            </button>
          </div>
        </div>

        {/* Project Header Banner */}
        <div className="mb-10">
          <div className="flex flex-wrap items-center gap-3 mb-3">
            <span className={`px-3 py-1 rounded-md border text-xs font-mono font-bold uppercase tracking-wider ${
              darkMode
                ? 'bg-[#D97706]/20 border-[#D97706]/40 text-[#F6B73C]'
                : 'bg-[#F47A20]/20 border-[#F47A20]/40 text-[#F47A20]'
            }`}>
              {project.categoryLabel}
            </span>
            <span className={`text-xs font-mono flex items-center gap-1.5 ${
              darkMode ? 'text-[#A9B0BB]' : 'text-[#5E6673]'
            }`}>
              <Calendar className={`w-3.5 h-3.5 ${darkMode ? 'text-[#D97706]' : 'text-[#F47A20]'}`} />
              {project.date}
            </span>
            {project.featured && (
              <span className={`px-2.5 py-0.5 rounded text-[10px] font-mono font-bold uppercase tracking-wider flex items-center gap-1 ${
                darkMode ? 'bg-[#D97706] text-black' : 'bg-[#F47A20] text-white'
              }`}>
                <Sparkles className="w-3 h-3" />
                <span>Featured Project</span>
              </span>
            )}
          </div>

          <h1 className={`text-3xl sm:text-4xl md:text-5xl font-extrabold font-sans tracking-tight mb-4 ${
            darkMode ? 'text-[#F5F7FA]' : 'text-[#151515]'
          }`}>
            {project.title}
          </h1>

          <p className={`text-base sm:text-lg font-sans leading-relaxed max-w-4xl ${
            darkMode ? 'text-[#A9B0BB]' : 'text-[#5E6673]'
          }`}>
            {project.shortDescription}
          </p>

          {/* Software Used Tags */}
          <div className={`mt-6 flex flex-wrap items-center gap-2 pt-4 border-t ${
            darkMode ? 'border-white/5' : 'border-[#E2E8F0]'
          }`}>
            <span className={`text-xs font-mono uppercase mr-2 ${
              darkMode ? 'text-[#A9B0BB]' : 'text-[#5E6673]'
            }`}>Software Stack:</span>
            {project.software.map((sw) => (
              <span
                key={sw}
                className={`px-3 py-1 rounded-md border text-xs font-mono ${
                  darkMode ? 'bg-[#161B22] border-white/10 text-[#F5F7FA]' : 'bg-white border-[#E2E8F0] text-[#151515]'
                }`}
              >
                {sw}
              </span>
            ))}
          </div>
        </div>

        {/* Main Grid: Vertical Gallery (Left) & Technical Sidebar (Right) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Left / Main Column: ArtStation Vertical Stack Media Gallery */}
          <div className="lg:col-span-8 space-y-8">
            {/* Embedded YouTube / Cover Player (If Cinematic) */}
            {(project.youtubeUrl || project.videoUrl) && (
              <div className="rounded-xl overflow-hidden bg-black border border-white/10 shadow-2xl">
                {project.youtubeUrl ? (
                  <div className="relative aspect-video w-full">
                    <iframe
                      src={getYouTubeEmbedUrl(project.youtubeUrl)}
                      title={project.title}
                      className="w-full h-full border-0"
                      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                      allowFullScreen
                    />
                  </div>
                ) : (
                  <video
                    src={project.videoUrl}
                    controls
                    className="w-full aspect-video object-cover"
                  />
                )}
                <div className="p-3 bg-[#161B22] border-t border-white/5 flex items-center justify-between text-xs font-mono text-[#A9B0BB]">
                  <span className="flex items-center gap-2">
                    <Tv className="w-4 h-4 text-[#D97706]" />
                    <span>Real-Time Motion Sequence / Video Breakdown</span>
                  </span>
                  {project.youtubeUrl && (
                    <a
                      href={project.youtubeUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-[#F6B73C] hover:underline flex items-center gap-1"
                    >
                      <span>Watch on YouTube</span>
                      <ExternalLink className="w-3.5 h-3.5" />
                    </a>
                  )}
                </div>
              </div>
            )}

            {/* Formatted Full Description */}
            <div className={`p-6 sm:p-8 rounded-2xl border shadow-xl space-y-4 transition-colors duration-300 ${
              darkMode ? 'bg-[#161B22] border-white/10' : 'bg-white border-[#E2E8F0]'
            }`}>
              <h3 className={`text-xs font-mono uppercase tracking-widest font-bold ${
                darkMode ? 'text-[#D97706]' : 'text-[#F47A20]'
              }`}>
                PROJECT OVERVIEW & INTENT
              </h3>
              <div className={`text-sm leading-relaxed font-sans whitespace-pre-line ${
                darkMode ? 'text-[#F5F7FA]/90' : 'text-[#151515]'
              }`}>
                {project.fullDescription}
              </div>

              {/* Artistic Breakdown Bullet Points */}
              {project.artisticNotes && project.artisticNotes.length > 0 && (
                <div className={`pt-4 border-t space-y-2 ${darkMode ? 'border-white/10' : 'border-[#E2E8F0]'}`}>
                  <h4 className={`text-xs font-mono uppercase tracking-wider font-semibold ${
                    darkMode ? 'text-[#A9B0BB]' : 'text-[#5E6673]'
                  }`}>
                    Key Technical & Artistic Highlights:
                  </h4>
                  <ul className={`space-y-2 text-xs font-sans ${darkMode ? 'text-[#A9B0BB]' : 'text-[#5E6673]'}`}>
                    {project.artisticNotes.map((note, idx) => (
                      <li key={idx} className="flex items-start gap-2">
                        <span className={`w-1.5 h-1.5 rounded-full shrink-0 mt-1.5 ${
                          darkMode ? 'bg-[#D97706]' : 'bg-[#F47A20]'
                        }`} />
                        <span>{note}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>

            {/* ARTSTATION VERTICAL GALLERY STACK */}
            <div className="space-y-6">
              <div className={`flex items-center justify-between border-b pb-3 ${
                darkMode ? 'border-white/10' : 'border-[#E2E8F0]'
              }`}>
                <h3 className={`text-xs font-mono uppercase tracking-widest font-bold flex items-center gap-2 ${
                  darkMode ? 'text-[#F6B73C]' : 'text-[#F47A20]'
                }`}>
                  <Layers className={`w-4 h-4 ${darkMode ? 'text-[#D97706]' : 'text-[#F47A20]'}`} />
                  <span>PRODUCTION RENDERS & TEXTURE BREAKDOWN ({galleryItems.length})</span>
                </h3>
                <span className={`text-[10px] font-mono ${darkMode ? 'text-[#A9B0BB]' : 'text-[#5E6673]'}`}>
                  CLICK ANY IMAGE TO INSPECT HIGH-RES
                </span>
              </div>

              {galleryItems.map((item, index) => (
                <motion.div
                  key={item.id || index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4 }}
                  className={`group border rounded-xl overflow-hidden shadow-2xl transition-all ${
                    darkMode
                      ? 'bg-[#161B22] border-white/10 hover:border-[#D97706]/40'
                      : 'bg-white border-[#E2E8F0] hover:border-[#F47A20]/40'
                  }`}
                >
                  <div
                    className="relative aspect-video bg-black cursor-pointer overflow-hidden"
                    onClick={() => setLightboxIndex(index)}
                  >
                    {item.type === 'youtube' ? (
                      <iframe
                        src={getYouTubeEmbedUrl(item.url)}
                        title={item.caption || project.title}
                        className="w-full h-full border-0"
                        allowFullScreen
                      />
                    ) : item.type === 'video' ? (
                      <video src={item.url} controls className="w-full h-full object-cover" />
                    ) : (
                      <>
                        <img
                          src={item.url}
                          alt={item.altText || item.caption || project.title}
                          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-102"
                          referrerPolicy="no-referrer"
                        />
                        <div className="absolute inset-0 bg-black/30 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center backdrop-blur-[2px]">
                          <span className={`px-4 py-2 rounded-lg font-mono font-bold text-xs uppercase tracking-wider flex items-center gap-2 shadow-xl ${
                            darkMode ? 'bg-[#D97706] text-black' : 'bg-[#F47A20] text-white'
                          }`}>
                            <Maximize2 className="w-4 h-4" />
                            <span>Inspect High-Res Render</span>
                          </span>
                        </div>
                      </>
                    )}
                  </div>

                  {/* Caption & Description Footer */}
                  {(item.caption || item.description) && (
                    <div className={`p-4 border-t ${darkMode ? 'bg-[#161B22] border-white/5' : 'bg-white border-[#E2E8F0]'}`}>
                      {item.caption && (
                        <h4 className={`text-xs font-mono font-bold mb-1 ${darkMode ? 'text-[#F5F7FA]' : 'text-[#151515]'}`}>
                          {item.caption}
                        </h4>
                      )}
                      {item.description && (
                        <p className={`text-xs font-sans leading-relaxed ${darkMode ? 'text-[#A9B0BB]' : 'text-[#5E6673]'}`}>
                          {item.description}
                        </p>
                      )}
                    </div>
                  )}
                </motion.div>
              ))}
            </div>

            {/* Project Tags Section */}
            {project.tags && project.tags.length > 0 && (
              <div className={`p-6 rounded-xl border ${darkMode ? 'bg-[#161B22] border-white/10' : 'bg-white border-[#E2E8F0]'}`}>
                <h4 className={`text-xs font-mono uppercase tracking-wider mb-3 flex items-center gap-2 ${
                  darkMode ? 'text-[#A9B0BB]' : 'text-[#5E6673]'
                }`}>
                  <Tag className={`w-4 h-4 ${darkMode ? 'text-[#D97706]' : 'text-[#F47A20]'}`} />
                  <span>PROJECT TAGS</span>
                </h4>
                <div className="flex flex-wrap gap-2">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className={`px-3 py-1 rounded-lg border text-xs font-mono transition-colors ${
                        darkMode
                          ? 'bg-[#0E1014] border-white/10 text-[#A9B0BB] hover:text-[#F6B73C]'
                          : 'bg-[#F5F7FA] border-[#E2E8F0] text-[#5E6673] hover:text-[#F47A20]'
                      }`}
                    >
                      #{tag}
                    </span>
                  ))}
                </div>
              </div>
            )}

            {/* Social Share Controls */}
            <div className={`p-6 rounded-xl border flex flex-col sm:flex-row sm:items-center justify-between gap-4 ${
              darkMode ? 'bg-[#161B22] border-white/10' : 'bg-white border-[#E2E8F0]'
            }`}>
              <div>
                <h4 className={`text-xs font-mono uppercase tracking-wider font-bold ${
                  darkMode ? 'text-[#F5F7FA]' : 'text-[#151515]'
                }`}>
                  SHARE THIS PRODUCTION ARTWORK
                </h4>
                <p className={`text-xs font-sans mt-0.5 ${darkMode ? 'text-[#A9B0BB]' : 'text-[#5E6673]'}`}>
                  Direct share for recruitment evaluations and art directors.
                </p>
              </div>

              <div className="flex items-center gap-2">
                <a
                  href={`https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(window.location.href)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`p-2.5 rounded-lg border transition-all ${
                    darkMode
                      ? 'bg-[#0E1014] border-white/10 text-[#A9B0BB] hover:text-[#0077B5] hover:border-[#0077B5]'
                      : 'bg-[#F5F7FA] border-[#E2E8F0] text-[#5E6673] hover:text-[#0077B5] hover:border-[#0077B5]'
                  }`}
                  title="Share on LinkedIn"
                >
                  <Linkedin className="w-4 h-4" />
                </a>
                <a
                  href={`https://twitter.com/intent/tweet?url=${encodeURIComponent(window.location.href)}&text=${encodeURIComponent(project.title)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`p-2.5 rounded-lg border transition-all ${
                    darkMode
                      ? 'bg-[#0E1014] border-white/10 text-[#A9B0BB] hover:text-[#1DA1F2] hover:border-[#1DA1F2]'
                      : 'bg-[#F5F7FA] border-[#E2E8F0] text-[#5E6673] hover:text-[#1DA1F2] hover:border-[#1DA1F2]'
                  }`}
                  title="Share on X / Twitter"
                >
                  <Twitter className="w-4 h-4" />
                </a>
                <button
                  onClick={handleCopyLink}
                  className={`px-3 py-2 rounded-lg font-mono font-bold text-xs uppercase flex items-center gap-1.5 ${
                    darkMode ? 'bg-[#D97706] text-black' : 'bg-[#F47A20] text-white'
                  }`}
                >
                  {copiedLink ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
                  <span>{copiedLink ? 'Copied!' : 'Copy Link'}</span>
                </button>
              </div>
            </div>
          </div>

          {/* Right Column: Technical Specifications Sidebar */}
          <div className="lg:col-span-4 space-y-6">
            <div className={`p-6 rounded-2xl border space-y-4 sticky top-24 shadow-2xl transition-colors duration-300 ${
              darkMode ? 'bg-[#161B22] border-white/10' : 'bg-white border-[#E2E8F0]'
            }`}>
              <h3 className={`text-xs font-mono uppercase tracking-widest font-bold flex items-center justify-between border-b pb-3 ${
                darkMode ? 'text-[#D97706] border-white/10' : 'text-[#F47A20] border-[#E2E8F0]'
              }`}>
                <span>AAA TECHNICAL SPECS</span>
                <Box className="w-4 h-4" />
              </h3>

              <div className={`space-y-3 font-mono text-xs divide-y ${
                darkMode ? 'divide-white/5' : 'divide-[#E2E8F0]'
              }`}>
                <div className="flex justify-between pt-1">
                  <span className={darkMode ? 'text-[#A9B0BB]' : 'text-[#5E6673]'}>Polygon Count:</span>
                  <span className={`font-bold ${darkMode ? 'text-[#F5F7FA]' : 'text-[#151515]'}`}>{project.specs.polyCount}</span>
                </div>
                <div className="flex justify-between pt-2">
                  <span className={darkMode ? 'text-[#A9B0BB]' : 'text-[#5E6673]'}>Triangles:</span>
                  <span className={darkMode ? 'text-[#F5F7FA]' : 'text-[#151515]'}>{project.specs.triangles}</span>
                </div>
                <div className="flex justify-between pt-2">
                  <span className={darkMode ? 'text-[#A9B0BB]' : 'text-[#5E6673]'}>Texel Density:</span>
                  <span className={darkMode ? 'text-[#F6B73C]' : 'text-[#F47A20]'}>{project.specs.textureResolution}</span>
                </div>
                <div className="flex justify-between pt-2">
                  <span className={darkMode ? 'text-[#A9B0BB]' : 'text-[#5E6673]'}>Render Engine:</span>
                  <span className={darkMode ? 'text-[#F5F7FA]' : 'text-[#151515]'}>{project.specs.renderEngine}</span>
                </div>
                <div className="flex justify-between pt-2">
                  <span className={darkMode ? 'text-[#A9B0BB]' : 'text-[#5E6673]'}>Target Pipeline:</span>
                  <span className={`text-right ${darkMode ? 'text-[#F5F7FA]' : 'text-[#151515]'}`}>{project.specs.targetPipeline}</span>
                </div>
              </div>

              {/* Baked Texture Maps List */}
              <div className={`pt-3 border-t ${darkMode ? 'border-white/10' : 'border-[#E2E8F0]'}`}>
                <span className={`block text-[10px] font-mono uppercase mb-2 ${
                  darkMode ? 'text-[#A9B0BB]' : 'text-[#5E6673]'
                }`}>
                  MAP TYPES BAKED & INCLUDED:
                </span>
                <div className="flex flex-wrap gap-1.5">
                  {project.specs.mapTypes.map((map) => (
                    <span
                      key={map}
                      className={`px-2 py-0.5 rounded text-[10px] font-mono border ${
                        darkMode
                          ? 'bg-[#0E1014] text-[#A9B0BB] border-white/5'
                          : 'bg-[#F5F7FA] text-[#5E6673] border-[#E2E8F0]'
                      }`}
                    >
                      {map}
                    </span>
                  ))}
                </div>
              </div>

              {/* Prev / Next Project Buttons */}
              <div className={`pt-6 border-t space-y-3 ${darkMode ? 'border-white/10' : 'border-[#E2E8F0]'}`}>
                <span className={`block text-[10px] font-mono uppercase ${
                  darkMode ? 'text-[#A9B0BB]' : 'text-[#5E6673]'
                }`}>
                  PROJECT NAVIGATION:
                </span>
                <div className="grid grid-cols-2 gap-2 text-xs font-mono">
                  {prevProject ? (
                    <button
                      onClick={() => onSelectProject(prevProject)}
                      className={`p-2.5 rounded-lg border transition-all text-left truncate flex items-center gap-1 ${
                        darkMode
                          ? 'bg-[#0E1014] border-white/10 hover:border-[#D97706] text-[#A9B0BB] hover:text-[#F6B73C]'
                          : 'bg-[#F5F7FA] border-[#E2E8F0] hover:border-[#F47A20] text-[#5E6673] hover:text-[#F47A20]'
                      }`}
                    >
                      <ChevronLeft className="w-4 h-4 shrink-0" />
                      <span className="truncate">{prevProject.title}</span>
                    </button>
                  ) : <div />}

                  {nextProject && (
                    <button
                      onClick={() => onSelectProject(nextProject)}
                      className={`p-2.5 rounded-lg border transition-all text-right truncate flex items-center justify-end gap-1 ml-auto ${
                        darkMode
                          ? 'bg-[#0E1014] border-white/10 hover:border-[#D97706] text-[#A9B0BB] hover:text-[#F6B73C]'
                          : 'bg-[#F5F7FA] border-[#E2E8F0] hover:border-[#F47A20] text-[#5E6673] hover:text-[#F47A20]'
                      }`}
                    >
                      <span className="truncate">{nextProject.title}</span>
                      <ChevronRight className="w-4 h-4 shrink-0" />
                    </button>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Related Projects Section */}
        {relatedProjects.length > 0 && (
          <div className={`mt-20 pt-12 border-t ${darkMode ? 'border-white/10' : 'border-[#E2E8F0]'}`}>
            <div className="flex items-center justify-between mb-8">
              <div>
                <span className={`text-xs font-mono uppercase tracking-widest block mb-1 ${
                  darkMode ? 'text-[#D97706]' : 'text-[#F47A20]'
                }`}>
                  RECOMMENDED EXPLORATION
                </span>
                <h3 className={`text-2xl font-bold font-sans ${darkMode ? 'text-[#F5F7FA]' : 'text-[#151515]'}`}>
                  SIMILAR PORTFOLIO PROJECTS
                </h3>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {relatedProjects.map((relProject, idx) => (
                <ProjectCard
                  key={relProject.id}
                  project={relProject}
                  onSelect={onSelectProject}
                  index={idx}
                  darkMode={darkMode}
                />
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Fullscreen High-Res Lightbox Inspector */}
      <AnimatePresence>
        {lightboxIndex !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[10000] bg-black/95 backdrop-blur-md flex flex-col justify-between p-4"
          >
            {/* Lightbox Header */}
            <div className="flex items-center justify-between px-4 py-2 border-b border-white/10 text-xs font-mono">
              <span className="text-[#F6B73C]">
                {lightboxIndex + 1} / {galleryItems.length} — {galleryItems[lightboxIndex]?.caption || project.title}
              </span>
              <button
                onClick={() => setLightboxIndex(null)}
                className="p-2 rounded-full bg-white/10 hover:bg-white/20 text-white transition-colors"
              >
                <X className="w-6 h-6" />
              </button>
            </div>

            {/* Lightbox Main Image Stage */}
            <div className="relative flex-1 flex items-center justify-center my-4 overflow-hidden">
              <button
                onClick={() =>
                  setLightboxIndex((prev) =>
                    prev !== null && prev > 0 ? prev - 1 : galleryItems.length - 1
                  )
                }
                className="absolute left-4 p-3 rounded-full bg-black/60 hover:bg-[#D97706] text-white hover:text-black transition-all z-20 border border-white/10"
              >
                <ChevronLeft className="w-6 h-6" />
              </button>

              <img
                src={galleryItems[lightboxIndex]?.url}
                alt={galleryItems[lightboxIndex]?.caption || project.title}
                className="max-w-full max-h-[80vh] object-contain rounded-lg shadow-2xl"
                referrerPolicy="no-referrer"
              />

              <button
                onClick={() =>
                  setLightboxIndex((prev) =>
                    prev !== null && prev < galleryItems.length - 1 ? prev + 1 : 0
                  )
                }
                className="absolute right-4 p-3 rounded-full bg-black/60 hover:bg-[#D97706] text-white hover:text-black transition-all z-20 border border-white/10"
              >
                <ChevronRight className="w-6 h-6" />
              </button>
            </div>

            {/* Lightbox Caption Footer */}
            <div className="bg-[#161B22] p-4 rounded-xl border border-white/10 text-center max-w-2xl mx-auto w-full">
              <h4 className="text-xs font-mono font-bold text-[#F5F7FA]">
                {galleryItems[lightboxIndex]?.caption}
              </h4>
              {galleryItems[lightboxIndex]?.description && (
                <p className="text-xs text-[#A9B0BB] font-sans mt-1">
                  {galleryItems[lightboxIndex]?.description}
                </p>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};
