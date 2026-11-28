// src/App.tsx
// Root application component.
// Phase 1: Navbar + placeholder section stubs (ready for Phase 2 content).

import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { About } from './components/About';
import { Education } from './components/Education';
import { Skills } from './components/Skills';
import { Internship } from './components/Internship';
import { Projects } from './components/Projects';
import { Certificates } from './components/Certificates';
import { GitHubActivity } from './components/GitHubActivity';
import { Contact } from './components/Contact';

// ── Placeholder section component ─────────────────────────────────────────────
// These will be replaced with full implementations in subsequent phases.
function PlaceholderSection({
  id,
  label,
  background = 'canvas',
}: {
  id: string;
  label: string;
  background?: 'canvas' | 'surface';
}) {
  const bg = background === 'surface' ? 'bg-surface' : 'bg-canvas';

  return (
    <section
      id={id}
      className={`${bg} section-padding`}
      aria-label={label}
    >
      <div className="container-content">
        <div className="flex flex-col items-start gap-3">
          <span className="section-label">{label}</span>
          <h2 className="section-heading">{label}</h2>
          <p className="text-ink-500 text-base mt-2">
            This section will be implemented in future phases.
          </p>
          {/* Section visual indicator */}
          <div className="mt-8 w-full h-32 rounded-2xl border border-dashed border-border flex items-center justify-center">
            <span className="text-sm text-ink-300 font-mono">#{id}</span>
          </div>
        </div>
      </div>
    </section>
  );
}

// ── App ───────────────────────────────────────────────────────────────────────
export default function App() {
  return (
    <div className="min-h-screen bg-canvas">
      {/* Global navigation */}
      <Navbar />

      {/* Page content */}
      <main>
        {/* Phase 2: Completed Hero Section */}
        <Hero />

        {/* Phase 3: Completed About & Education Sections */}
        <About />
        <Education />

        {/* Phase 4: Completed Skills & Internship Sections */}
        <Skills />
        <Internship />

        {/* Phase 5: Completed Projects Section */}
        <Projects />

        {/* Phase 6: Completed Certificates & GitHub Activity Sections */}
        <Certificates />
        <GitHubActivity />

        {/* Safe anchor placeholders for subsequent phases */}
        <PlaceholderSection id="journey"   label="Journey"   background="canvas"  />

        {/* Phase 7: Completed Contact Section & Resume Download */}
        <Contact />
      </main>

      {/* Footer placeholder */}
      <footer className="bg-ink-900 text-ink-300 py-8">
        <div className="container-content flex flex-col sm:flex-row items-center justify-between gap-4 text-sm">
          <span className="font-semibold text-white">AM</span>
          <span>© {new Date().getFullYear()} Aayan Madnas</span>
        </div>
      </footer>
    </div>
  );
}
