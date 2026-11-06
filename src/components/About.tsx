// src/components/About.tsx
import React from 'react';
import { motion } from 'framer-motion';
import { Sparkles, Terminal, MapPin, GraduationCap, Code2, Compass } from 'lucide-react';
import { profile } from '@/data/profile';
import { SectionReveal } from './SectionReveal';

export const About: React.FC = () => {
  return (
    <section id="about" className="py-28 md:py-36 relative bg-[#0d0d0d] overflow-hidden">
      {/* Subtle Background Glow */}
      <div className="absolute top-1/2 left-0 -translate-y-1/2 w-96 h-96 bg-orange-500/5 rounded-full blur-[130px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 sm:px-8 relative z-10">
        <SectionReveal>
          <div className="flex items-center gap-3 mb-4">
            <span className="text-xs uppercase font-mono tracking-widest text-orange-500 font-semibold">
              // 01. ABOUT ME
            </span>
            <div className="h-[1px] w-12 bg-orange-500/30" />
          </div>
          <h2 className="text-4xl sm:text-5xl md:text-6xl font-black tracking-tight text-white uppercase mb-16">
            Beyond <span className="text-orange-500">The Code</span>
          </h2>
        </SectionReveal>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left Column: 5 Paragraphs & Highlights */}
          <div className="lg:col-span-7 flex flex-col gap-6">
            {profile.personal.bio.map((paragraph, index) => (
              <SectionReveal key={index} delay={index * 0.1}>
                <div className="flex items-start gap-4 p-5 rounded-2xl bg-white/[0.02] border border-white/[0.06] hover:border-orange-500/30 transition-all group">
                  <div className="mt-1 w-6 h-6 rounded-lg bg-orange-500/10 border border-orange-500/20 flex-shrink-0 flex items-center justify-center text-orange-400 group-hover:bg-orange-500 group-hover:text-white transition-colors text-xs font-mono">
                    0{index + 1}
                  </div>
                  <p className="text-base sm:text-lg text-gray-300 leading-relaxed font-normal">
                    {paragraph}
                  </p>
                </div>
              </SectionReveal>
            ))}

            {/* Quick Specs Badges */}
            <SectionReveal delay={0.5}>
              <div className="flex flex-wrap gap-3 pt-4">
                <div className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-[#161616] border border-white/10 text-xs text-gray-300 font-mono">
                  <MapPin className="w-3.5 h-3.5 text-orange-500" />
                  <span>{profile.personal.location}</span>
                </div>
                <div className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-[#161616] border border-white/10 text-xs text-gray-300 font-mono">
                  <GraduationCap className="w-3.5 h-3.5 text-orange-500" />
                  <span>Chameli Devi Group of Institutions</span>
                </div>
                <div className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-[#161616] border border-white/10 text-xs text-gray-300 font-mono">
                  <Compass className="w-3.5 h-3.5 text-orange-500" />
                  <span>Target Class of 2029</span>
                </div>
              </div>
            </SectionReveal>
          </div>

          {/* Right Column: Interactive Profile Spec Card & Stats */}
          <div className="lg:col-span-5 flex flex-col gap-6">
            {/* Terminal-inspired Profile Card */}
            <SectionReveal delay={0.2}>
              <div className="rounded-3xl bg-[#141414] border border-white/10 p-6 relative overflow-hidden shadow-2xl">
                {/* Header Dots */}
                <div className="flex items-center justify-between pb-5 border-b border-white/10 mb-6">
                  <div className="flex items-center gap-2">
                    <span className="w-3 h-3 rounded-full bg-red-500/80 inline-block" />
                    <span className="w-3 h-3 rounded-full bg-yellow-500/80 inline-block" />
                    <span className="w-3 h-3 rounded-full bg-emerald-500/80 inline-block" />
                  </div>
                  <div className="flex items-center gap-1.5 text-xs font-mono text-gray-400">
                    <Terminal className="w-3.5 h-3.5 text-orange-500" />
                    <span>aayan.config.ts</span>
                  </div>
                </div>

                {/* Code Representation */}
                <div className="font-mono text-xs sm:text-sm text-gray-300 space-y-2.5">
                  <p>
                    <span className="text-orange-400 font-semibold">const</span>{' '}
                    <span className="text-white">developer</span> = &#123;
                  </p>
                  <p className="pl-4">
                    <span className="text-gray-400">name:</span>{' '}
                    <span className="text-emerald-400">'{profile.personal.name}'</span>,
                  </p>
                  <p className="pl-4">
                    <span className="text-gray-400">role:</span>{' '}
                    <span className="text-emerald-400">'Software Engineer &amp; Student'</span>,
                  </p>
                  <p className="pl-4">
                    <span className="text-gray-400">college:</span>{' '}
                    <span className="text-emerald-400">'Chameli Devi Group of Inst.'</span>,
                  </p>
                  <p className="pl-4">
                    <span className="text-gray-400">location:</span>{' '}
                    <span className="text-emerald-400">'Indore, MP, India'</span>,
                  </p>
                  <p className="pl-4">
                    <span className="text-gray-400">interests:</span> [
                    <span className="text-emerald-400">'Web Dev'</span>,{' '}
                    <span className="text-emerald-400">'C++'</span>,{' '}
                    <span className="text-emerald-400">'Data Science'</span>],
                  </p>
                  <p className="pl-4">
                    <span className="text-gray-400">status:</span>{' '}
                    <span className="text-orange-400">'{profile.personal.availability}'</span>,
                  </p>
                  <p>&#125;;</p>
                </div>

                <div className="mt-6 pt-5 border-t border-white/10 flex items-center justify-between text-xs text-gray-400">
                  <div className="flex items-center gap-2">
                    <Code2 className="w-4 h-4 text-orange-500" />
                    <span>Clean Architecture &amp; OOP</span>
                  </div>
                  <div className="flex items-center gap-1.5 text-orange-400 font-mono">
                    <Sparkles className="w-3.5 h-3.5" />
                    <span>Constantly Evolving</span>
                  </div>
                </div>
              </div>
            </SectionReveal>

            {/* Stat Counters Grid */}
            <SectionReveal delay={0.4}>
              <div className="grid grid-cols-2 gap-4">
                {profile.stats.map((stat, i) => (
                  <motion.div
                    key={i}
                    whileHover={{ y: -4 }}
                    className="p-5 rounded-2xl bg-white/[0.03] border border-white/10 hover:border-orange-500/40 transition-all flex flex-col justify-center"
                  >
                    <span className="text-3xl sm:text-4xl font-black font-sans text-orange-500 mb-1">
                      {stat.value}
                    </span>
                    <span className="text-xs uppercase font-mono tracking-wider text-gray-400">
                      {stat.label}
                    </span>
                  </motion.div>
                ))}
              </div>
            </SectionReveal>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
