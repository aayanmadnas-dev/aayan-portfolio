// src/App.tsx
import React, { useState, useEffect } from 'react';
import { Helmet } from 'react-helmet-async';
import { Cursor } from '@/components/Cursor';
import { LoadingScreen } from '@/components/LoadingScreen';
import { Navbar } from '@/components/Navbar';
import { ScrollProgress } from '@/components/ScrollProgress';
import { BackToTop } from '@/components/BackToTop';
import { Hero } from '@/components/Hero';
import { About } from '@/components/About';
import { Skills } from '@/components/Skills';
import { Projects } from '@/components/Projects';
import { Journey } from '@/components/Journey';
import { Education } from '@/components/Education';
import { Contact } from '@/components/Contact';
import { Footer } from '@/components/Footer';
import { NotFound } from '@/pages/NotFound';
import { profile } from '@/data/profile';

export const App: React.FC = () => {
  const [isLoading, setIsLoading] = useState(true);
  const [is404, setIs404] = useState(false);

  useEffect(() => {
    // Basic route check: If pathname is unknown, display 404
    const validPaths = ['/', '', '/index.html', '/portfolio', '/portfolio/'];
    const currentPath = window.location.pathname.toLowerCase();
    if (!validPaths.includes(currentPath) && !currentPath.startsWith('/#')) {
      setIs404(true);
    }
  }, []);

  if (is404) {
    return <NotFound onBackHome={() => setIs404(false)} />;
  }

  return (
    <div className="relative min-h-screen bg-[#0a0a0a] text-white selection:bg-orange-500 selection:text-white">
      {/* Dynamic SEO Meta via React Helmet */}
      <Helmet>
        <title>{profile.personal.name} | Software Engineer &amp; Web Developer</title>
        <meta
          name="description"
          content="Explore the portfolio of Aayan Madnas, a software engineering student and web developer passionate about building practical applications, modern web experiences and exploring data science."
        />
        <meta
          name="keywords"
          content="Aayan Madnas, Software Engineer, Web Developer, Data Science, Retail-shop, Chameli Devi, Indore, React, TypeScript, C++"
        />
        <meta name="author" content={profile.personal.name} />

        {/* Open Graph */}
        <meta property="og:title" content={`${profile.personal.name} | Software Engineer & Web Developer`} />
        <meta
          property="og:description"
          content="Explore the portfolio of Aayan Madnas, a software engineering student and web developer passionate about building practical applications, modern web experiences and exploring data science."
        />
        <meta property="og:image" content="/images/profile.png" />
        <meta property="og:type" content="website" />

        {/* Twitter */}
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content={`${profile.personal.name} | Software Engineer & Web Developer`} />
        <meta
          name="twitter:description"
          content="Explore the portfolio of Aayan Madnas, a software engineering student and web developer passionate about building practical applications, modern web experiences and exploring data science."
        />
        <meta name="twitter:image" content="/images/profile.png" />
      </Helmet>

      {/* Loading Animation Screen */}
      {isLoading && <LoadingScreen onComplete={() => setIsLoading(false)} />}

      {/* Custom Desktop Cursor */}
      <Cursor />

      {/* Scroll Progress Bar at Viewport Top */}
      <ScrollProgress />

      {/* Fixed Navigation Header */}
      <Navbar />

      {/* Main Content Sections */}
      <main>
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Journey />
        <Education />
        <Contact />
      </main>

      {/* Footer */}
      <Footer />

      {/* Floating Back to Top Control */}
      <BackToTop />
    </div>
  );
};

export default App;
