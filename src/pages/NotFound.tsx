// src/pages/NotFound.tsx
import React from 'react';
import { Helmet } from 'react-helmet-async';
import { Home, ArrowLeft } from 'lucide-react';

interface NotFoundProps {
  onBackHome?: () => void;
}

export const NotFound: React.FC<NotFoundProps> = ({ onBackHome }) => {
  const handleHomeClick = () => {
    if (onBackHome) {
      onBackHome();
    } else {
      window.location.href = '/';
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-[#0a0a0a] text-white px-6 relative overflow-hidden">
      <Helmet>
        <title>404 - Page Not Found | Aayan Madnas</title>
        <meta name="description" content="The page you are looking for does not exist." />
      </Helmet>

      {/* Background Glow */}
      <div className="absolute w-96 h-96 rounded-full bg-orange-500/10 blur-[140px] pointer-events-none" />

      <div className="relative z-10 max-w-md w-full text-center flex flex-col items-center">
        {/* 404 Visual */}
        <div className="relative mb-6">
          <span className="text-8xl sm:text-9xl font-black font-sans tracking-tight text-transparent bg-clip-text bg-gradient-to-b from-orange-400 to-orange-600 select-none">
            404
          </span>
          <div className="absolute -bottom-2 left-1/2 -translate-x-1/2 px-3 py-1 rounded-full bg-white/5 border border-white/10 text-xs font-mono uppercase tracking-widest text-gray-400">
            Path Not Found
          </div>
        </div>

        <h1 className="text-2xl sm:text-3xl font-bold text-white mb-3">
          Lost in Digital Space
        </h1>
        <p className="text-sm sm:text-base text-gray-400 mb-8 leading-relaxed">
          The page or asset you are attempting to access does not exist or may have been relocated.
        </p>

        <button
          onClick={handleHomeClick}
          className="inline-flex items-center gap-2.5 px-6 py-3.5 rounded-xl bg-orange-500 hover:bg-orange-600 text-white font-medium text-sm transition-all shadow-accent-glow hover:scale-105 active:scale-95 cursor-pointer"
        >
          <Home className="w-4 h-4" />
          <span>Return to Portfolio</span>
        </button>
      </div>
    </div>
  );
};

export default NotFound;
