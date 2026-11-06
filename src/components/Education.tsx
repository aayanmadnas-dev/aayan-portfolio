// src/components/Education.tsx
import React from 'react';
import { motion } from 'framer-motion';
import { GraduationCap, MapPin, Calendar, BookOpen, Award, CheckCircle } from 'lucide-react';
import { profile } from '@/data/profile';
import { SectionReveal } from './SectionReveal';

export const Education: React.FC = () => {
  const { education } = profile;

  return (
    <section id="education" className="py-28 md:py-36 relative bg-[#0d0d0d]">
      {/* Background Glow */}
      <div className="absolute bottom-10 left-1/3 w-80 h-80 bg-orange-500/5 rounded-full blur-[140px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 sm:px-8 relative z-10">
        <SectionReveal>
          <div className="flex items-center gap-3 mb-4">
            <span className="text-xs uppercase font-mono tracking-widest text-orange-500 font-semibold">
              // 05. ACADEMIA
            </span>
            <div className="h-[1px] w-12 bg-orange-500/30" />
          </div>
          <h2 className="text-4xl sm:text-5xl md:text-6xl font-black tracking-tight text-white uppercase mb-16">
            Academic <span className="text-orange-500">Foundation</span>
          </h2>
        </SectionReveal>

        {/* Large Education Card */}
        <SectionReveal delay={0.2}>
          <div className="relative rounded-3xl bg-[#141414] border border-white/10 p-8 sm:p-12 shadow-2xl overflow-hidden group hover:border-orange-500/40 transition-all">
            {/* Ambient Corner Accent */}
            <div className="absolute top-0 right-0 w-64 h-64 bg-orange-500/10 rounded-full blur-3xl pointer-events-none" />

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start relative z-10">
              {/* Left Column: Institution & Status */}
              <div className="lg:col-span-7 flex flex-col gap-6">
                <div className="flex items-center gap-4">
                  <div className="w-16 h-16 rounded-2xl bg-orange-500/15 border border-orange-500/30 flex items-center justify-center text-orange-400 flex-shrink-0">
                    <GraduationCap className="w-8 h-8" />
                  </div>
                  <div>
                    <span className="text-xs uppercase font-mono tracking-wider text-orange-400 font-semibold">
                      Undergraduate Degree
                    </span>
                    <h3 className="text-2xl sm:text-3xl font-black text-white group-hover:text-orange-400 transition-colors">
                      {education.institution}
                    </h3>
                  </div>
                </div>

                <p className="text-base sm:text-lg text-gray-300 leading-relaxed font-normal">
                  {education.description}
                </p>

                {/* Metadata Pills */}
                <div className="flex flex-wrap gap-4 pt-2">
                  <div className="flex items-center gap-2 px-4 py-2 rounded-xl bg-white/5 border border-white/10 text-xs sm:text-sm font-mono text-gray-300">
                    <MapPin className="w-4 h-4 text-orange-500" />
                    <span>{education.location}</span>
                  </div>
                  <div className="flex items-center gap-2 px-4 py-2 rounded-xl bg-white/5 border border-white/10 text-xs sm:text-sm font-mono text-gray-300">
                    <Calendar className="w-4 h-4 text-orange-500" />
                    <span>Expected Graduation: {education.expected}</span>
                  </div>
                  <div className="flex items-center gap-2 px-4 py-2 rounded-xl bg-white/5 border border-white/10 text-xs sm:text-sm font-mono text-gray-300">
                    <Award className="w-4 h-4 text-orange-500" />
                    <span>{education.degree}</span>
                  </div>
                </div>
              </div>

              {/* Right Column: Focus Areas & Curriculum */}
              <div className="lg:col-span-5 rounded-2xl bg-white/[0.02] border border-white/[0.08] p-6 sm:p-7">
                <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-widest text-orange-400 mb-5">
                  <BookOpen className="w-4 h-4" />
                  <span>Core Academic Areas:</span>
                </div>

                <div className="space-y-3">
                  {education.coursework.map((course, idx) => (
                    <div
                      key={idx}
                      className="flex items-center gap-3 text-sm text-gray-300 font-medium"
                    >
                      <CheckCircle className="w-4 h-4 text-orange-500 flex-shrink-0" />
                      <span>{course}</span>
                    </div>
                  ))}
                </div>

                <div className="mt-6 pt-5 border-t border-white/10 text-xs font-mono text-gray-400">
                  Committed to academic rigor paired with continuous self-driven software engineering practice.
                </div>
              </div>
            </div>
          </div>
        </SectionReveal>
      </div>
    </section>
  );
};

export default Education;
