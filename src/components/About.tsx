import { useMemo } from 'react';
import { 
  Compass, 
  Target, 
  MapPin, 
  GraduationCap, 
  Briefcase, 
  Brain, 
  Sparkles, 
  ShieldCheck, 
  Layers, 
  TrendingUp, 
  CheckCircle2 
} from 'lucide-react';
import { Container } from './layout/Container';
import { SectionHeader } from './ui/SectionHeader';
import { personal, education } from '../data/profile';
import { calculateCurrentSemester } from '../utils/academic';

export function About() {
  // Dynamic semester calculation
  const semesterInfo = useMemo(() => {
    return calculateCurrentSemester(education.scheduleConfig);
  }, []);

  return (
    <section id="about" className="section-padding bg-surface/50 border-t border-border">
      <Container>
        {/* Section Header */}
        <SectionHeader
          label="About Me"
          heading="Analytical Thinking & Practical Execution"
          subtext="Software engineering undergraduate dedicated to data-driven discovery, machine learning systems, and secure computation."
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* ── Left Column (7 cols): Narrative & Internship ──────────────── */}
          <div className="lg:col-span-7 flex flex-col gap-6">
            {/* Main Narrative Card */}
            <div className="card bg-white border border-border p-6 sm:p-8 rounded-2xl shadow-card">
              <h3 className="text-xl font-bold text-ink-900 mb-4 flex items-center gap-2">
                <span className="w-2.5 h-2.5 rounded-full bg-accent" />
                <span>Background &amp; Mission</span>
              </h3>

              <div className="space-y-4 text-ink-700 text-sm sm:text-base leading-relaxed">
                <p>
                  I am a computer science engineering undergraduate at{' '}
                  <strong className="font-semibold text-ink-900">
                    Chameli Devi Group of Institutions
                  </strong>
                  , specializing in Artificial Intelligence and Machine Learning in Indore, India.
                </p>
                <p>
                  My long-term aspiration is to build a high-impact career as a{' '}
                  <span className="font-semibold text-accent">Data Scientist</span>. I am 
                  deeply fascinated by how statistical algorithms and machine learning can uncover 
                  actionable insights from complex datasets and drive automated decision-making.
                </p>
                <p>
                  Alongside my academic curriculum, I dedicate time to mastering modern programming, 
                  practical data pipelines, and cybersecurity fundamentals to ensure the intelligence 
                  we build is robust, reliable, and secure.
                </p>
              </div>

              {/* At-a-glance metadata strip */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-6 mt-6 border-t border-border">
                <div className="flex flex-col">
                  <span className="text-xs text-ink-500 font-medium">Location</span>
                  <span className="text-sm font-semibold text-ink-900 flex items-center gap-1 mt-0.5">
                    <MapPin size={13} className="text-accent" />
                    Indore, IN
                  </span>
                </div>

                <div className="flex flex-col">
                  <span className="text-xs text-ink-500 font-medium">Academics</span>
                  <span className="text-sm font-semibold text-ink-900 flex items-center gap-1 mt-0.5">
                    <GraduationCap size={13} className="text-accent" />
                    {semesterInfo.semesterLabel}
                  </span>
                </div>

                <div className="flex flex-col">
                  <span className="text-xs text-ink-500 font-medium">Program</span>
                  <span className="text-sm font-semibold text-ink-900 truncate mt-0.5" title={personal.degree}>
                    B.Tech CSE (AI/ML)
                  </span>
                </div>

                <div className="flex flex-col">
                  <span className="text-xs text-ink-500 font-medium">Target Role</span>
                  <span className="text-sm font-semibold text-accent flex items-center gap-1 mt-0.5">
                    <Target size={13} />
                    {personal.careerGoal}
                  </span>
                </div>
              </div>
            </div>

            {/* Featured Internship Spotlight Card */}
            <div className="card bg-white border border-accent-border/80 p-6 rounded-2xl shadow-card relative overflow-hidden group hover:border-accent transition-all duration-300">
              <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-accent to-blue-400" />
              
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-3">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-accent-light border border-accent-border flex items-center justify-center text-accent">
                    <Briefcase size={20} />
                  </div>
                  <div>
                    <span className="text-xs uppercase tracking-wider font-semibold text-accent">
                      Industry Experience
                    </span>
                    <h4 className="text-base font-bold text-ink-900">
                      {personal.internship.role}
                    </h4>
                  </div>
                </div>

                <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-accent-light text-accent text-xs font-semibold self-start sm:self-auto">
                  <span className="w-1.5 h-1.5 rounded-full bg-accent animate-pulse" />
                  <span>{personal.internship.status}</span>
                </div>
              </div>

              <div className="space-y-1.5 text-sm text-ink-700 mt-2">
                <p className="font-medium text-ink-900">
                  {personal.internship.organization}
                </p>
                <p className="text-ink-500 text-xs sm:text-sm">
                  {personal.internship.focus}
                </p>
              </div>
            </div>
          </div>

          {/* ── Right Column (5 cols): Strengths & Interests ─────────────── */}
          <div className="lg:col-span-5 flex flex-col gap-6">
            {/* Personal Strengths */}
            <div className="card bg-white border border-border p-6 rounded-2xl shadow-card">
              <h3 className="text-lg font-bold text-ink-900 mb-4 flex items-center gap-2">
                <CheckCircle2 size={18} className="text-accent" />
                <span>Personal Strengths</span>
              </h3>

              <div className="grid grid-cols-1 gap-3.5">
                {personal.strengths.map((strength) => {
                  return (
                    <div
                      key={strength.name}
                      className="p-3.5 rounded-xl bg-surface/70 border border-border hover:border-accent-border hover:bg-surface transition-all duration-200"
                    >
                      <div className="flex items-center gap-2 mb-1">
                        <span className="w-1.5 h-1.5 rounded-full bg-accent" />
                        <h4 className="text-sm font-semibold text-ink-900">
                          {strength.name}
                        </h4>
                      </div>
                      <p className="text-xs text-ink-500 leading-relaxed pl-3.5">
                        {strength.description}
                      </p>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Core Domain Interests */}
            <div className="card bg-white border border-border p-6 rounded-2xl shadow-card">
              <h3 className="text-lg font-bold text-ink-900 mb-4 flex items-center gap-2">
                <Compass size={18} className="text-accent" />
                <span>Areas of Investigation</span>
              </h3>

              <div className="flex flex-col gap-2.5">
                <div className="flex items-center gap-3 p-3 rounded-xl bg-surface border border-border">
                  <div className="p-2 rounded-lg bg-accent-light text-accent">
                    <Brain size={16} />
                  </div>
                  <div>
                    <span className="text-sm font-semibold text-ink-900 block">
                      Data Science
                    </span>
                    <span className="text-xs text-ink-500">
                      Statistical modeling, data preprocessing, and analytical visualization.
                    </span>
                  </div>
                </div>

                <div className="flex items-center gap-3 p-3 rounded-xl bg-surface border border-border">
                  <div className="p-2 rounded-lg bg-accent-light text-accent">
                    <Sparkles size={16} />
                  </div>
                  <div>
                    <span className="text-sm font-semibold text-ink-900 block">
                      Machine Learning
                    </span>
                    <span className="text-xs text-ink-500">
                      Supervised &amp; unsupervised algorithms, neural logic, and predictive tasks.
                    </span>
                  </div>
                </div>

                <div className="flex items-center gap-3 p-3 rounded-xl bg-surface border border-border">
                  <div className="p-2 rounded-lg bg-accent-light text-accent">
                    <ShieldCheck size={16} />
                  </div>
                  <div>
                    <span className="text-sm font-semibold text-ink-900 block">
                      Cybersecurity
                    </span>
                    <span className="text-xs text-ink-500">
                      System resilience, data integrity, secure coding, and network protocols.
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}

