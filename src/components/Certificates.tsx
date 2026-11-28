import { Award, FileText, CheckCircle2, Clock, ExternalLink, ShieldCheck, Cloud, HeartHandshake } from 'lucide-react';
import { Container } from './layout/Container';
import { SectionHeader } from './ui/SectionHeader';
import { certificates } from '../data/profile';

export function Certificates() {
  return (
    <section id="certificates" className="section-padding bg-canvas border-t border-border">
      <Container>
        {/* Section Header */}
        <SectionHeader
          label="Credentials &amp; Recognition"
          heading="Certifications &amp; Training"
          subtext="Institutional training completions and volunteer community contributions. Official documents are linked directly as they are uploaded."
        />

        {/* ── Certificates Grid ─────────────────────────────────────────── */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-stretch">
          {certificates.map((cert) => {
            const isAzure = cert.id === 'azure-training';
            const hasFile = Boolean(cert.fileUrl);

            return (
              <div
                key={cert.id}
                className="card bg-white border border-border rounded-2xl shadow-card hover:shadow-card-md transition-all duration-300 flex flex-col justify-between overflow-hidden group"
              >
                {/* Colored Top Accent Bar */}
                <div
                  className={`h-1.5 w-full ${
                    isAzure ? 'bg-accent' : 'bg-gradient-to-r from-blue-600 to-indigo-600'
                  }`}
                />

                <div className="p-6 sm:p-7 flex-1 flex flex-col">
                  {/* Category & Status */}
                  <div className="flex items-center justify-between gap-3 mb-3">
                    <span className="text-xs uppercase tracking-wider font-semibold text-accent">
                      {cert.category}
                    </span>
                    <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[11px] font-semibold bg-surface border border-border text-ink-700">
                      <ShieldCheck size={12} className="text-accent" />
                      Institutional Record
                    </span>
                  </div>

                  {/* Header Title with Icon */}
                  <div className="flex items-start gap-3 mb-4">
                    <div className="p-2 rounded-xl bg-accent-light text-accent border border-accent-border flex-shrink-0 mt-0.5">
                      {isAzure ? <Cloud size={20} /> : <HeartHandshake size={20} />}
                    </div>

                    <div>
                      <h3 className="text-lg sm:text-xl font-bold text-ink-900 group-hover:text-accent transition-colors leading-snug">
                        {cert.title}
                      </h3>
                      {cert.organization && (
                        <p className="text-xs sm:text-sm font-medium text-ink-500 mt-1">
                          Issuing Organization: <strong className="text-ink-700">{cert.organization}</strong>
                        </p>
                      )}
                    </div>
                  </div>

                  {/* ── Preview Area ────────────────────────────────────── */}
                  <div className="my-3 relative rounded-xl border border-dashed border-border bg-surface/60 overflow-hidden min-h-[180px] sm:min-h-[210px] flex flex-col items-center justify-center p-6 text-center">
                    {cert.previewUrl ? (
                      <img
                        src={cert.previewUrl}
                        alt={`${cert.title} preview`}
                        className="w-full h-full object-contain max-h-[220px]"
                      />
                    ) : (
                      /* Clearly Labelled Placeholder */
                      <div className="flex flex-col items-center justify-center max-w-xs">
                        <div className="w-12 h-12 rounded-2xl bg-white border border-border shadow-2xs flex items-center justify-center text-accent mb-3">
                          <Award size={24} />
                        </div>
                        <span className="text-xs font-bold uppercase tracking-wider text-ink-900 mb-1">
                          {cert.placeholderNotice}
                        </span>
                        <p className="text-[11px] text-ink-500 leading-relaxed">
                          Official credential document preview will render here once the certificate asset file is placed into the repository.
                        </p>
                      </div>
                    )}
                  </div>
                </div>

                {/* ── Action Footer ─────────────────────────────────────── */}
                <div className="p-5 bg-surface/40 border-t border-border flex items-center justify-between gap-3 text-xs">
                  {hasFile ? (
                    <a
                      href={cert.fileUrl!}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn-primary text-xs py-2 px-4 inline-flex items-center gap-1.5"
                    >
                      <span>View Certificate</span>
                      <ExternalLink size={14} />
                    </a>
                  ) : (
                    <div className="flex items-center gap-2 text-ink-500 font-medium">
                      <Clock size={14} className="text-accent" />
                      <span>Document Pending Upload</span>
                    </div>
                  )}

                  <span className="text-[11px] font-mono text-ink-500 bg-white px-2 py-0.5 rounded border border-border">
                    {cert.organization}
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      </Container>
    </section>
  );
}

