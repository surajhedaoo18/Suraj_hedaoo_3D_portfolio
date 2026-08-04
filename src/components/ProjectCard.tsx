import React from 'react';
import { motion } from 'motion/react';
import { Eye, Layers, Sparkles } from 'lucide-react';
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
      className={`group relative border rounded-2xl overflow-hidden transition-all duration-300 flex flex-col cursor-pointer transform hover:-translate-y-1 ${
        darkMode
          ? 'bg-[#1B2129]/90 border-white/10 hover:border-white/20 shadow-lg hover:shadow-2xl'
          : 'bg-white border-[#E2E8F0] hover:border-[#F47A20]/40 shadow-md hover:shadow-xl'
      }`}
      onClick={() => onSelect(project)}
    >
      {/* Thumbnail Container */}
      <div className="relative aspect-[16/9] w-full overflow-hidden bg-black/50">
        <img
          src={project.coverImage}
          alt={project.title}
          className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
          referrerPolicy="no-referrer"
        />

        {/* Gradient Overlay */}
        <div className={`absolute inset-0 bg-gradient-to-t via-transparent opacity-80 group-hover:opacity-60 transition-opacity ${
          darkMode ? 'from-[#1B2129] to-black/30' : 'from-white/80 to-black/20'
        }`} />

        {/* Category Badge */}
        <div className={`absolute top-3 left-3 px-2.5 py-1 rounded-lg text-xs font-medium backdrop-blur-md border ${
          darkMode
            ? 'bg-black/60 border-white/10 text-[#F6B73C]'
            : 'bg-white/90 border-[#E2E8F0] text-[#F47A20] font-semibold'
        }`}>
          {project.categoryLabel}
        </div>

        {/* Featured Tag */}
        {project.featured && (
          <div className={`absolute top-3 right-3 px-2.5 py-1 rounded-lg text-xs font-bold flex items-center gap-1 shadow-sm ${
            darkMode ? 'bg-[#D97706] text-black' : 'bg-[#F47A20] text-white'
          }`}>
            <Sparkles className="w-3 h-3" />
            <span>Featured</span>
          </div>
        )}

        {/* Hover Action Overlay */}
        <div className="absolute inset-0 flex items-center justify-center bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 backdrop-blur-[2px]">
          <span className={`inline-flex items-center gap-2 px-4 py-2 rounded-xl font-semibold text-xs shadow-md transform group-hover:scale-105 active:scale-95 transition-all ${
            darkMode
              ? 'bg-[#D97706] hover:bg-[#F6B73C] text-black'
              : 'bg-[#F47A20] hover:bg-[#e06912] text-white'
          }`}>
            <Eye className="w-4 h-4" />
            <span>View Project Breakdown</span>
          </span>
        </div>
      </div>

      {/* Card Content */}
      <div className="p-5 flex-1 flex flex-col justify-between">
        <div>
          <h3 className={`text-lg font-bold font-heading transition-colors mb-2 line-clamp-1 ${
            darkMode ? 'text-[#F5F7FA] group-hover:text-[#F6B73C]' : 'text-[#151515] group-hover:text-[#F47A20]'
          }`}>
            {project.title}
          </h3>

          <p className={`text-xs line-clamp-2 leading-relaxed font-sans mb-4 transition-colors ${
            darkMode ? 'text-[#A9B0BB]' : 'text-[#5E6673]'
          }`}>
            {project.shortDescription}
          </p>
        </div>

        {/* Software Tags & Tech Specs Row */}
        <div className={`pt-3 border-t flex items-center justify-between text-xs transition-colors ${
          darkMode ? 'border-white/[0.06] text-[#A9B0BB]' : 'border-[#E2E8F0] text-[#5E6673]'
        }`}>
          <div className="flex flex-wrap gap-1.5 max-w-[70%]">
            {project.software.slice(0, 3).map((sw) => (
              <span
                key={sw}
                className={`px-2 py-0.5 rounded-md text-[11px] font-medium border ${
                  darkMode ? 'bg-[#161B22] border-white/5 text-[#A9B0BB]' : 'bg-[#F5F7FA] border-[#E2E8F0] text-[#5E6673]'
                }`}
              >
                {sw}
              </span>
            ))}
            {project.software.length > 3 && (
              <span className={`px-1.5 py-0.5 rounded-md text-[10px] font-medium ${
                darkMode ? 'bg-[#161B22] text-[#D97706]' : 'bg-slate-100 text-[#F47A20]'
              }`}>
                +{project.software.length - 3}
              </span>
            )}
          </div>

          <span className={`font-semibold text-xs ${darkMode ? 'text-[#D97706]' : 'text-[#F47A20]'}`}>
            {project.specs.polyCount.split(' ')[0]}
          </span>
        </div>
      </div>
    </motion.div>
  );
};
