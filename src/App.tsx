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

      

        {/* Phase 7: Completed Contact Section & Resume Download */}
        <Contact />
      </main>

      
{/* Professional Footer */}
<footer className="bg-ink-900 text-ink-300">
  <div className="container-content py-14">

    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10">

      {/* Brand */}
      <div>
        <a
          href="#home"
          className="text-2xl font-bold text-white tracking-tight"
        >
          Aayan Madnas<span className="text-accent">.</span>
        </a>

        <p className="mt-4 text-sm leading-7 text-ink-300 max-w-xs">
          Aspiring Data Scientist passionate about Data Science,
          Machine Learning and solving real-world problems with data.
        </p>

        <p className="mt-4 text-sm text-ink-400">
          Indore, Madhya Pradesh, India
        </p>
      </div>

      {/* Quick Links */}
      <div>
        <h3 className="text-white font-semibold text-sm mb-5">
          Quick Links
        </h3>

        <ul className="space-y-3 text-sm">
          <li><a href="#home" className="hover:text-accent transition-colors">Home</a></li>
          <li><a href="#about" className="hover:text-accent transition-colors">About</a></li>
          <li><a href="#education" className="hover:text-accent transition-colors">Education</a></li>
          <li><a href="#skills" className="hover:text-accent transition-colors">Skills</a></li>
          <li><a href="#projects" className="hover:text-accent transition-colors">Projects</a></li>
          <li><a href="#contact" className="hover:text-accent transition-colors">Contact</a></li>
        </ul>
      </div>

      {/* Connect */}
      <div>
        <h3 className="text-white font-semibold text-sm mb-5">
          Let's Connect
        </h3>

        <div className="flex flex-col gap-4 text-sm">
          <a
            href="mailto:aayanmadnas@outlook.com"
            className="hover:text-accent transition-colors"
          >
            Email Me →
          </a>

          <a
            href="https://github.com/aayanmadnas-dev"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-accent transition-colors"
          >
            GitHub →
          </a>

          <a
            href="https://www.linkedin.com/in/aayan-madnas-33a5a6363/"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-accent transition-colors"
          >
            LinkedIn →
          </a>
        </div>
      </div>

    </div>

    {/* Bottom Bar */}
    <div className="mt-12 pt-6 border-t border-white/10 flex flex-col sm:flex-row justify-between items-center gap-4 text-xs text-ink-400">
      <p>
        © {new Date().getFullYear()} Aayan Madnas. All rights reserved.
      </p>

      <a
        href="#home"
        className="hover:text-white transition-colors"
      >
        Back to Top ↑
      </a>
    </div>

  </div>
</footer>

    </div>
  );
}
