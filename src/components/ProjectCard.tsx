import React from 'react';
import { motion } from 'motion/react';
import { Eye, Sparkles } from 'lucide-react';
import { Project } from '../types';

interface ProjectCardProps {
  project: Project;
  onSelect: (project: Project) => void;
  index: number;
  darkMode?: boolean;
}

export const ProjectCard: React.FC<ProjectCardProps> = ({ project, onSelect, index, darkMode = true }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 25 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: (index % 6) * 0.08 }}
      className={`group relative border rounded-2xl overflow-hidden transition-all duration-300 flex flex-col cursor-pointer transform active:scale-[0.98] sm:hover:-translate-y-1 w-full ${
        darkMode
          ? 'bg-[#1B2129]/90 border-white/10 hover:border-white/20 shadow-lg hover:shadow-2xl'
          : 'bg-white border-[#E2E8F0] hover:border-[#F47A20]/40 shadow-md hover:shadow-xl'
      }`}
      onClick={() => onSelect(project)}
    >
      {/* Cover Image Container */}
      <div className="relative aspect-[16/9] w-full overflow-hidden bg-black/50 shrink-0">
        <img
          src={project.coverImage}
          alt={project.title}
          className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
          referrerPolicy="no-referrer"
          loading="lazy"
        />

        {/* Gradient Overlay */}
        <div className={`absolute inset-0 bg-gradient-to-t via-transparent opacity-80 group-hover:opacity-60 transition-opacity ${
          darkMode ? 'from-[#1B2129] to-black/30' : 'from-white/80 to-black/20'
        }`} />

        {/* Category Badge */}
        <div className={`absolute top-2.5 left-2.5 sm:top-3 sm:left-3 px-2.5 py-1 rounded-lg text-[11px] sm:text-xs font-medium backdrop-blur-md border ${
          darkMode
            ? 'bg-black/60 border-white/10 text-[#F6B73C]'
            : 'bg-white/90 border-[#E2E8F0] text-[#F47A20] font-semibold'
        }`}>
          {project.categoryLabel}
        </div>

        {/* Featured Tag */}
        {project.featured && (
          <div className={`absolute top-2.5 right-2.5 sm:top-3 sm:right-3 px-2.5 py-1 rounded-lg text-[11px] sm:text-xs font-bold flex items-center gap-1 shadow-sm ${
            darkMode ? 'bg-[#D97706] text-black' : 'bg-[#F47A20] text-white'
          }`}>
            <Sparkles className="w-3 h-3" />
            <span>Featured</span>
          </div>
        )}

        {/* Desktop Hover Action Overlay */}
        <div className="hidden sm:flex absolute inset-0 items-center justify-center bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 backdrop-blur-[2px]">
          <span className={`inline-flex items-center gap-2 px-4 py-2 rounded-xl font-semibold text-xs shadow-md transform group-hover:scale-105 active:scale-95 transition-all ${
            darkMode
              ? 'bg-[#D97706] hover:bg-[#F6B73C] text-black'
              : 'bg-[#F47A20] hover:bg-[#e06912] text-white'
          }`}>
            <Eye className="w-4 h-4" />
            <span>View Project</span>
          </span>
        </div>
      </div>

      {/* Card Body */}
      <div className="p-4 sm:p-5 flex-1 flex flex-col justify-between">
        <div>
          {/* Title */}
          <h3 className={`text-base sm:text-lg font-bold font-heading transition-colors mb-2 line-clamp-2 leading-snug ${
            darkMode ? 'text-[#F5F7FA] group-hover:text-[#F6B73C]' : 'text-[#151515] group-hover:text-[#F47A20]'
          }`}>
            {project.title}
          </h3>

          {/* Short Description */}
          <p className={`text-xs sm:text-sm line-clamp-2 sm:line-clamp-3 leading-relaxed font-sans transition-colors mb-3.5 ${
            darkMode ? 'text-[#A9B0BB]' : 'text-[#5E6673]'
          }`}>
            {project.shortDescription}
          </p>

          {/* Software Tags */}
          {project.software && project.software.length > 0 && (
            <div className="flex flex-wrap items-center gap-1.5 mb-4">
              {project.software.map((sw) => (
                <span
                  key={sw}
                  className={`px-2 py-0.5 rounded-md text-[10px] sm:text-[11px] font-mono font-medium border ${
                    darkMode
                      ? 'bg-black/30 border-white/10 text-[#A9B0BB]'
                      : 'bg-slate-100 border-slate-200 text-[#5E6673]'
                  }`}
                >
                  {sw}
                </span>
              ))}
            </div>
          )}
        </div>

        {/* View Project Button */}
        <div className="pt-2 border-t border-white/5 flex items-center justify-between">
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              onSelect(project);
            }}
            className={`w-full min-h-[48px] px-4 py-2.5 rounded-xl text-xs font-bold font-sans tracking-wide uppercase transition-all flex items-center justify-center gap-2 active:scale-[0.98] shadow-md ${
              darkMode
                ? 'bg-[#D97706] hover:bg-[#F6B73C] text-black shadow-[#D97706]/15'
                : 'bg-[#F47A20] hover:bg-[#e06912] text-white shadow-[#F47A20]/15'
            }`}
          >
            <Eye className="w-4 h-4" />
            <span>View Project</span>
          </button>
        </div>
      </div>
    </motion.div>
  );
};
