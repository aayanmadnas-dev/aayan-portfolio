// src/components/Projects.tsx
import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ExternalLink, Github, CheckCircle2, Sparkles, FolderGit2, ArrowUpRight } from 'lucide-react';
import { profile, Project } from '@/data/profile';
import { SectionReveal } from './SectionReveal';

type FilterType = 'All' | 'Web Dev' | 'C++' | 'Creative';

export const Projects: React.FC = () => {
  const [filter, setFilter] = useState<FilterType>('All');

  const filteredProjects = profile.projects.filter((p) => {
    if (filter === 'All') return true;
    return p.filterCategory === filter;
  });

  return (
    <section id="projects" className="py-28 md:py-36 relative bg-[#0d0d0d]">
      {/* Background Accent */}
      <div className="absolute top-1/4 left-10 w-96 h-96 bg-orange-500/5 rounded-full blur-[150px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 sm:px-8 relative z-10">
        <SectionReveal>
          <div className="flex items-center gap-3 mb-4">
            <span className="text-xs uppercase font-mono tracking-widest text-orange-500 font-semibold">
              // 03. CRAFT &amp; CODE
            </span>
            <div className="h-[1px] w-12 bg-orange-500/30" />
          </div>
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div>
              <h2 className="text-4xl sm:text-5xl md:text-6xl font-black tracking-tight text-white uppercase">
                Featured <span className="text-orange-500">Work</span>
              </h2>
              <p className="text-gray-400 mt-3 text-base max-w-xl">
                Real software solutions, from retail business management systems to algorithms and interactive 3D web experiences.
              </p>
            </div>

            {/* Filter buttons */}
            <div className="flex flex-wrap gap-2 p-1.5 rounded-xl bg-[#141414] border border-white/10 w-fit">
              {(['All', 'Web Dev', 'C++', 'Creative'] as FilterType[]).map((cat) => {
                const isActive = filter === cat;
                return (
                  <button
                    key={cat}
                    onClick={() => setFilter(cat)}
                    className={`relative px-4 py-2 rounded-lg text-xs font-mono font-medium transition-colors cursor-pointer ${
                      isActive ? 'text-white' : 'text-gray-400 hover:text-white'
                    }`}
                  >
                    {isActive && (
                      <motion.div
                        layoutId="activeProjectFilter"
                        className="absolute inset-0 bg-orange-500 rounded-lg shadow-accent-glow"
                        transition={{ type: 'spring', bounce: 0.2, duration: 0.5 }}
                      />
                    )}
                    <span className="relative z-10">{cat}</span>
                  </button>
                );
              })}
            </div>
          </div>
        </SectionReveal>

        {/* Projects Grid */}
        <AnimatePresence mode="popLayout">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-8">
            {filteredProjects.map((project: Project, index) => {
              const isLarge = project.featured;

              return (
                <motion.div
                  key={project.id}
                  layout
                  initial={{ opacity: 0, y: 25 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.4, delay: index * 0.08 }}
                  className={`rounded-3xl bg-[#141414] border border-white/10 overflow-hidden flex flex-col justify-between hover:border-orange-500/50 transition-all duration-300 shadow-xl group ${
                    isLarge ? 'lg:col-span-12' : 'lg:col-span-6'
                  }`}
                >
                  {/* Top Color Accent Line */}
                  <div
                    className="h-1.5 w-full"
                    style={{ backgroundColor: project.color }}
                  />

                  {/* Card Main Body */}
                  <div className={`p-6 sm:p-8 flex flex-col justify-between flex-grow ${isLarge ? 'lg:p-10' : ''}`}>
                    <div>
                      {/* Top Meta: Category & Featured Flag */}
                      <div className="flex items-center justify-between gap-3 mb-5">
                        <span className="px-3 py-1 rounded-full text-xs font-mono tracking-wider uppercase bg-white/5 border border-white/10 text-orange-400">
                          {project.category}
                        </span>

                        {project.featured && (
                          <span className="flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-mono font-semibold bg-orange-500/15 border border-orange-500/30 text-orange-400">
                            <Sparkles className="w-3.5 h-3.5" />
                            Flagship SaaS
                          </span>
                        )}
                      </div>

                      {/* Project Title */}
                      <h3 className="text-2xl sm:text-3xl font-black text-white group-hover:text-orange-400 transition-colors mb-4 flex items-center gap-2">
                        <span>{project.name}</span>
                        {project.live && (
                          <ArrowUpRight className="w-5 h-5 text-gray-500 group-hover:text-orange-400 transition-colors hidden sm:inline-block" />
                        )}
                      </h3>

                      {/* Description */}
                      <p className="text-gray-300 text-sm sm:text-base leading-relaxed mb-6 font-normal">
                        {project.description}
                      </p>

                      {/* Key Features List */}
                      <div className="mb-8">
                        <h4 className="text-xs font-mono uppercase tracking-wider text-gray-400 mb-3 flex items-center gap-1.5">
                          <FolderGit2 className="w-3.5 h-3.5 text-orange-500" />
                          Key Highlights &amp; Architecture:
                        </h4>
                        <div
                          className={`grid gap-2.5 ${
                            isLarge ? 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-3' : 'grid-cols-1'
                          }`}
                        >
                          {project.features.map((feat, fIndex) => (
                            <div
                              key={fIndex}
                              className="flex items-start gap-2.5 text-xs sm:text-sm text-gray-300 bg-white/[0.02] p-2.5 rounded-xl border border-white/[0.05]"
                            >
                              <CheckCircle2 className="w-4 h-4 text-orange-500 flex-shrink-0 mt-0.5" />
                              <span>{feat}</span>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>

                    {/* Bottom: Tech Tags + Links */}
                    <div className="pt-6 border-t border-white/10 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                      {/* Tech Stack Pills */}
                      <div className="flex flex-wrap gap-2">
                        {project.tech.map((t) => (
                          <span
                            key={t}
                            className="px-2.5 py-1 rounded-md text-xs font-mono bg-white/5 border border-white/10 text-gray-400"
                          >
                            {t}
                          </span>
                        ))}
                      </div>

                      {/* Action Links */}
                      <div className="flex items-center gap-3">
                        {project.github ? (
                          <a
                            href={project.github}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 text-xs font-mono font-medium text-white transition-all hover:scale-105"
                          >
                            <Github className="w-4 h-4" />
                            <span>Code</span>
                          </a>
                        ) : (
                          <span className="text-[11px] font-mono text-gray-400 italic">
                            Internal/Academic Project
                          </span>
                        )}

                        {project.live && (
                          <a
                            href={project.live}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-orange-500 hover:bg-orange-600 text-xs font-mono font-semibold text-white transition-all shadow-accent-glow hover:scale-105"
                          >
                            <ExternalLink className="w-4 h-4" />
                            <span>Live App</span>
                          </a>
                        )}
                      </div>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </AnimatePresence>
      </div>
    </section>
  );
};

export default Projects;
