import { useState, useEffect, useRef, useCallback } from 'react';
import { MapPin, ArrowRight, Mail, Brain, Shield, Sparkles, FileDown } from 'lucide-react';
import { Container } from './layout/Container';
import aayanPortrait from '../assets/images/aayan-hero.png';
import aayanPortraitWebp from '../assets/images/aayan-hero.webp';

export function Hero() {
  const [mounted, setMounted] = useState(false);
  const cardRef = useRef<HTMLDivElement>(null);
  const [tilt, setTilt] = useState({ x: 0, y: 0, isHovered: false });
  const [isReducedMotion, setIsReducedMotion] = useState(false);

  useEffect(() => {
    // Check user preference for reduced motion
    const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    setIsReducedMotion(motionQuery.matches);

    const handleMotionChange = (e: MediaQueryListEvent) => {
      setIsReducedMotion(e.matches);
    };

    motionQuery.addEventListener('change', handleMotionChange);

    // Trigger entrance animation on mount
    const timer = setTimeout(() => setMounted(true), 50);

    return () => {
      motionQuery.removeEventListener('change', handleMotionChange);
      clearTimeout(timer);
    };
  }, []);

  // Smooth mouse tilt & parallax calculations
  const handleMouseMove = useCallback(
    (e: React.MouseEvent<HTMLDivElement>) => {
      if (isReducedMotion || !cardRef.current) return;

      const rect = cardRef.current.getBoundingClientRect();
      const cardCenterX = rect.left + rect.width / 2;
      const cardCenterY = rect.top + rect.height / 2;

      // Normalized coordinates from -1 to 1
      const normalizedX = (e.clientX - cardCenterX) / (rect.width / 2);
      const normalizedY = (e.clientY - cardCenterY) / (rect.height / 2);

      // Max tilt angle: 7 degrees for subtle elegance
      const maxTilt = 7;
      setTilt({
        x: -normalizedY * maxTilt,
        y: normalizedX * maxTilt,
        isHovered: true,
      });
    },
    [isReducedMotion]
  );

  const handleMouseLeave = useCallback(() => {
    setTilt({ x: 0, y: 0, isHovered: false });
  }, []);

  // Smooth scroll handler for anchor buttons
  const handleScrollTo = useCallback((e: React.MouseEvent<HTMLAnchorElement>, targetId: string) => {
    e.preventDefault();
    const targetElement = document.getElementById(targetId);
    if (targetElement) {
      const navOffset = 72;
      const targetPosition = targetElement.getBoundingClientRect().top + window.scrollY - navOffset;
      window.scrollTo({ top: targetPosition, behavior: 'smooth' });
    }
  }, []);

  return (
    <section
      id="home"
      className="relative min-h-[calc(100vh-72px)] pt-24 pb-16 lg:pt-32 lg:pb-24 bg-canvas flex items-center overflow-hidden"
      aria-label="Hero Introduction"
    >
      <Container className="relative z-10 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          {/* ── Left Column: Editorial Introduction ──────────────── */}
          <div
            className={`lg:col-span-7 flex flex-col items-start text-left transition-all duration-700 ease-out ${
              mounted ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
            }`}
          >
            {/* Location & Status Tag */}
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-surface border border-border text-ink-700 text-xs font-medium mb-6 transition-base hover:border-accent-border">
              <span className="flex h-2 w-2 relative" aria-hidden="true">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-accent opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-accent"></span>
              </span>
              <MapPin size={13} className="text-accent" />
              <span>Indore, India</span>
              <span className="text-border">|</span>
              <span className="text-ink-500 font-normal">Open to Opportunities</span>
            </div>

            {/* Main Heading */}
            <h1 className="text-3xl min-[400px]:text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-extrabold tracking-tight text-ink-900 leading-[1.1] mb-5">
              Aayan{' '}
              <span className="text-accent underline decoration-accent-border decoration-wavy decoration-1 underline-offset-8">
                Madnas
              </span>
            </h1>

            {/* Subtitle / Title */}
            <div className="flex items-center gap-2 mb-6">
              <span className="text-lg sm:text-2xl font-semibold text-ink-700 tracking-tight">
                Aspiring Data Scientist
              </span>
            </div>

            {/* Concise professional introduction using only provided details */}
            <p className="text-base sm:text-lg text-ink-700 leading-relaxed max-w-xl mb-6">
              Based in Indore, India. Driven by curiosity and a commitment to continuous learning, 
              focusing on the intersections of modern data science, intelligent systems, and secure computation.
            </p>

            {/* Core Interest Badges */}
            <div className="flex flex-wrap items-center gap-2.5 mb-8">
              <span className="text-xs uppercase tracking-wider font-semibold text-ink-500 mr-1">
                Core Interests:
              </span>
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-lg bg-surface border border-border text-xs font-medium text-ink-900">
                <Brain size={13} className="text-accent" />
                Data Science
              </span>
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-lg bg-surface border border-border text-xs font-medium text-ink-900">
                <Sparkles size={13} className="text-accent" />
                Machine Learning
              </span>
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-lg bg-surface border border-border text-xs font-medium text-ink-900">
                <Shield size={13} className="text-accent" />
                Cybersecurity
              </span>
            </div>

            {/* Call to Action Buttons */}
            <div className="flex flex-col sm:flex-row flex-wrap items-stretch sm:items-center gap-3 sm:gap-4 w-full sm:w-auto">
              <a
                href="#projects"
                onClick={(e) => handleScrollTo(e, 'projects')}
                className="btn-primary group w-full sm:w-auto"
              >
                <span>Explore Projects</span>
                <ArrowRight size={16} className="group-hover:translate-x-0.5 transition-transform" />
              </a>

              <a
                href="#contact"
                onClick={(e) => handleScrollTo(e, 'contact')}
                className="btn-secondary group w-full sm:w-auto"
              >
                <Mail size={16} className="text-ink-500 group-hover:text-accent transition-colors" />
                <span>Contact Me</span>
              </a>

              <a
                href="/resume/Aayan_Madnas_Data_Science_Resume.docx"
                download="Aayan_Madnas_Data_Science_Resume.docx"
                className="btn-secondary group w-full sm:w-auto"
                title="Download Aayan Madnas Resume (.docx)"
              >
                <FileDown size={16} className="text-ink-500 group-hover:text-accent transition-colors" />
                <span>Download Resume</span>
              </a>
            </div>
          </div>

          {/* ── Right Column: Interactive Portrait with 3D Tilt & Parallax ── */}
          <div
            className={`lg:col-span-5 relative flex flex-col items-center justify-center transition-all duration-700 delay-150 ease-out ${
              mounted ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
            }`}
          >
            {/* Ambient Depth Glow */}
            <div
              className="absolute -inset-4 bg-gradient-to-tr from-accent/15 via-blue-200/25 to-transparent rounded-3xl blur-2xl -z-10 pointer-events-none transform-gpu"
              aria-hidden="true"
            />

            {/* 3D Perspective Card Container */}
            <div
              ref={cardRef}
              onMouseMove={handleMouseMove}
              onMouseLeave={handleMouseLeave}
              style={{
                perspective: '1200px',
              }}
              className="relative w-full max-w-[420px] aspect-[4/5] cursor-pointer group"
            >
              {/* Tilt Wrapper */}
              <div
                style={{
                  transform: isReducedMotion
                    ? 'none'
                    : `rotateX(${tilt.x}deg) rotateY(${tilt.y}deg)`,
                  transition: tilt.isHovered
                    ? 'transform 0.12s ease-out'
                    : 'transform 0.6s cubic-bezier(0.2, 0.8, 0.2, 1), box-shadow 0.6s ease',
                  transformStyle: 'preserve-3d',
                }}
                className="w-full h-full rounded-3xl bg-surface/80 border border-border/80 p-3 sm:p-4 shadow-card-lg hover:shadow-2xl transition-all duration-300 relative flex flex-col items-center justify-center overflow-hidden"
              >
                {/* Background Pattern / Grid Detail */}
                <div
                  className="absolute inset-0 bg-[radial-gradient(#E5E5E0_1px,transparent_1px)] [background-size:16px_16px] opacity-40 rounded-3xl pointer-events-none"
                  aria-hidden="true"
                />

                {/* Portrait Frame with object-fit: contain */}
                <div
                  style={{
                    transform: isReducedMotion ? 'none' : 'translateZ(25px)',
                    transformStyle: 'preserve-3d',
                  }}
                  className="relative w-full h-full rounded-2xl overflow-hidden flex items-center justify-center"
                >
                  <picture className="w-full h-full flex items-center justify-center">
                    <source srcSet={aayanPortraitWebp} type="image/webp" />
                    <img
                      src={aayanPortrait}
                      alt="Aayan Madnas — Aspiring Data Scientist"
                      width={583}
                      height={675}
                      className="w-full h-full object-contain drop-shadow-md select-none pointer-events-none transition-transform duration-500 group-hover:scale-[1.02]"
                      loading="eager"
                      decoding="async"
                    />
                  </picture>
                </div>

                {/* Floating Parallax Badge */}
                <div
                  style={{
                    transform: isReducedMotion ? 'none' : 'translateZ(40px)',
                    transformStyle: 'preserve-3d',
                  }}
                  className="absolute bottom-5 left-5 right-5 bg-canvas/90 backdrop-blur-md border border-border/80 rounded-xl px-4 py-2.5 shadow-card flex items-center justify-between pointer-events-none transition-all duration-300"
                >
                  <div>
                    <p className="text-xs font-semibold text-ink-900 leading-tight">
                      Aayan Madnas
                    </p>
                    <p className="text-[11px] text-ink-500">
                      Aspiring Data Scientist
                    </p>
                  </div>
                  <div className="flex items-center gap-1 text-[11px] font-medium text-accent bg-accent-light px-2 py-0.5 rounded-full border border-accent-border/60">
                    <span className="w-1.5 h-1.5 rounded-full bg-accent" />
                    <span>Indore, IN</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Subtle caption beneath */}
            <p className="text-xs text-ink-500 text-center mt-4 flex items-center gap-1.5">
              <span className="inline-block w-1.5 h-1.5 rounded-full bg-accent" />
              <span>Interactive 3D Depth &amp; Perspective</span>
            </p>
          </div>
        </div>
      </Container>
    </section>
  );
}
