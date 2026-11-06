// src/components/Journey.tsx
import React from 'react';
import { motion } from 'framer-motion';
import { Calendar, Compass, Milestone } from 'lucide-react';
import { profile } from '@/data/profile';
import { SectionReveal } from './SectionReveal';

export const Journey: React.FC = () => {
  return (
    <section id="journey" className="py-28 md:py-36 relative bg-[#0a0a0a]">
      {/* Background Accent */}
      <div className="absolute top-1/2 right-10 w-96 h-96 bg-orange-500/5 rounded-full blur-[150px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 sm:px-8 relative z-10">
        <SectionReveal>
          <div className="flex items-center gap-3 mb-4">
            <span className="text-xs uppercase font-mono tracking-widest text-orange-500 font-semibold">
              // 04. PROGRESSION
            </span>
            <div className="h-[1px] w-12 bg-orange-500/30" />
          </div>
          <h2 className="text-4xl sm:text-5xl md:text-6xl font-black tracking-tight text-white uppercase mb-4">
            My <span className="text-orange-500">Journey</span>
          </h2>
          <p className="text-gray-400 text-base max-w-xl mb-20">
            A milestone-driven engineering evolution—from writing foundational algorithms to developing SaaS products and investigating modern data systems.
          </p>
        </SectionReveal>

        {/* Vertical Timeline Container */}
        <div className="relative">
          {/* Vertical Center Line (desktop center, mobile left) */}
          <div className="absolute left-4 md:left-1/2 top-4 bottom-4 w-[2px] bg-gradient-to-b from-orange-500 via-orange-500/50 to-orange-500/10 -translate-x-1/2 pointer-events-none" />

          <div className="space-y-12 md:space-y-16">
            {profile.journey.map((item, index) => {
              const isEven = index % 2 === 0;

              return (
                <div
                  key={index}
                  className={`relative flex flex-col md:flex-row items-start ${
                    isEven ? 'md:flex-row-reverse' : ''
                  }`}
                >
                  {/* Timeline Center Node */}
                  <div className="absolute left-4 md:left-1/2 -translate-x-1/2 z-20 flex items-center justify-center">
                    <motion.div
                      initial={{ scale: 0 }}
                      whileInView={{ scale: 1 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.4, delay: 0.1 }}
                      className="w-8 h-8 rounded-full bg-[#0a0a0a] border-2 border-orange-500 flex items-center justify-center shadow-accent-glow"
                    >
                      <div className="w-2.5 h-2.5 rounded-full bg-orange-500" />
                    </motion.div>
                  </div>

                  {/* Content Card (Desktop: left or right side with 50% width; Mobile: offset from left line) */}
                  <div className="w-full md:w-1/2 pl-12 md:pl-0 md:px-10">
                    <motion.div
                      initial={{ opacity: 0, x: isEven ? 30 : -30 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true, margin: '-60px' }}
                      transition={{ duration: 0.6, delay: 0.15 }}
                      whileHover={{ y: -4 }}
                      className="p-6 sm:p-7 rounded-2xl bg-[#141414] border border-white/10 hover:border-orange-500/40 transition-all shadow-xl group"
                    >
                      {/* Year Badge */}
                      <div className="flex items-center justify-between gap-3 mb-3">
                        <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-mono font-semibold bg-orange-500/15 border border-orange-500/30 text-orange-400">
                          <Calendar className="w-3.5 h-3.5" />
                          {item.year}
                        </span>
                        <span className="text-[11px] font-mono text-gray-400 uppercase tracking-widest">
                          Phase 0{index + 1}
                        </span>
                      </div>

                      {/* Milestone Title */}
                      <h3 className="text-xl sm:text-2xl font-bold text-white group-hover:text-orange-400 transition-colors mb-2.5">
                        {item.title}
                      </h3>

                      {/* Description */}
                      <p className="text-sm sm:text-base text-gray-300 leading-relaxed font-normal">
                        {item.description}
                      </p>
                    </motion.div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Journey;
