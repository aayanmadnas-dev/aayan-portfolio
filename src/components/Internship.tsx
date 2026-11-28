import { useState } from 'react';
import { 
  Briefcase, 
  Clock, 
  Calendar, 
  BarChart3, 
  TrendingUp, 
  Coffee, 
  CheckCircle2, 
  ArrowRight,
  Sparkles,
  Search,
  Hourglass
} from 'lucide-react';
import { Container } from './layout/Container';
import { SectionHeader } from './ui/SectionHeader';
import { internshipExperience } from '../data/profile';

export function Internship() {
  const [selectedObjective, setSelectedObjective] = useState<number>(0);

  const { organization, role, status, project } = internshipExperience;

  // Objective details strictly elaborating the confirmed objectives
  const objectiveDetails = [
    {
      title: 'Daily sales analysis',
      focus: 'Granular Day-to-Day Volatility',
      description: 'Analyzing daily order volumes and revenue distributions to assess regular daily sales fluctuations.',
      icon: <Calendar size={18} className="text-accent" />,
    },
    {
      title: 'Weekly sales analysis',
      focus: 'Multi-Week Cyclical Patterns',
      description: 'Evaluating aggregated weekly transaction trends to understand recurring cycle behavior across weeks.',
      icon: <TrendingUp size={18} className="text-accent" />,
    },
    {
      title: 'Yearly sales analysis',
      focus: 'Macro Seasonal Overview',
      description: 'Examining long-term sales progression and seasonal demand cycles across the yearly timeline.',
      icon: <BarChart3 size={18} className="text-accent" />,
    },
    {
      title: 'Identify busiest weekday',
      focus: 'Peak Day Comparative Analysis',
      description: 'Comparing Monday-through-Sunday volumes to identify the specific weekday with the highest store traffic.',
      icon: <Search size={18} className="text-accent" />,
    },
    {
      title: 'Identify peak sales hours',
      focus: 'Intraday Hourly Traffic Distribution',
      description: 'Mapping hourly transaction timestamps to pinpoint the exact operating hours with peak demand surges.',
      icon: <Clock size={18} className="text-accent" />,
    },
  ];

  return (
    <section id="experience" className="section-padding bg-canvas border-t border-border">
      <Container>
        {/* Section Header */}
        <SectionHeader
          label="Internship Experience"
          heading="Applied Industry Practice"
          subtext="Hands-on analytical investigation and practical problem-solving during my ongoing tenure as a Data Science Intern."
        />

        {/* ── Main Experience Showcase Card ─────────────────────────────── */}
        <div className="card bg-white border border-border rounded-2xl shadow-card overflow-hidden">
          {/* Top Status Header */}
          <div className="p-6 sm:p-8 bg-surface/60 border-b border-border flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div className="flex items-start gap-4">
              <div className="w-12 h-12 rounded-xl bg-accent text-white flex items-center justify-center flex-shrink-0 shadow-sm mt-0.5">
                <Briefcase size={24} />
              </div>

              <div>
                <div className="flex flex-wrap items-center gap-2 mb-1">
                  <span className="text-xs uppercase tracking-wider font-semibold text-accent">
                    Data Science Internship
                  </span>
                  <span className="text-border">·</span>
                  <span className="text-xs text-ink-500 font-medium">
                    Industry Experience
                  </span>
                </div>

                <h3 className="text-xl sm:text-2xl font-bold text-ink-900 leading-tight">
                  {role}
                </h3>

                <p className="text-sm sm:text-base font-semibold text-ink-700 mt-0.5">
                  {organization}
                </p>
              </div>
            </div>

            {/* Live Status Badge */}
            <div className="flex items-center gap-2 self-start md:self-auto bg-white border border-accent-border px-3.5 py-1.5 rounded-full shadow-2xs">
              <span className="flex h-2.5 w-2.5 relative">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-accent opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-accent"></span>
              </span>
              <span className="text-xs font-semibold text-accent">
                {status}
              </span>
            </div>
          </div>

          {/* Project Details Body */}
          <div className="p-6 sm:p-8">
            <div className="flex items-center gap-2.5 mb-3">
              <div className="p-1.5 rounded-lg bg-accent-light text-accent">
                <Coffee size={18} />
              </div>
              <h4 className="text-lg font-bold text-ink-900">
                Project: {project.title}
              </h4>
            </div>

            <p className="text-sm text-ink-700 leading-relaxed max-w-3xl mb-8">
              {project.description}
            </p>

            {/* ── Objectives Timeline & Inspection Panel ─────────────────── */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
              {/* Objectives Interactive Timeline List (7 cols) */}
              <div className="lg:col-span-7 flex flex-col gap-3">
                <div className="flex items-center justify-between mb-1">
                  <span className="text-xs font-semibold uppercase tracking-wider text-ink-500">
                    Project Objectives ({project.objectives.length})
                  </span>
                  <span className="text-xs text-ink-500">
                    Click an objective to view details
                  </span>
                </div>

                {objectiveDetails.map((obj, idx) => {
                  const isSelected = selectedObjective === idx;

                  return (
                    <button
                      key={obj.title}
                      type="button"
                      onClick={() => setSelectedObjective(idx)}
                      aria-pressed={isSelected}
                      className={`w-full text-left p-4 rounded-xl border transition-all duration-200 flex items-center justify-between group ${
                        isSelected
                          ? 'bg-accent-light/60 border-accent shadow-sm'
                          : 'bg-surface/60 border-border hover:border-accent-border hover:bg-surface'
                      }`}
                    >
                      <div className="flex items-center gap-3.5">
                        <span
                          className={`w-7 h-7 rounded-lg flex items-center justify-center text-xs font-mono font-bold transition-colors ${
                            isSelected
                              ? 'bg-accent text-white shadow-2xs'
                              : 'bg-white border border-border text-ink-700 group-hover:border-accent-border'
                          }`}
                        >
                          0{idx + 1}
                        </span>

                        <div>
                          <span className={`text-sm font-semibold block transition-colors ${
                            isSelected ? 'text-accent' : 'text-ink-900 group-hover:text-accent'
                          }`}>
                            {obj.title}
                          </span>
                          <span className="text-[11px] text-ink-500 block mt-0.5">
                            {obj.focus}
                          </span>
                        </div>
                      </div>

                      <ArrowRight
                        size={16}
                        className={`transition-all duration-200 ${
                          isSelected
                            ? 'text-accent translate-x-1'
                            : 'text-ink-300 group-hover:text-ink-700 group-hover:translate-x-0.5'
                        }`}
                      />
                    </button>
                  );
                })}
              </div>

              {/* Selected Objective Deep Dive Card (5 cols) */}
              <div className="lg:col-span-5 bg-surface/80 border border-border rounded-2xl p-6 flex flex-col justify-between shadow-2xs min-h-[300px]">
                <div>
                  <div className="flex items-center justify-between gap-2 mb-4">
                    <span className="text-xs uppercase tracking-wider font-semibold text-accent">
                      Objective Breakdown
                    </span>
                    <span className="text-xs font-mono font-medium px-2 py-0.5 rounded-md bg-white border border-border text-ink-700">
                      Phase 0{selectedObjective + 1} of 05
                    </span>
                  </div>

                  <div className="flex items-center gap-3 mb-3">
                    <div className="p-2.5 rounded-xl bg-white border border-border shadow-2xs">
                      {objectiveDetails[selectedObjective].icon}
                    </div>
                    <h5 className="text-base font-bold text-ink-900">
                      {objectiveDetails[selectedObjective].title}
                    </h5>
                  </div>

                  <div className="p-3.5 rounded-xl bg-white border border-border/80 mb-4">
                    <span className="text-[11px] font-semibold text-ink-500 uppercase tracking-wider block mb-1">
                      Analytical Focus
                    </span>
                    <p className="text-sm font-medium text-ink-900">
                      {objectiveDetails[selectedObjective].focus}
                    </p>
                  </div>

                  <p className="text-xs sm:text-sm text-ink-700 leading-relaxed">
                    {objectiveDetails[selectedObjective].description}
                  </p>
                </div>

                <div className="pt-4 mt-6 border-t border-border flex items-center justify-between text-[11px] text-ink-500">
                  <span className="flex items-center gap-1.5">
                    <CheckCircle2 size={13} className="text-accent" />
                    <span>Structured Analysis Scope</span>
                  </span>
                  <span className="text-accent font-medium">
                    Unified Mentors
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}

