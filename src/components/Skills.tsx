// src/components/Skills.tsx
import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Layers, Terminal, Sparkles } from 'lucide-react';
import { profile, SkillCategory } from '@/data/profile';
import { SectionReveal } from './SectionReveal';

export const Skills: React.FC = () => {
  const categories = profile.skills.map((s) => s.category);
  const [activeCategory, setActiveCategory] = useState<string>(categories[0]);

  const currentCategoryData = profile.skills.find(
    (c) => c.category === activeCategory
  ) as SkillCategory;

  return (
    <section id="skills" className="py-28 md:py-36 relative bg-[#0a0a0a]">
      {/* Ambient Lighting */}
      <div className="absolute top-1/3 right-0 w-80 h-80 bg-orange-500/5 rounded-full blur-[140px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 sm:px-8 relative z-10">
        <SectionReveal>
          <div className="flex items-center gap-3 mb-4">
            <span className="text-xs uppercase font-mono tracking-widest text-orange-500 font-semibold">
              // 02. CAPABILITIES
            </span>
            <div className="h-[1px] w-12 bg-orange-500/30" />
          </div>
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-16">
            <div>
              <h2 className="text-4xl sm:text-5xl md:text-6xl font-black tracking-tight text-white uppercase">
                Technical <span className="text-orange-500">Arsenal</span>
              </h2>
              <p className="text-gray-400 mt-3 text-base max-w-xl">
                Practical programming languages, web technologies, engineering fundamentals, and emerging analytical tools.
              </p>
            </div>

            {/* Note clarifying genuine skill representation */}
            <div className="flex items-center gap-2 px-3.5 py-2 rounded-xl bg-white/5 border border-white/10 text-xs text-gray-400 font-mono">
              <Sparkles className="w-4 h-4 text-orange-500" />
              <span>Real-world practical experience</span>
            </div>
          </div>
        </SectionReveal>

        {/* Category Tabs */}
        <SectionReveal delay={0.1}>
          <div className="flex flex-wrap gap-2.5 sm:gap-3 mb-12 p-2 rounded-2xl bg-[#141414] border border-white/10 w-fit">
            {categories.map((category) => {
              const isActive = activeCategory === category;
              return (
                <button
                  key={category}
                  onClick={() => setActiveCategory(category)}
                  className={`relative px-4 sm:px-5 py-2.5 rounded-xl text-xs sm:text-sm font-medium transition-colors cursor-pointer ${
                    isActive ? 'text-white' : 'text-gray-400 hover:text-white'
                  }`}
                >
                  {isActive && (
                    <motion.div
                      layoutId="activeSkillTab"
                      className="absolute inset-0 bg-orange-500 rounded-xl shadow-accent-glow"
                      transition={{ type: 'spring', bounce: 0.2, duration: 0.6 }}
                    />
                  )}
                  <span className="relative z-10 flex items-center gap-2">
                    {category}
                  </span>
                </button>
              );
            })}
          </div>
        </SectionReveal>

        {/* Dynamic Skill Cards Grid */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeCategory}
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -15 }}
            transition={{ duration: 0.3 }}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5"
          >
            {currentCategoryData.items.map((skill, index) => (
              <motion.div
                key={skill.name}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3, delay: index * 0.05 }}
                whileHover={{ y: -6, borderColor: 'rgba(255, 102, 0, 0.5)' }}
                className="group relative p-6 rounded-2xl bg-[#141414] border border-white/10 hover:border-orange-500/40 transition-all shadow-lg flex flex-col justify-between overflow-hidden"
              >
                {/* Subtle Hover Gradient Glow */}
                <div className="absolute inset-0 bg-gradient-to-br from-orange-500/10 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none" />

                <div className="flex items-center justify-between mb-4 relative z-10">
                  <div className="w-12 h-12 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center text-2xl group-hover:scale-110 group-hover:bg-orange-500/20 transition-all">
                    {skill.icon}
                  </div>
                  <span className="text-[11px] font-mono uppercase tracking-widest text-gray-500 group-hover:text-orange-400 transition-colors">
                    0{index + 1}
                  </span>
                </div>

                <div className="relative z-10">
                  <h3 className="text-lg font-bold text-white group-hover:text-orange-400 transition-colors">
                    {skill.name}
                  </h3>
                  <p className="text-xs font-mono text-gray-400 mt-1">
                    {activeCategory}
                  </p>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </AnimatePresence>

        {/* All skills quick snapshot row */}
        <SectionReveal delay={0.3} className="mt-16 pt-12 border-t border-white/10">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <span className="text-xs font-mono uppercase text-gray-400 tracking-wider flex items-center gap-2">
              <Layers className="w-4 h-4 text-orange-500" />
              Full Stack Competency Overview:
            </span>
            <div className="flex flex-wrap gap-2">
              {['C++', 'Python', 'JavaScript', 'PHP', 'HTML5/CSS3', 'OOP & DSA', 'React & Vite', 'Jupyter'].map((item) => (
                <span
                  key={item}
                  className="px-3 py-1 rounded-full text-xs font-mono bg-white/5 border border-white/10 text-gray-300"
                >
                  {item}
                </span>
              ))}
            </div>
          </div>
        </SectionReveal>
      </div>
    </section>
  );
};

export default Skills;
