import { useState } from 'react';
import { 
  ExternalLink, 
  Github, 
  KeyRound, 
  Copy, 
  Check, 
  ShieldAlert, 
  ShieldCheck, 
  Clock, 
  Layers, 
  Coffee, 
  CheckCircle2, 
  AlertTriangle,
  Info,
  Calendar,
  BarChart2,
  TrendingUp,
  Search,
  Eye,
  EyeOff
} from 'lucide-react';
import { Container } from './layout/Container';
import { SectionHeader } from './ui/SectionHeader';
import { projects, Project } from '../data/profile';

export function Projects() {
  // Demo credentials revelation state
  const [revealedDemoId, setRevealedDemoId] = useState<string | null>(null);
  const [copiedField, setCopiedField] = useState<string | null>(null);

  // Modal / expanded details state for Project 2
  const [activeDetailsProject, setActiveDetailsProject] = useState<Project | null>(null);

  const handleCopy = (text: string, fieldName: string) => {
    navigator.clipboard.writeText(text);
    setCopiedField(fieldName);
    setTimeout(() => setCopiedField(null), 2000);
  };

  const toggleReveal = (projectId: string) => {
    setRevealedDemoId((prev) => (prev === projectId ? null : projectId));
  };

  // Filter to prominently highlight Project 1 (RetailFlow) and Project 2 (Coffee Shop Sales Analysis)
  const featuredProjects = projects.filter(
    (p) => p.id === 'retailflow' || p.id === 'coffee-shop-sales'
  );

  return (
    <section id="projects" className="section-padding bg-surface/50 border-t border-border">
      <Container>
        {/* Section Header */}
        <SectionHeader
          label="Featured Projects"
          heading="Software &amp; Analytical Systems"
          subtext="Interactive live applications and ongoing data analysis investigations demonstrating practical software architecture and analytical methodology."
        />

        {/* ── Project Cards Grid ─────────────────────────────────────────── */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-stretch">
          {featuredProjects.map((project) => {
            const isRetail = project.id === 'retailflow';
            const isCoffee = project.id === 'coffee-shop-sales';
            const isRevealed = revealedDemoId === project.id;

            return (
              <div
                key={project.id}
                className="card bg-white border border-border rounded-2xl shadow-card hover:shadow-card-md transition-all duration-300 flex flex-col justify-between overflow-hidden relative group"
              >
                {/* Colored Top Accent Bar */}
                <div
                  className={`h-1.5 w-full ${
                    isRetail ? 'bg-accent' : 'bg-gradient-to-r from-blue-600 to-indigo-600'
                  }`}
                />

                <div className="p-6 sm:p-8 flex-1 flex flex-col">
                  {/* Category & Status Bar */}
                  <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
                    <span className="text-xs uppercase tracking-wider font-semibold text-accent">
                      {project.category}
                    </span>

                    {/* Status Badge */}
                    {project.isWip ? (
                      <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-amber-50 text-amber-700 border border-amber-200">
                        <span className="w-1.5 h-1.5 rounded-full bg-amber-500 animate-pulse" />
                        Work in Progress
                      </span>
                    ) : (
                      <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-emerald-50 text-emerald-700 border border-emerald-200">
                        <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
                        Production Ready
                      </span>
                    )}
                  </div>

                  {/* Project Title */}
                  <h3 className="text-2xl font-bold text-ink-900 mb-2 group-hover:text-accent transition-colors">
                    {project.name}
                  </h3>

                  {/* Context Note (e.g. Unified Mentors Internship) */}
                  {project.context && (
                    <div className="inline-flex items-center gap-1.5 text-xs text-ink-500 font-medium mb-3">
                      <span className="w-1.5 h-1.5 rounded-full bg-accent" />
                      <span>Context: {project.context}</span>
                    </div>
                  )}

                  {/* Description */}
                  <p className="text-sm text-ink-700 leading-relaxed mb-6">
                    {project.description}
                  </p>

                  {/* ── PROJECT 1: Features List ────────────────────────── */}
                  {isRetail && project.features && (
                    <div className="mb-6">
                      <span className="text-xs uppercase tracking-wider font-semibold text-ink-500 block mb-2.5">
                        Key Architecture &amp; Features:
                      </span>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                        {project.features.map((feature) => (
                          <div
                            key={feature}
                            className="flex items-center gap-2 text-xs text-ink-700 bg-surface/70 px-2.5 py-1.5 rounded-lg border border-border"
                          >
                            <CheckCircle2 size={13} className="text-accent flex-shrink-0" />
                            <span className="truncate">{feature}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* ── PROJECT 2: Analytical Objectives ────────────────── */}
                  {isCoffee && project.objectives && (
                    <div className="mb-6">
                      <div className="flex items-center justify-between mb-2.5">
                        <span className="text-xs uppercase tracking-wider font-semibold text-ink-500">
                          Analytical Investigation Objectives:
                        </span>
                        <span className="text-[11px] font-medium text-amber-700 bg-amber-50 px-2 py-0.5 rounded-md border border-amber-200">
                          No Login Required
                        </span>
                      </div>
                      <div className="space-y-2">
                        {project.objectives.map((obj, i) => (
                          <div
                            key={obj}
                            className="flex items-center gap-2.5 text-xs text-ink-700 bg-surface/70 px-3 py-2 rounded-xl border border-border"
                          >
                            <span className="w-5 h-5 rounded-md bg-white border border-border text-[10px] font-mono font-bold flex items-center justify-center text-accent">
                              0{i + 1}
                            </span>
                            <span className="font-medium text-ink-900">{obj}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Tech Stack Tags */}
                  <div className="flex flex-wrap items-center gap-1.5 mt-auto pt-4 border-t border-border">
                    {project.tech.map((t) => (
                      <span
                        key={t}
                        className="text-[11px] font-medium text-ink-700 bg-surface px-2.5 py-1 rounded-md border border-border"
                      >
                        {t}
                      </span>
                    ))}
                  </div>

                  {/* ── PROJECT 1: Dedicated Demo Access Panel ─────────── */}
                  {isRetail && project.demoAccess && (
                    <div className="mt-6 p-4 rounded-xl bg-surface border border-border">
                      <div className="flex items-center justify-between gap-3 mb-3">
                        <div className="flex items-center gap-2">
                          <KeyRound size={16} className="text-accent" />
                          <span className="text-xs font-bold uppercase tracking-wider text-ink-900">
                            Demo Access Panel
                          </span>
                        </div>

                        {/* Reveal Credentials Toggle Button */}
                        <button
                          type="button"
                          onClick={() => toggleReveal(project.id)}
                          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold bg-white border border-border hover:border-accent hover:text-accent transition-all duration-200 shadow-2xs"
                          aria-expanded={isRevealed}
                        >
                          {isRevealed ? (
                            <>
                              <EyeOff size={13} />
                              <span>Hide Demo Credentials</span>
                            </>
                          ) : (
                            <>
                              <Eye size={13} />
                              <span>Reveal Demo Credentials</span>
                            </>
                          )}
                        </button>
                      </div>

                      {/* Security Notice Always Visible */}
                      <div className="flex items-start gap-2 p-2.5 rounded-lg bg-blue-50/70 border border-blue-200/80 text-[11px] text-blue-900 mb-2 leading-relaxed">
                        <ShieldCheck size={14} className="text-accent flex-shrink-0 mt-0.5" />
                        <span>
                          <strong>Security Notice:</strong> {project.demoAccess.securityNotice}
                        </span>
                      </div>

                      {/* Revealed Credentials Box */}
                      {isRevealed && (
                        <div className="mt-3 p-3.5 rounded-lg bg-white border border-accent-border/80 shadow-2xs animate-in fade-in duration-200">
                          {project.demoAccess.isVerified ? (
                            <div className="space-y-2.5">
                              {/* Email Field with Copy */}
                              <div className="flex items-center justify-between gap-2 p-2 rounded-md bg-surface border border-border">
                                <div className="truncate">
                                  <span className="text-[10px] uppercase font-bold text-ink-500 block">
                                    Guest Email
                                  </span>
                                  <span className="text-xs font-mono font-semibold text-ink-900 select-all">
                                    {project.demoAccess.email}
                                  </span>
                                </div>
                                <button
                                  type="button"
                                  onClick={() => handleCopy(project.demoAccess!.email, 'email')}
                                  className="p-1.5 rounded-md hover:bg-white text-ink-500 hover:text-accent border border-transparent hover:border-border transition-colors flex items-center gap-1 text-[11px] font-medium"
                                  title="Copy Demo Email"
                                >
                                  {copiedField === 'email' ? (
                                    <>
                                      <Check size={13} className="text-emerald-600" />
                                      <span className="text-emerald-600 font-semibold">Copied</span>
                                    </>
                                  ) : (
                                    <>
                                      <Copy size={13} />
                                      <span>Copy</span>
                                    </>
                                  )}
                                </button>
                              </div>

                              {/* Password Field with Copy */}
                              <div className="flex items-center justify-between gap-2 p-2 rounded-md bg-surface border border-border">
                                <div className="truncate">
                                  <span className="text-[10px] uppercase font-bold text-ink-500 block">
                                    Guest Password
                                  </span>
                                  <span className="text-xs font-mono font-semibold text-ink-900 select-all">
                                    {project.demoAccess.password}
                                  </span>
                                </div>
                                <button
                                  type="button"
                                  onClick={() => handleCopy(project.demoAccess!.password, 'password')}
                                  className="p-1.5 rounded-md hover:bg-white text-ink-500 hover:text-accent border border-transparent hover:border-border transition-colors flex items-center gap-1 text-[11px] font-medium"
                                  title="Copy Demo Password"
                                >
                                  {copiedField === 'password' ? (
                                    <>
                                      <Check size={13} className="text-emerald-600" />
                                      <span className="text-emerald-600 font-semibold">Copied</span>
                                    </>
                                  ) : (
                                    <>
                                      <Copy size={13} />
                                      <span>Copy</span>
                                    </>
                                  )}
                                </button>
                              </div>

                              <p className="text-[10px] text-ink-500 italic mt-1">
                                Role: {project.demoAccess.role}
                              </p>
                            </div>
                          ) : (
                            /* Unverified Permissions Warning */
                            <div className="p-3 rounded-md bg-amber-50 border border-amber-200 text-xs text-amber-900 flex items-start gap-2">
                              <AlertTriangle size={15} className="text-amber-600 flex-shrink-0 mt-0.5" />
                              <span>
                                <strong>Verification Warning:</strong> Demo access is pending security verification. Credentials will be published once sandbox isolation is fully validated.
                              </span>
                            </div>
                          )}
                        </div>
                      )}
                    </div>
                  )}
                </div>

                {/* ── Project Action Buttons Footer ──────────────────────── */}
                <div className="p-6 bg-surface/30 border-t border-border flex flex-col sm:flex-row flex-wrap items-stretch sm:items-center gap-3">
                  {/* RetailFlow Actions: Live Demo + Source Code */}
                  {isRetail && (
                    <>
                      {project.live && (
                        <a
                          href={project.live}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="btn-primary text-xs sm:text-sm py-2 px-4 inline-flex items-center justify-center gap-1.5 w-full sm:w-auto"
                        >
                          <span>Live Demo</span>
                          <ExternalLink size={14} />
                        </a>
                      )}

                      {project.github && (
                        <a
                          href={project.github}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="btn-secondary text-xs sm:text-sm py-2 px-4 inline-flex items-center justify-center gap-1.5 w-full sm:w-auto"
                        >
                          <Github size={14} />
                          <span>Source Code</span>
                        </a>
                      )}
                    </>
                  )}

                  {/* Coffee Shop Actions: Project Details + Strict Live Preview Check */}
                  {isCoffee && (
                    <>
                      <button
                        type="button"
                        onClick={() => setActiveDetailsProject(project)}
                        className="btn-primary text-xs sm:text-sm py-2 px-4 inline-flex items-center justify-center gap-1.5 w-full sm:w-auto"
                      >
                        <Info size={14} />
                        <span>Project Details</span>
                      </button>

                      {/* Display Preview button ONLY when an actual working URL is provided */}
                      {project.live ? (
                        <a
                          href={project.live}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="btn-secondary text-xs sm:text-sm py-2 px-4 inline-flex items-center justify-center gap-1.5 w-full sm:w-auto"
                        >
                          <span>Project Preview</span>
                          <ExternalLink size={14} />
                        </a>
                      ) : (
                        <span className="text-xs text-ink-500 font-medium italic px-2 py-1 text-center sm:text-left">
                          Live preview available upon deployment
                        </span>
                      )}
                    </>
                  )}
                </div>
              </div>
            );
          })}
        </div>

        {/* ── Project Details Modal for Project 2 ────────────────────────── */}
        {activeDetailsProject && (
          <div
            className="fixed inset-0 z-50 bg-ink-900/40 backdrop-blur-sm flex items-center justify-center p-4 sm:p-6 animate-in fade-in duration-200"
            role="dialog"
            aria-modal="true"
            aria-labelledby="modal-project-title"
          >
            <div className="bg-white border border-border rounded-2xl max-w-xl w-full p-6 sm:p-8 shadow-card-lg relative max-h-[90vh] overflow-y-auto">
              {/* Header */}
              <div className="flex items-center justify-between gap-3 mb-4 pb-4 border-b border-border">
                <div>
                  <span className="text-xs uppercase tracking-wider font-semibold text-accent block">
                    Internship Project Scope
                  </span>
                  <h3 id="modal-project-title" className="text-xl font-bold text-ink-900">
                    {activeDetailsProject.name}
                  </h3>
                </div>

                <button
                  type="button"
                  onClick={() => setActiveDetailsProject(null)}
                  className="w-8 h-8 rounded-lg border border-border flex items-center justify-center text-ink-500 hover:text-ink-900 hover:border-ink-500 transition-colors"
                  aria-label="Close details"
                >
                  ✕
                </button>
              </div>

              {/* Modal Body */}
              <div className="space-y-4 text-sm text-ink-700">
                <div className="p-3.5 rounded-xl bg-surface border border-border">
                  <span className="text-xs font-semibold text-ink-500 uppercase tracking-wider block mb-1">
                    Organizational Context
                  </span>
                  <p className="text-sm font-semibold text-ink-900">
                    {activeDetailsProject.context || 'Unified Mentors Internship'}
                  </p>
                </div>

                <div>
                  <h4 className="font-semibold text-ink-900 mb-1">
                    Project Overview
                  </h4>
                  <p className="text-xs sm:text-sm text-ink-500 leading-relaxed">
                    {activeDetailsProject.description}
                  </p>
                </div>

                <div>
                  <h4 className="font-semibold text-ink-900 mb-2">
                    Confirmed Analytical Objectives:
                  </h4>
                  <ul className="space-y-2">
                    {activeDetailsProject.objectives?.map((obj, i) => (
                      <li
                        key={obj}
                        className="flex items-center gap-2.5 text-xs text-ink-700 p-2.5 rounded-lg bg-surface/70 border border-border"
                      >
                        <span className="w-5 h-5 rounded-md bg-accent text-white text-[10px] font-mono font-bold flex items-center justify-center">
                          0{i + 1}
                        </span>
                        <span className="font-medium text-ink-900">{obj}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="p-3 rounded-lg bg-amber-50 border border-amber-200 text-xs text-amber-900 flex items-start gap-2">
                  <Clock size={15} className="text-amber-600 flex-shrink-0 mt-0.5" />
                  <span>
                    <strong>Status: Work in Progress.</strong> No synthetic metrics, charts, or unconfirmed results are published during ongoing exploration.
                  </span>
                </div>
              </div>

              {/* Close Button */}
              <div className="mt-6 pt-4 border-t border-border flex justify-end">
                <button
                  type="button"
                  onClick={() => setActiveDetailsProject(null)}
                  className="btn-secondary text-xs sm:text-sm py-2 px-5"
                >
                  Close Scope
                </button>
              </div>
            </div>
          </div>
        )}
      </Container>
    </section>
  );
}

