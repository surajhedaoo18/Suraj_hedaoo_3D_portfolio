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
  Tv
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

  // Video and YouTube helpers
  const isVideoUrl = (url?: string, type?: string): boolean => {
    if (type === 'video') return true;
    if (type === 'youtube') return false;
    if (!url) return false;

    const lowerUrl = url.toLowerCase().split('?')[0].split('#')[0];

    if (lowerUrl.includes('/video/upload/') || lowerUrl.includes('/video/')) {
      return true;
    }

    const videoExtensions = [
      '.mp4',
      '.webm',
      '.mov',
      '.ogg',
      '.m4v',
      '.avi',
      '.mkv',
      '.flv',
      '.wmv',
      '.3gp',
    ];

    return videoExtensions.some((ext) => lowerUrl.endsWith(ext));
  };

  const isYouTubeUrl = (url?: string, type?: string): boolean => {
    if (type === 'youtube') return true;
    if (!url) return false;
    const lowerUrl = url.toLowerCase();
    return lowerUrl.includes('youtube.com') || lowerUrl.includes('youtu.be');
  };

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
        <div className={`flex flex-wrap items-center justify-between gap-3 mb-6 sm:mb-8 pb-4 border-b ${
          darkMode ? 'border-white/10' : 'border-[#E2E8F0]'
        }`}>
          <button
            onClick={onBack}
            className={`inline-flex items-center justify-center gap-2 px-4 py-2.5 min-h-[48px] rounded-xl border text-xs font-mono font-bold uppercase transition-all active:scale-95 ${
              darkMode
                ? 'bg-[#161B22] border-white/10 hover:border-[#D97706] text-[#A9B0BB] hover:text-[#F5F7FA]'
                : 'bg-white border-[#E2E8F0] hover:border-[#F47A20] text-[#5E6673] hover:text-[#151515]'
            }`}
          >
            <ArrowLeft className={`w-4 h-4 ${darkMode ? 'text-[#D97706]' : 'text-[#F47A20]'}`} />
            <span>Back to Portfolio</span>
          </button>

          <div className="flex items-center gap-2 sm:gap-3">
            <button
              onClick={handleToggleLike}
              className={`inline-flex items-center justify-center gap-1.5 px-3.5 py-2.5 min-h-[48px] rounded-xl border text-xs font-mono transition-all active:scale-95 ${
                hasLiked
                  ? 'bg-red-500/20 border-red-500 text-red-400 font-bold'
                  : darkMode
                    ? 'bg-[#161B22] border-white/10 text-[#A9B0BB] hover:text-white'
                    : 'bg-white border-[#E2E8F0] text-[#5E6673] hover:text-[#151515]'
              }`}
            >
              <Heart className={`w-4 h-4 ${hasLiked ? 'fill-red-400 text-red-400' : ''}`} />
              <span>{likes}</span>
            </button>

            <button
              onClick={handleCopyLink}
              className={`inline-flex items-center justify-center gap-1.5 px-3.5 py-2.5 min-h-[48px] rounded-xl border text-xs font-mono transition-all relative active:scale-95 ${
                darkMode
                  ? 'bg-[#161B22] border-white/10 text-[#A9B0BB] hover:text-white'
                  : 'bg-white border-[#E2E8F0] text-[#5E6673] hover:text-[#151515]'
              }`}
            >
              {copiedLink ? <Check className="w-4 h-4 text-[#16C784]" /> : <Share2 className="w-4 h-4" />}
              <span>{copiedLink ? 'Copied!' : 'Share'}</span>
            </button>
          </div>
        </div>

        {/* Project Header Banner */}
        <div className="mb-8 sm:mb-10 text-center sm:text-left flex flex-col items-center sm:items-start">
          {/* 1. Category Badge */}
          <div className="flex flex-wrap items-center justify-center sm:justify-start gap-2 mb-3">
            <span className={`px-3 py-1 rounded-md border text-xs font-mono font-bold uppercase tracking-wider ${
              darkMode
                ? 'bg-[#D97706]/20 border-[#D97706]/40 text-[#F6B73C]'
                : 'bg-[#F47A20]/20 border-[#F47A20]/40 text-[#F47A20]'
            }`}>
              {project.categoryLabel}
            </span>
            {project.featured && (
              <span className={`px-2.5 py-1 rounded text-[10px] font-mono font-bold uppercase tracking-wider flex items-center gap-1 ${
                darkMode ? 'bg-[#D97706] text-black' : 'bg-[#F47A20] text-white'
              }`}>
                <Sparkles className="w-3 h-3" />
                <span>Featured Project</span>
              </span>
            )}
          </div>

          {/* 2. Project Title */}
          <h1 className={`text-2xl min-[375px]:text-3xl sm:text-4xl md:text-5xl font-extrabold font-sans tracking-tight mb-3 line-clamp-2 max-w-full ${
            darkMode ? 'text-[#F5F7FA]' : 'text-[#151515]'
          }`}>
            {project.title}
          </h1>

          {/* 3. Date */}
          <div className="mb-4">
            <span className={`text-xs font-mono flex items-center justify-center sm:justify-start gap-1.5 ${
              darkMode ? 'text-[#A9B0BB]' : 'text-[#5E6673]'
            }`}>
              <Calendar className={`w-3.5 h-3.5 ${darkMode ? 'text-[#D97706]' : 'text-[#F47A20]'}`} />
              {project.date}
            </span>
          </div>

          {/* 4. Software Stack */}
          <div className={`w-full flex flex-wrap items-center justify-center sm:justify-start gap-2 py-3 border-y sm:border-y-0 sm:border-t ${
            darkMode ? 'border-white/5' : 'border-[#E2E8F0]'
          }`}>
            <span className={`text-xs font-mono uppercase mr-1 ${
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

          {/* 5. Project Overview (Short Description) */}
          <p className={`text-sm sm:text-base font-sans leading-relaxed max-w-4xl mt-4 text-center sm:text-left ${
            darkMode ? 'text-[#A9B0BB]' : 'text-[#5E6673]'
          }`}>
            {project.shortDescription}
          </p>
        </div>

        {/* Main Column: Media Gallery & Overview */}
        <div className="space-y-8 max-w-5xl mx-auto">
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
                  controls
                  playsInline
                  preload="metadata"
                  className="w-full aspect-video object-cover"
                  style={{ width: "100%", borderRadius: "12px" }}
                >
                  <source src={project.videoUrl} />
                </video>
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

              {galleryItems.map((item, index) => {
                const itemIsVideo = isVideoUrl(item.url, item.type);
                const itemIsYouTube = isYouTubeUrl(item.url, item.type);

                return (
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
                    <div className="relative aspect-video bg-black overflow-hidden rounded-xl">
                      {itemIsYouTube ? (
                        <iframe
                          src={getYouTubeEmbedUrl(item.url)}
                          title={item.caption || project.title}
                          className="w-full h-full border-0"
                          allowFullScreen
                        />
                      ) : itemIsVideo ? (
                        <video
                          controls
                          playsInline
                          preload="metadata"
                          className="w-full h-full object-cover"
                          style={{ width: "100%", borderRadius: "12px" }}
                        >
                          <source src={item.url} />
                        </video>
                      ) : (
                        <div
                          className="w-full h-full cursor-pointer relative group"
                          onClick={() => setLightboxIndex(index)}
                        >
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
                        </div>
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
                );
              })}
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
            <div className={`p-5 sm:p-6 rounded-xl border flex flex-col sm:flex-row items-center justify-between gap-4 text-center sm:text-left ${
              darkMode ? 'bg-[#161B22] border-white/10' : 'bg-white border-[#E2E8F0]'
            }`}>
              <div>
                <h4 className={`text-xs font-mono uppercase tracking-wider font-bold ${
                  darkMode ? 'text-[#F5F7FA]' : 'text-[#151515]'
                }`}>
                  SHARE THIS PRODUCTION ARTWORK
                </h4>
                <p className={`text-xs font-sans mt-1 ${darkMode ? 'text-[#A9B0BB]' : 'text-[#5E6673]'}`}>
                  Direct share for recruitment evaluations and art directors.
                </p>
              </div>

              <div className="w-full sm:w-auto">
                <button
                  onClick={handleCopyLink}
                  className={`w-full sm:w-auto min-h-[48px] px-6 py-3 rounded-xl font-mono font-bold text-xs uppercase flex items-center justify-center gap-2 transition-all active:scale-95 shadow-md ${
                    darkMode ? 'bg-[#D97706] text-black hover:bg-[#F6B73C]' : 'bg-[#F47A20] text-white hover:bg-[#e06912]'
                  }`}
                >
                  {copiedLink ? <Check className="w-4 h-4 text-[#16C784]" /> : <Copy className="w-4 h-4" />}
                  <span>{copiedLink ? 'Copied!' : 'Copy Link'}</span>
                </button>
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
            <div className="flex items-center justify-between px-2 sm:px-4 py-2 border-b border-white/10 text-xs font-mono">
              <span className="text-[#F6B73C] truncate max-w-[80%]">
                {lightboxIndex + 1} / {galleryItems.length} — {galleryItems[lightboxIndex]?.caption || project.title}
              </span>
              <button
                onClick={() => setLightboxIndex(null)}
                className="p-3 min-w-[48px] min-h-[48px] flex items-center justify-center rounded-full bg-white/10 hover:bg-white/20 text-white transition-colors active:scale-95"
                aria-label="Close Lightbox"
              >
                <X className="w-6 h-6" />
              </button>
            </div>

            {/* Lightbox Main Image/Video Stage */}
            <div className="relative flex-1 flex items-center justify-center my-4 overflow-hidden">
              <button
                onClick={() =>
                  setLightboxIndex((prev) =>
                    prev !== null && prev > 0 ? prev - 1 : galleryItems.length - 1
                  )
                }
                className="absolute left-2 sm:left-4 p-3 min-w-[48px] min-h-[48px] flex items-center justify-center rounded-full bg-black/70 hover:bg-[#D97706] text-white hover:text-black transition-all z-20 border border-white/10 active:scale-95"
                aria-label="Previous Image"
              >
                <ChevronLeft className="w-6 h-6" />
              </button>

              {galleryItems[lightboxIndex] && (
                isYouTubeUrl(galleryItems[lightboxIndex].url, galleryItems[lightboxIndex].type) ? (
                  <div className="w-full max-w-4xl aspect-video rounded-lg overflow-hidden border border-white/10 shadow-2xl">
                    <iframe
                      src={getYouTubeEmbedUrl(galleryItems[lightboxIndex].url)}
                      title={galleryItems[lightboxIndex].caption || project.title}
                      className="w-full h-full border-0"
                      allowFullScreen
                    />
                  </div>
                ) : isVideoUrl(galleryItems[lightboxIndex].url, galleryItems[lightboxIndex].type) ? (
                  <video
                    controls
                    playsInline
                    preload="metadata"
                    className="max-w-full max-h-[80vh] object-contain rounded-lg shadow-2xl"
                    style={{ width: "100%", maxWidth: "1000px", borderRadius: "12px" }}
                  >
                    <source src={galleryItems[lightboxIndex].url} />
                  </video>
                ) : (
                  <img
                    src={galleryItems[lightboxIndex].url}
                    alt={galleryItems[lightboxIndex].caption || project.title}
                    className="max-w-full max-h-[80vh] object-contain rounded-lg shadow-2xl"
                    referrerPolicy="no-referrer"
                  />
                )
              )}

              <button
                onClick={() =>
                  setLightboxIndex((prev) =>
                    prev !== null && prev < galleryItems.length - 1 ? prev + 1 : 0
                  )
                }
                className="absolute right-2 sm:right-4 p-3 min-w-[48px] min-h-[48px] flex items-center justify-center rounded-full bg-black/70 hover:bg-[#D97706] text-white hover:text-black transition-all z-20 border border-white/10 active:scale-95"
                aria-label="Next Image"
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
