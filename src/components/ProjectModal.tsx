import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, Layers, Eye, Cpu, Box, Sparkles, Check, ChevronLeft, ChevronRight, Maximize2 } from 'lucide-react';
import { Project, PassType } from '../types';

interface ProjectModalProps {
  project: Project | null;
  onClose: () => void;
  onSelectProject?: (project: Project) => void;
  allProjects?: Project[];
}

export const ProjectModal: React.FC<ProjectModalProps> = ({
  project,
  onClose,
  onSelectProject,
  allProjects = [],
}) => {
  if (!project) return null;

  const [activePass, setActivePass] = useState<PassType>('final');
  const [isFullscreenImage, setIsFullscreenImage] = useState(false);

  const passButtons: { key: PassType; label: string; sub: string }[] = [
    { key: 'final', label: 'Final Render', sub: 'Lumen GI / Post' },
    { key: 'wireframe', label: 'Wireframe', sub: 'Quad Topology' },
    { key: 'albedo', label: 'Albedo / Base', sub: 'Color Map Only' },
    { key: 'normal', label: 'Normal Pass', sub: 'Baked Surface' },
    { key: 'lighting', label: 'Lighting Pass', sub: 'Shadow & Ambient' },
  ];

  // Current active image URL
  const currentImageUrl = project.passes[activePass] || project.coverImage;

  // Next / Prev project navigation
  const currentIndex = allProjects.findIndex((p) => p.id === project.id);
  const prevProject = currentIndex > 0 ? allProjects[currentIndex - 1] : null;
  const nextProject = currentIndex < allProjects.length - 1 ? allProjects[currentIndex + 1] : null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-[9990] flex items-center justify-center p-2 sm:p-4 md:p-6 overflow-y-auto">
        {/* Backdrop */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 bg-[#060709]/90 backdrop-blur-xl"
        />

        {/* Modal Container */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 20 }}
          transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
          className="relative w-full max-w-6xl bg-[#161B22] border border-white/10 rounded-2xl shadow-2xl overflow-hidden z-10 flex flex-col max-h-[92vh]"
        >
          {/* Top Bar */}
          <div className="flex items-center justify-between px-6 py-4 border-b border-white/10 bg-[#0E1014]/80">
            <div className="flex items-center gap-3">
              <span className="px-2.5 py-1 rounded bg-[#D97706]/20 border border-[#D97706]/40 text-[#F6B73C] text-[10px] font-mono font-bold uppercase tracking-widest">
                {project.categoryLabel}
              </span>
              <h2 className="text-base sm:text-xl font-bold text-[#F5F7FA] tracking-wide font-sans">
                {project.title}
              </h2>
            </div>

            <div className="flex items-center gap-2">
              <button
                onClick={() => setIsFullscreenImage(true)}
                className="p-2 text-[#A9B0BB] hover:text-[#F5F7FA] hover:bg-white/5 rounded-lg transition-colors"
                title="View High-Res"
              >
                <Maximize2 className="w-5 h-5" />
              </button>
              <button
                onClick={onClose}
                className="p-2 text-[#A9B0BB] hover:text-white hover:bg-red-500/20 rounded-lg transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
          </div>

          {/* Modal Body */}
          <div className="flex-1 overflow-y-auto grid grid-cols-1 lg:grid-cols-12 gap-0">
            {/* Left/Main Column: Render Viewport & Texture Pass Switcher */}
            <div className="lg:col-span-8 p-4 sm:p-6 flex flex-col bg-[#0E1014]/50 border-r border-white/5">
              {/* Main Image Viewport */}
              <div className="relative aspect-video rounded-xl overflow-hidden bg-black/60 border border-white/10 group mb-4 shadow-2xl">
                <img
                  src={currentImageUrl}
                  alt={`${project.title} - ${activePass}`}
                  className="w-full h-full object-cover transition-opacity duration-300"
                  referrerPolicy="no-referrer"
                />

                {/* Active Pass Label Tag */}
                <div className="absolute top-3 left-3 px-3 py-1 rounded-md bg-black/80 backdrop-blur-md border border-white/10 text-[11px] font-mono text-[#F6B73C] uppercase tracking-widest">
                  PASS: {activePass}
                </div>

                {/* Fullscreen view trigger */}
                <button
                  onClick={() => setIsFullscreenImage(true)}
                  className="absolute bottom-3 right-3 px-3 py-1.5 rounded-md bg-black/80 hover:bg-black backdrop-blur-md border border-white/10 text-xs font-mono text-[#F5F7FA] flex items-center gap-2 opacity-0 group-hover:opacity-100 transition-opacity"
                >
                  <Eye className="w-3.5 h-3.5 text-[#D97706]" />
                  <span>Inspect High-Res</span>
                </button>
              </div>

              {/* AAA Texture Pass Switcher Buttons */}
              <div className="mb-6">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-xs font-mono text-[#A9B0BB] uppercase tracking-widest flex items-center gap-1.5">
                    <Layers className="w-3.5 h-3.5 text-[#D97706]" />
                    <span>INSPECT TECHNICAL PASSES</span>
                  </span>
                  <span className="text-[10px] font-mono text-[#D97706]">
                    CLICK TO SWITCH MAP
                  </span>
                </div>

                <div className="grid grid-cols-2 sm:grid-cols-5 gap-2">
                  {passButtons.map((pass) => {
                    const isActive = activePass === pass.key;
                    return (
                      <button
                        key={pass.key}
                        onClick={() => setActivePass(pass.key)}
                        className={`p-2.5 rounded-lg text-left transition-all border ${
                          isActive
                            ? 'bg-[#D97706]/15 border-[#D97706] text-[#F6B73C] shadow-[0_0_12px_rgba(217,119,6,0.2)]'
                            : 'bg-[#1B2129] border-white/5 text-[#A9B0BB] hover:border-white/20 hover:text-[#F5F7FA]'
                        }`}
                      >
                        <div className="text-xs font-semibold font-sans">{pass.label}</div>
                        <div className="text-[9px] font-mono opacity-70 mt-0.5">{pass.sub}</div>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Artistic & Technical Breakdown Notes */}
              <div className="space-y-3 bg-[#1B2129]/60 p-4 rounded-xl border border-white/5">
                <h4 className="text-xs font-mono text-[#D97706] uppercase tracking-widest font-bold">
                  ARTISTIC INTENT & WORKFLOW BREAKDOWN
                </h4>
                <ul className="space-y-2 text-xs text-[#A9B0BB] leading-relaxed">
                  {project.artisticNotes.map((note, idx) => (
                    <li key={idx} className="flex items-start gap-2">
                      <Check className="w-3.5 h-3.5 text-[#16C784] shrink-0 mt-0.5" />
                      <span>{note}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Right Column: Project Specifications & Meta */}
            <div className="lg:col-span-4 p-6 flex flex-col justify-between space-y-6 bg-[#161B22]">
              <div>
                <h3 className="text-xs font-mono text-[#A9B0BB] uppercase tracking-widest mb-2">
                  PROJECT OVERVIEW
                </h3>
                <p className="text-xs text-[#F5F7FA]/90 leading-relaxed font-sans mb-6">
                  {project.fullDescription}
                </p>

                {/* Software Used */}
                <div className="mb-6">
                  <h4 className="text-xs font-mono text-[#A9B0BB] uppercase tracking-widest mb-2.5">
                    SOFTWARE STACK
                  </h4>
                  <div className="flex flex-wrap gap-2">
                    {project.software.map((sw) => (
                      <span
                        key={sw}
                        className="px-2.5 py-1 rounded-md bg-[#1B2129] border border-white/10 text-xs font-mono text-[#F5F7FA]"
                      >
                        {sw}
                      </span>
                    ))}
                  </div>
                </div>

                {/* AAA Technical Specs Sheet */}
                <div className="bg-[#0E1014] p-4 rounded-xl border border-white/10 space-y-3">
                  <h4 className="text-xs font-mono text-[#D97706] uppercase tracking-widest font-bold flex items-center justify-between">
                    <span>TECHNICAL SPECIFICATIONS</span>
                    <Box className="w-3.5 h-3.5" />
                  </h4>

                  <div className="space-y-2 text-xs font-mono divide-y divide-white/5">
                    <div className="flex justify-between pt-1">
                      <span className="text-[#A9B0BB]">Poly Count:</span>
                      <span className="text-[#F5F7FA] font-bold">{project.specs.polyCount}</span>
                    </div>
                    <div className="flex justify-between pt-2">
                      <span className="text-[#A9B0BB]">Triangles:</span>
                      <span className="text-[#F5F7FA]">{project.specs.triangles}</span>
                    </div>
                    <div className="flex justify-between pt-2">
                      <span className="text-[#A9B0BB]">Texel Density:</span>
                      <span className="text-[#F6B73C]">{project.specs.textureResolution}</span>
                    </div>
                    <div className="flex justify-between pt-2">
                      <span className="text-[#A9B0BB]">Render Engine:</span>
                      <span className="text-[#F5F7FA]">{project.specs.renderEngine}</span>
                    </div>
                    <div className="flex justify-between pt-2">
                      <span className="text-[#A9B0BB]">Target Pipeline:</span>
                      <span className="text-[#F5F7FA] text-right">{project.specs.targetPipeline}</span>
                    </div>
                  </div>

                  {/* Map Types Badges */}
                  <div className="pt-2">
                    <span className="block text-[10px] font-mono text-[#A9B0BB] uppercase mb-1.5">
                      MAP TYPES BAKED:
                    </span>
                    <div className="flex flex-wrap gap-1">
                      {project.specs.mapTypes.map((map) => (
                        <span
                          key={map}
                          className="px-1.5 py-0.5 rounded text-[9px] font-mono bg-[#1B2129] text-[#A9B0BB] border border-white/5"
                        >
                          {map}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              {/* Prev / Next Project Footer Controls */}
              <div className="pt-4 border-t border-white/10 flex items-center justify-between text-xs font-mono">
                {prevProject ? (
                  <button
                    onClick={() => onSelectProject && onSelectProject(prevProject)}
                    className="flex items-center gap-1.5 text-[#A9B0BB] hover:text-[#F6B73C] transition-colors"
                  >
                    <ChevronLeft className="w-4 h-4" />
                    <span>PREV PROJECT</span>
                  </button>
                ) : <span />}

                {nextProject && (
                  <button
                    onClick={() => onSelectProject && onSelectProject(nextProject)}
                    className="flex items-center gap-1.5 text-[#A9B0BB] hover:text-[#F6B73C] transition-colors ml-auto"
                  >
                    <span>NEXT PROJECT</span>
                    <ChevronRight className="w-4 h-4" />
                  </button>
                )}
              </div>
            </div>
          </div>
        </motion.div>

        {/* Fullscreen Image Overlay */}
        <AnimatePresence>
          {isFullscreenImage && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsFullscreenImage(false)}
              className="fixed inset-0 z-[10000] bg-black/95 flex items-center justify-center p-4 cursor-zoom-out"
            >
              <img
                src={currentImageUrl}
                alt={project.title}
                className="max-w-full max-h-full object-contain rounded-lg shadow-2xl"
                referrerPolicy="no-referrer"
              />
              <button
                onClick={() => setIsFullscreenImage(false)}
                className="absolute top-4 right-4 p-3 rounded-full bg-white/10 hover:bg-white/20 text-white transition-colors"
              >
                <X className="w-6 h-6" />
              </button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </AnimatePresence>
  );
};
