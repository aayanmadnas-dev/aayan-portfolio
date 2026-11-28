import { useState } from 'react';
import { 
  Code2, 
  BookOpen, 
  Compass, 
  Terminal, 
  FileCode, 
  Cloud, 
  GitBranch, 
  Brain, 
  TrendingUp, 
  ShieldCheck, 
  Layers, 
  Sparkles,
  Check
} from 'lucide-react';
import { Container } from './layout/Container';
import { SectionHeader } from './ui/SectionHeader';
import { technicalSkills, TechnicalSkillsCategory } from '../data/profile';

export function Skills() {
  const [activeTab, setActiveTab] = useState<'all' | 'using' | 'learning' | 'interest'>('all');

  const filteredCategories = activeTab === 'all' 
    ? technicalSkills 
    : technicalSkills.filter((cat) => cat.id === activeTab);

  // Icon mapping strictly for the confirmed items
  const getItemIcon = (name: string) => {
    switch (name) {
      case 'Python':
        return <FileCode size={18} className="text-accent" />;
      case 'VS Code':
        return <Code2 size={18} className="text-accent" />;
      case 'Jupyter Notebook':
        return <BookOpen size={18} className="text-accent" />;
      case 'Google Colab':
        return <Cloud size={18} className="text-accent" />;
      case 'GitHub commands':
        return <GitBranch size={18} className="text-accent" />;
      case 'Machine Learning concepts':
        return <Brain size={18} className="text-blue-600" />;
      case 'Predictive modeling':
        return <TrendingUp size={18} className="text-blue-600" />;
      case 'Data Science':
        return <Sparkles size={18} className="text-indigo-600" />;
      case 'Machine Learning':
        return <Brain size={18} className="text-indigo-600" />;
      case 'Cybersecurity':
        return <ShieldCheck size={18} className="text-indigo-600" />;
      default:
        return <Terminal size={18} className="text-accent" />;
    }
  };

  const getCategoryStyles = (id: TechnicalSkillsCategory['id']) => {
    switch (id) {
      case 'using':
        return {
          cardBg: 'bg-white',
          borderHover: 'hover:border-accent',
          pillBg: 'bg-accent-light text-accent border-accent-border',
          accentBorder: 'border-t-4 border-t-accent',
          icon: <Terminal size={20} className="text-accent" />,
          statusColor: 'bg-accent',
        };
      case 'learning':
        return {
          cardBg: 'bg-white',
          borderHover: 'hover:border-blue-500',
          pillBg: 'bg-blue-50 text-blue-700 border-blue-200',
          accentBorder: 'border-t-4 border-t-blue-500',
          icon: <BookOpen size={20} className="text-blue-600" />,
          statusColor: 'bg-blue-500',
        };
      case 'interest':
        return {
          cardBg: 'bg-white',
          borderHover: 'hover:border-indigo-500',
          pillBg: 'bg-indigo-50 text-indigo-700 border-indigo-200',
          accentBorder: 'border-t-4 border-t-indigo-500',
          icon: <Compass size={20} className="text-indigo-600" />,
          statusColor: 'bg-indigo-500',
        };
    }
  };

  return (
    <section id="skills" className="section-padding bg-surface/50 border-t border-border">
      <Container>
        {/* Section Header */}
        <SectionHeader
          label="Technical Skills"
          heading="Tools, Knowledge &amp; Focus"
          subtext="An authentic view of the technologies in active use, subjects currently under study, and overarching domain interests."
        />

        {/* ── Interactive Category Switcher ─────────────────────────────── */}
        <div className="flex flex-wrap items-center gap-2 mb-10">
          <button
            type="button"
            onClick={() => setActiveTab('all')}
            className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-all duration-200 border ${
              activeTab === 'all'
                ? 'bg-ink-900 text-white border-ink-900 shadow-sm'
                : 'bg-white text-ink-700 border-border hover:border-ink-500'
            }`}
          >
            All Categories ({technicalSkills.reduce((acc, c) => acc + c.items.length, 0)})
          </button>

          {technicalSkills.map((cat) => {
            const isActive = activeTab === cat.id;
            return (
              <button
                key={cat.id}
                type="button"
                onClick={() => setActiveTab(cat.id)}
                className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-all duration-200 border ${
                  isActive
                    ? 'bg-accent text-white border-accent shadow-sm'
                    : 'bg-white text-ink-700 border-border hover:border-accent-border'
                }`}
              >
                <span>{cat.title}</span>
                <span className={`ml-2 px-1.5 py-0.5 rounded-full text-[10px] ${
                  isActive ? 'bg-white/20 text-white' : 'bg-surface text-ink-500'
                }`}>
                  {cat.items.length}
                </span>
              </button>
            );
          })}
        </div>

        {/* ── 3 Visually Distinct Category Cards ───────────────────────── */}
        <div className={`grid grid-cols-1 ${activeTab === 'all' ? 'lg:grid-cols-3' : 'max-w-2xl mx-auto'} gap-8`}>
          {filteredCategories.map((cat) => {
            const styles = getCategoryStyles(cat.id);

            return (
              <div
                key={cat.id}
                className={`card ${styles.cardBg} ${styles.accentBorder} border border-border p-6 sm:p-7 rounded-2xl shadow-card transition-all duration-300 ${styles.borderHover} flex flex-col justify-between`}
              >
                <div>
                  {/* Category Header */}
                  <div className="flex items-center justify-between gap-3 mb-4">
                    <div className="flex items-center gap-2.5">
                      <div className="p-2 rounded-xl bg-surface border border-border">
                        {styles.icon}
                      </div>
                      <h3 className="text-lg font-bold text-ink-900">
                        {cat.title}
                      </h3>
                    </div>

                    <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-semibold border ${styles.pillBg}`}>
                      <span className={`w-1.5 h-1.5 rounded-full ${styles.statusColor}`} />
                      {cat.statusTag}
                    </span>
                  </div>

                  <p className="text-xs sm:text-sm text-ink-500 leading-relaxed mb-6">
                    {cat.subtitle}
                  </p>

                  {/* Skills List in Category */}
                  <div className="space-y-3">
                    {cat.items.map((item) => (
                     
<div
  key={item.name}
  className="flex items-start gap-3 p-3.5 rounded-xl bg-surface/70 border border-border/80 hover:bg-surface hover:border-accent-border transition-all duration-200 group"
>
  {/* Skill Icon */}
  <div className="w-8 h-8 rounded-lg bg-white border border-border flex items-center justify-center shadow-2xs group-hover:border-accent-border transition-colors flex-shrink-0">
    {getItemIcon(item.name)}
  </div>

  {/* Skill Name and Badge */}
  <div className="flex-1 min-w-0">
    <p className="text-sm font-semibold text-ink-900 group-hover:text-accent transition-colors leading-5 whitespace-normal break-words">
      {item.name}
    </p>

    <span className="inline-flex mt-2 max-w-full text-[11px] text-ink-500 font-medium px-2 py-1 rounded-md bg-white border border-border/60 whitespace-normal break-words leading-4">
      {item.badge}
    </span>
  </div>
</div>

                        <div className="flex items-center gap-3 min-w-0">
                          <div className="w-8 h-8 rounded-lg bg-white border border-border flex items-center justify-center shadow-2xs group-hover:border-accent-border transition-colors flex-shrink-0">
                            {getItemIcon(item.name)}
                          </div>
                          <span className="text-xs sm:text-sm font-semibold text-ink-900 group-hover:text-accent transition-colors truncate">
                            {item.name}
                          </span>
                        </div>

                        <span className="text-[11px] text-ink-500 font-medium px-2 py-0.5 rounded-md bg-white border border-border/60 flex-shrink-0">
                          {item.badge}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Footer Note */}
                <div className="mt-6 pt-4 border-t border-border/80 flex items-center justify-between text-[11px] text-ink-500">
                  <span className="flex items-center gap-1 font-mono">
                    <Check size={12} className="text-accent" />
                    Verified Skills
                  </span>
                  <span>{cat.items.length} confirmed items</span>
                </div>
              </div>
            );
          })}
        </div>
      </Container>
    </section>
  );
}

