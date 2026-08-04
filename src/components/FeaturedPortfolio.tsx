import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Search, Filter, Layers, Box, Film, Home, Sparkles, RefreshCw, ArrowUpDown } from 'lucide-react';
import { Project, CategoryItem } from '../types';
import { ProjectCard } from './ProjectCard';

interface FeaturedPortfolioProps {
  projects: Project[];
  categories: CategoryItem[];
  onSelectProject: (project: Project) => void;
  darkMode?: boolean;
}

export const FeaturedPortfolio: React.FC<FeaturedPortfolioProps> = ({
  projects,
  categories,
  onSelectProject,
  darkMode = true,
}) => {
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedSoftware, setSelectedSoftware] = useState<string>('all');
  const [sortBy, setSortBy] = useState<'featured' | 'newest' | 'oldest'>('featured');

  const allSoftwareTags = useMemo(() => {
    const tagsSet = new Set<string>();
    projects.forEach((p) => p.software.forEach((s) => tagsSet.add(s)));
    return ['all', ...Array.from(tagsSet)];
  }, [projects]);

  const filteredProjects = useMemo(() => {
    let result = projects.filter((project) => {
      // Category filter
      if (selectedCategory !== 'all' && project.category !== selectedCategory) {
        return false;
      }
      // Software filter
      if (selectedSoftware !== 'all' && !project.software.includes(selectedSoftware)) {
        return false;
      }
      // Search query across title, description, tags, software
      if (searchQuery.trim() !== '') {
        const query = searchQuery.toLowerCase();
        const matchesTitle = project.title.toLowerCase().includes(query);
        const matchesDesc = project.shortDescription.toLowerCase().includes(query);
        const matchesSoftware = project.software.some((s) => s.toLowerCase().includes(query));
        const matchesTags = (project.tags || []).some((t) => t.toLowerCase().includes(query));
        return matchesTitle || matchesDesc || matchesSoftware || matchesTags;
      }
      return true;
    });

    // Sort result
    if (sortBy === 'featured') {
      result.sort((a, b) => (b.featured ? 1 : 0) - (a.featured ? 1 : 0));
    } else if (sortBy === 'newest') {
      result.sort((a, b) => b.id.localeCompare(a.id));
    } else if (sortBy === 'oldest') {
      result.sort((a, b) => a.id.localeCompare(b.id));
    }

    return result;
  }, [projects, selectedCategory, selectedSoftware, searchQuery, sortBy]);

  return (
    <section id="portfolio" className="py-12 sm:py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto relative z-10">
      {/* Header */}
      <div className={`flex flex-col md:flex-row md:items-end justify-between mb-8 sm:mb-12 border-b pb-5 sm:pb-6 transition-colors duration-300 ${
        darkMode ? 'border-white/[0.08]' : 'border-[#E2E8F0]'
      }`}>
        <div>
          <div className={`inline-flex items-center gap-2 text-xs font-medium tracking-wider uppercase mb-1.5 sm:mb-2 ${
            darkMode ? 'text-[#D97706]' : 'text-[#F47A20]'
          }`}>
            <Layers className="w-3.5 h-3.5" />
            <span>Showcase Gallery</span>
          </div>
          <h2 className={`text-2.5xl sm:text-4xl md:text-5xl font-bold font-heading tracking-tight transition-colors duration-300 ${
            darkMode ? 'text-[#F5F7FA]' : 'text-[#151515]'
          }`}>
            Selected Works
          </h2>
        </div>

        <p className={`text-sm sm:text-sm font-sans max-w-md mt-3 md:mt-0 leading-relaxed transition-colors duration-300 ${
          darkMode ? 'text-[#A9B0BB]' : 'text-[#5E6673]'
        }`}>
          Curated real-time environments, game-ready assets, architectural visualizations, and Unreal Engine cinematics created for production standards.
        </p>
      </div>

      {/* Filter Toolbar */}
      <div className="flex flex-col gap-3.5 sm:gap-4 mb-8 sm:mb-10">
        {/* Dynamic Category Buttons */}
        <div className="flex items-center gap-2 overflow-x-auto pb-2 scrollbar-none w-full">
          <button
            onClick={() => setSelectedCategory('all')}
            className={`flex items-center gap-2 px-3.5 sm:px-4 py-2 sm:py-2 rounded-xl text-xs font-medium transition-all border shrink-0 min-h-[40px] ${
              selectedCategory === 'all'
                ? darkMode
                  ? 'bg-[#D97706] text-black border-[#D97706] font-semibold shadow-sm'
                  : 'bg-[#F47A20] text-white border-[#F47A20] font-semibold shadow-sm'
                : darkMode
                ? 'bg-[#1B2129] text-[#A9B0BB] border-white/5 hover:border-white/20 hover:text-[#F5F7FA]'
                : 'bg-white text-[#5E6673] border-[#E2E8F0] hover:border-[#F47A20] hover:text-[#151515] shadow-sm'
            }`}
          >
            <Layers className="w-3.5 h-3.5" />
            <span>All Projects</span>
            <span
              className={`px-1.5 py-0.5 rounded text-[10px] ${
                selectedCategory === 'all'
                  ? darkMode ? 'bg-black/20 text-black font-bold' : 'bg-white/20 text-white font-bold'
                  : darkMode ? 'bg-white/10 text-[#A9B0BB]' : 'bg-slate-100 text-[#5E6673]'
              }`}
            >
              {projects.length}
            </span>
          </button>

          {categories.map((cat) => {
            const isActive = selectedCategory === cat.slug;
            const count = projects.filter((p) => p.category === cat.slug).length;

            return (
              <button
                key={cat.id}
                onClick={() => setSelectedCategory(cat.slug)}
                className={`flex items-center gap-2 px-3.5 sm:px-4 py-2 sm:py-2 rounded-xl text-xs font-medium transition-all border shrink-0 min-h-[40px] ${
                  isActive
                    ? darkMode
                      ? 'bg-[#D97706] text-black border-[#D97706] font-semibold shadow-sm'
                      : 'bg-[#F47A20] text-white border-[#F47A20] font-semibold shadow-sm'
                    : darkMode
                    ? 'bg-[#1B2129] text-[#A9B0BB] border-white/5 hover:border-white/20 hover:text-[#F5F7FA]'
                    : 'bg-white text-[#5E6673] border-[#E2E8F0] hover:border-[#F47A20] hover:text-[#151515] shadow-sm'
                }`}
              >
                <span>{cat.icon}</span>
                <span>{cat.name}</span>
                <span
                  className={`px-1.5 py-0.5 rounded text-[10px] ${
                    isActive
                      ? darkMode ? 'bg-black/20 text-black font-bold' : 'bg-white/20 text-white font-bold'
                      : darkMode ? 'bg-white/10 text-[#A9B0BB]' : 'bg-slate-100 text-[#5E6673]'
                  }`}
                >
                  {count}
                </span>
              </button>
            );
          })}
        </div>

        {/* Search, Software Dropdown, & Sorting */}
        <div className={`grid grid-cols-1 sm:grid-cols-12 gap-3 p-3 rounded-xl border transition-colors duration-300 ${
          darkMode
            ? 'bg-[#161B22]/80 backdrop-blur-sm border-white/[0.08]'
            : 'bg-white border-[#E2E8F0] shadow-sm'
        }`}>
          <div className="sm:col-span-6 relative">
            <Search className={`w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 ${
              darkMode ? 'text-[#A9B0BB]' : 'text-[#5E6673]'
            }`} />
            <input
              type="text"
              placeholder="Search by keyword, asset, tags, or software..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className={`w-full border rounded-lg pl-10 pr-4 py-2.5 text-base sm:text-xs font-sans transition-all ${
                darkMode
                  ? 'bg-[#0E1014] border-white/10 text-[#F5F7FA] placeholder-[#A9B0BB]/50 focus:border-[#D97706] focus:ring-1 focus:ring-[#D97706]/30'
                  : 'bg-[#F5F7FA] border-[#E2E8F0] text-[#151515] placeholder-[#5E6673]/50 focus:border-[#F47A20] focus:ring-1 focus:ring-[#F47A20]/30'
              }`}
            />
          </div>

          <div className="sm:col-span-3">
            <select
              value={selectedSoftware}
              onChange={(e) => setSelectedSoftware(e.target.value)}
              className={`w-full border rounded-lg px-3 py-2.5 text-base sm:text-xs font-sans transition-all ${
                darkMode
                  ? 'bg-[#0E1014] border-white/10 text-[#F5F7FA] focus:border-[#D97706]'
                  : 'bg-[#F5F7FA] border-[#E2E8F0] text-[#151515] focus:border-[#F47A20]'
              }`}
            >
              <option value="all">Filter by Software (All)</option>
              {allSoftwareTags
                .filter((t) => t !== 'all')
                .map((sw) => (
                  <option key={sw} value={sw}>
                    {sw}
                  </option>
                ))}
            </select>
          </div>

          <div className="sm:col-span-3 flex items-center gap-2">
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as any)}
              className={`w-full border rounded-lg px-3 py-2.5 text-base sm:text-xs font-sans transition-all ${
                darkMode
                  ? 'bg-[#0E1014] border-white/10 text-[#F5F7FA] focus:border-[#D97706]'
                  : 'bg-[#F5F7FA] border-[#E2E8F0] text-[#151515] focus:border-[#F47A20]'
              }`}
            >
              <option value="featured">Sort: Featured First</option>
              <option value="newest">Sort: Newest First</option>
              <option value="oldest">Sort: Oldest First</option>
            </select>

            {(searchQuery || selectedSoftware !== 'all' || selectedCategory !== 'all') && (
              <button
                onClick={() => {
                  setSelectedCategory('all');
                  setSelectedSoftware('all');
                  setSearchQuery('');
                  setSortBy('featured');
                }}
                className={`p-2 rounded-lg shrink-0 transition-colors border ${
                  darkMode
                    ? 'bg-[#1B2129] text-[#A9B0BB] hover:text-white border-white/10'
                    : 'bg-[#F5F7FA] text-[#5E6673] hover:text-[#151515] border-[#E2E8F0]'
                }`}
                title="Reset Filters"
              >
                <RefreshCw className="w-4 h-4" />
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Projects Grid */}
      {filteredProjects.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {filteredProjects.map((project, idx) => (
            <ProjectCard
              key={project.id}
              project={project}
              onSelect={onSelectProject}
              index={idx}
              darkMode={darkMode}
            />
          ))}
        </div>
      ) : (
        <div className={`text-center py-20 rounded-xl border ${
          darkMode ? 'bg-[#161B22]/60 border-white/5' : 'bg-white border-[#E2E8F0] shadow-sm'
        }`}>
          <Layers className={`w-12 h-12 mx-auto mb-4 ${darkMode ? 'text-[#A9B0BB]/40' : 'text-[#5E6673]/40'}`} />
          <h3 className={`text-lg font-bold font-sans ${darkMode ? 'text-[#F5F7FA]' : 'text-[#151515]'}`}>
            No matching projects found
          </h3>
          <p className={`text-xs font-mono mt-1 ${darkMode ? 'text-[#A9B0BB]' : 'text-[#5E6673]'}`}>
            Try adjusting your search terms or filter selections.
          </p>
          <button
            onClick={() => {
              setSelectedCategory('all');
              setSelectedSoftware('all');
              setSearchQuery('');
              setSortBy('featured');
            }}
            className={`mt-4 px-4 py-2 rounded-md font-mono font-bold text-xs uppercase ${
              darkMode ? 'bg-[#D97706] text-black' : 'bg-[#F47A20] text-white'
            }`}
          >
            Clear All Filters
          </button>
        </div>
      )}
    </section>
  );
};

