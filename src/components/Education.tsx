import { useState, useMemo } from 'react';
import { 
  GraduationCap, 
  Calendar, 
  MapPin, 
  CheckCircle, 
  Clock, 
  Sparkles, 
  BookOpen, 
  Layers, 
  SlidersHorizontal 
} from 'lucide-react';
import { Container } from './layout/Container';
import { SectionHeader } from './ui/SectionHeader';
import { education } from '../data/profile';
import { calculateCurrentSemester } from '../utils/academic';

export function Education() {
  // Config state for the dynamic semester (can be adjusted by user or config)
  const [config] = useState(education.scheduleConfig);

  // Calculate current semester based on schedule config
  const semesterInfo = useMemo(() => {
    return calculateCurrentSemester(config);
  }, [config]);

  // Academic 4-Year Milestones for B.Tech CSE (AI/ML)
  const timelineMilestones = [
    {
      yearLabel: 'Year 1 · Semesters 1 & 2',
      title: 'Foundational Engineering & Core Computing',
      status: 'completed',
      statusBadge: 'Completed',
      topics: [
        'Programming Fundamentals & Problem Solving',
        'Engineering Mathematics & Discrete Structures',
        'Object-Oriented Programming (OOP)',
        'Basic Electrical & Computing Systems',
      ],
      description:
        'Established strong computational thinking, foundational mathematics, and structured coding practices.',
    },
    {
      yearLabel: `Year 2 · Semesters 3 & 4`,
      title: 'AI/ML Specialization & Core Computer Science',
      status: 'current',
      statusBadge: `Current · ${semesterInfo.semesterLabel}`,
      topics: [
        'Data Structures & Algorithm Design',
        'Foundations of Machine Learning & Applied Statistics',
        'Database Management Systems & SQL',
        'Computer Architecture & Operating Systems',
      ],
      description:
        'Active academic phase focusing on deep algorithmic problem solving, machine learning paradigms, and database design.',
    },
    {
      yearLabel: 'Year 3 · Semesters 5 & 6',
      title: 'Advanced Machine Learning & Intelligent Systems',
      status: 'upcoming',
      statusBadge: 'Upcoming',
      topics: [
        'Deep Learning & Neural Architectures',
        'Natural Language Processing & Computer Vision',
        'Cybersecurity Fundamentals & Information Assurance',
        'Distributed Computing & Big Data Engineering',
      ],
      description:
        'Advanced specialization in complex artificial intelligence models, data pipelines, and security architecture.',
    },
    {
      yearLabel: 'Year 4 · Semesters 7 & 8',
      title: 'Capstone Engineering & Data Science Transition',
      status: 'upcoming',
      statusBadge: `Target: ${education.expected}`,
      topics: [
        'Capstone Research & Applied Engineering Project',
        'Industry Readiness & Data Science Production Systems',
        'Ethical AI, Model Governance & Deployment',
        'Degree Completion & Engineering Graduation',
      ],
      description:
        'Comprehensive capstone execution culminating in graduation in 2029 and full transition into professional data science.',
    },
  ];

  return (
    <section id="education" className="section-padding bg-canvas border-t border-border">
      <Container>
        {/* Section Header */}
        <SectionHeader
          label="Education & Academics"
          heading="Academic Trajectory"
          subtext="Comprehensive 4-year engineering curriculum in Computer Science with specialized focus on AI and Machine Learning."
        />

        {/* ── Institution Overview Card ─────────────────────────────────── */}
        <div className="card bg-surface/70 border border-border p-6 sm:p-8 rounded-2xl mb-12 shadow-card">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
            <div className="flex items-start gap-4">
              <div className="w-12 h-12 rounded-xl bg-accent text-white flex items-center justify-center flex-shrink-0 shadow-sm mt-1">
                <GraduationCap size={26} />
              </div>

              <div>
                <div className="flex flex-wrap items-center gap-2 mb-1.5">
                  <span className="text-xs uppercase tracking-wider font-semibold text-accent">
                    Engineering Undergraduate
                  </span>
                  <span className="text-border">·</span>
                  <span className="text-xs text-ink-500 font-medium">
                    Batch of 2025–2029
                  </span>
                </div>

                <h3 className="text-xl sm:text-2xl font-bold text-ink-900 leading-snug">
                  {education.institution}
                </h3>

                <p className="text-ink-700 font-medium text-sm sm:text-base mt-1">
                  {education.degree} in {education.specialization}
                </p>

                <div className="flex flex-wrap items-center gap-4 mt-3 text-xs text-ink-500">
                  <span className="flex items-center gap-1.5">
                    <MapPin size={14} className="text-accent" />
                    {education.location}
                  </span>
                  <span className="flex items-center gap-1.5">
                    <Calendar size={14} className="text-accent" />
                    Expected Graduation: <strong className="font-semibold text-ink-900">{education.expected}</strong>
                  </span>
                </div>
              </div>
            </div>

            {/* Dynamic Semester Indicator Box */}
            <div className="bg-white border border-border rounded-xl p-4 sm:p-5 flex flex-col gap-2 min-w-[240px] shadow-sm">
              <div className="flex items-center justify-between gap-3">
                <span className="text-xs font-semibold uppercase tracking-wider text-ink-500 flex items-center gap-1.5">
                  <Clock size={13} className="text-accent" />
                  Academic Status
                </span>
                <span className="inline-flex items-center px-2 py-0.5 rounded-full text-[11px] font-semibold bg-accent-light text-accent border border-accent-border">
                  {semesterInfo.statusLabel}
                </span>
              </div>

              <div className="flex items-baseline gap-2">
                <span className="text-2xl font-black text-ink-900">
                  {semesterInfo.semesterLabel}
                </span>
                <span className="text-xs text-ink-500 font-normal">
                  / 8 Semesters
                </span>
              </div>

              {/* Progress bar */}
              <div className="w-full bg-surface rounded-full h-2 overflow-hidden mt-1 border border-border">
                <div
                  className="bg-accent h-full rounded-full transition-all duration-500 ease-out"
                  style={{ width: `${semesterInfo.progressPercentage}%` }}
                  title={`${semesterInfo.progressPercentage}% program completed`}
                />
              </div>

              <div className="flex justify-between items-center text-[10px] text-ink-500 font-mono mt-0.5">
                <span>Start</span>
                <span>{semesterInfo.progressPercentage}% Progress</span>
                <span>2029</span>
              </div>
            </div>
          </div>
        </div>

        {/* ── Animated Education Timeline ───────────────────────────────── */}
        <div className="relative">
          {/* Vertical central timeline line */}
          <div
            className="absolute left-4 sm:left-1/2 top-4 bottom-4 w-0.5 -translate-x-1/2 bg-border hidden sm:block"
            aria-hidden="true"
          />

          <div className="space-y-8 sm:space-y-12">
            {timelineMilestones.map((milestone, idx) => {
              const isEven = idx % 2 === 0;
              const isCurrent = milestone.status === 'current';

              return (
                <div
                  key={milestone.yearLabel}
                  className={`relative flex flex-col sm:flex-row items-start sm:items-center gap-6 sm:gap-12 group ${
                    isEven ? 'sm:flex-row-reverse' : ''
                  }`}
                >
                  {/* Content Card */}
                  <div className="w-full sm:w-[calc(50%-2rem)]">
                    <div
                      className={`card p-6 rounded-2xl transition-all duration-300 relative ${
                        isCurrent
                          ? 'bg-white border-accent shadow-card-md ring-2 ring-accent/15'
                          : 'bg-white border-border hover:border-ink-300 shadow-card'
                      }`}
                    >
                      {/* Current Pulse Tag */}
                      {isCurrent && (
                        <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-accent-light text-accent text-xs font-semibold mb-3 border border-accent-border">
                          <span className="w-1.5 h-1.5 rounded-full bg-accent animate-ping" />
                          <span>Active Academic Stage</span>
                        </div>
                      )}

                      <div className="flex items-center justify-between gap-2 mb-1.5">
                        <span className="text-xs font-semibold text-accent uppercase tracking-wider">
                          {milestone.yearLabel}
                        </span>
                        <span
                          className={`text-xs px-2 py-0.5 rounded-md font-medium ${
                            isCurrent
                              ? 'bg-accent text-white font-semibold'
                              : milestone.status === 'completed'
                              ? 'bg-surface text-ink-700 border border-border'
                              : 'bg-surface text-ink-500 border border-border'
                          }`}
                        >
                          {milestone.statusBadge}
                        </span>
                      </div>

                      <h4 className="text-base sm:text-lg font-bold text-ink-900 mb-2">
                        {milestone.title}
                      </h4>

                      <p className="text-xs sm:text-sm text-ink-500 leading-relaxed mb-4">
                        {milestone.description}
                      </p>

                      {/* Course / Core Focus Tags */}
                      <div className="pt-3 border-t border-border/80">
                        <span className="text-[11px] uppercase tracking-wider font-semibold text-ink-500 block mb-2">
                          Key Curriculum Focus:
                        </span>
                        <ul className="grid grid-cols-1 gap-1.5">
                          {milestone.topics.map((topic) => (
                            <li
                              key={topic}
                              className="text-xs text-ink-700 flex items-center gap-2"
                            >
                              <span className="w-1 h-1 rounded-full bg-accent flex-shrink-0" />
                              <span className="truncate">{topic}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  </div>

                  {/* Central Timeline Node */}
                  <div
                    className={`
                      hidden sm:flex absolute left-1/2 -translate-x-1/2 w-8 h-8 rounded-full items-center justify-center
                      border-2 z-10 transition-all duration-300 shadow-sm
                      ${
                        isCurrent
                          ? 'bg-accent border-white text-white ring-4 ring-accent/20 scale-110'
                          : milestone.status === 'completed'
                          ? 'bg-ink-900 border-white text-white'
                          : 'bg-surface border-border text-ink-300'
                      }
                    `}
                    aria-hidden="true"
                  >
                    {isCurrent ? (
                      <Sparkles size={14} className="animate-spin-slow" />
                    ) : milestone.status === 'completed' ? (
                      <CheckCircle size={14} />
                    ) : (
                      <span className="w-2 h-2 rounded-full bg-ink-300" />
                    )}
                  </div>

                  {/* Spacer for opposite column */}
                  <div className="hidden sm:block sm:w-[calc(50%-2rem)]" />
                </div>
              );
            })}
          </div>
        </div>

        {/* Dynamic Semester Configuration Information Footer Note */}
        <div className="mt-12 p-4 rounded-xl bg-surface border border-border flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-xs text-ink-500">
          <div className="flex items-center gap-2">
            <SlidersHorizontal size={14} className="text-accent flex-shrink-0" />
            <span>
              <strong>Semester Engine:</strong> Progression is automatically mapped to academic schedules with configurable semester durations and manual overrides.
            </span>
          </div>
          <span className="text-[11px] font-mono text-ink-500 bg-white px-2.5 py-1 rounded-md border border-border flex-shrink-0">
            Target Completion: June 2029
          </span>
        </div>
      </Container>
    </section>
  );
}

