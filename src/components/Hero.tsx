// src/components/Hero.tsx
import React, { Component, ErrorInfo, ReactNode, useEffect, useMemo, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Canvas, useFrame } from '@react-three/fiber';
import { Points, PointMaterial } from '@react-three/drei';
import * as THREE from 'three';
import { ArrowDown, Download, Sparkles, Send, Briefcase } from 'lucide-react';
import { profile } from '@/data/profile';

// Error Boundary for React Three Fiber Canvas
interface ErrorBoundaryProps {
  children: ReactNode;
  fallback: ReactNode;
}

interface ErrorBoundaryState {
  hasError: boolean;
}

class WebGLErrorBoundary extends Component<ErrorBoundaryProps, ErrorBoundaryState> {
  constructor(props: ErrorBoundaryProps) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError(_: Error): ErrorBoundaryState {
    return { hasError: true };
  }

  componentDidCatch(error: Error, errorInfo: ErrorInfo) {
    console.warn('WebGL / R3F Canvas failed to render, falling back to CSS:', error, errorInfo);
  }

  render() {
    if (this.state.hasError) {
      return this.props.fallback;
    }
    return this.props.children;
  }
}

// 3D Particles Component
const ParticleField: React.FC = () => {
  const pointsRef = useRef<THREE.Points>(null!);
  const count = 750;

  const positions = useMemo(() => {
    const pos = new Float32Array(count * 3);
    for (let i = 0; i < count * 3; i += 3) {
      pos[i] = (Math.random() - 0.5) * 14;
      pos[i + 1] = (Math.random() - 0.5) * 14;
      pos[i + 2] = (Math.random() - 0.5) * 10;
    }
    return pos;
  }, [count]);

  useFrame((state, delta) => {
    if (pointsRef.current) {
      pointsRef.current.rotation.x += delta * 0.04;
      pointsRef.current.rotation.y += delta * 0.06;

      // Mouse responsive subtle tilt
      const targetX = state.pointer.x * 0.3;
      const targetY = state.pointer.y * 0.3;
      pointsRef.current.position.x += (targetX - pointsRef.current.position.x) * 0.05;
      pointsRef.current.position.y += (targetY - pointsRef.current.position.y) * 0.05;
    }
  });

  return (
    <group rotation={[0, 0, Math.PI / 4]}>
      <Points ref={pointsRef} positions={positions} stride={3} frustumCulled={false}>
        <PointMaterial
          transparent
          color="#ff6600"
          size={0.035}
          sizeAttenuation={true}
          depthWrite={false}
          blending={THREE.AdditiveBlending}
        />
      </Points>
    </group>
  );
};

// CSS Fallback background
const CSSBackground: React.FC = () => (
  <div className="absolute inset-0 overflow-hidden pointer-events-none">
    <div className="absolute -top-32 left-1/4 w-[500px] h-[500px] bg-orange-500/10 rounded-full blur-[140px] animate-pulse" />
    <div className="absolute bottom-10 right-1/4 w-[450px] h-[450px] bg-orange-600/10 rounded-full blur-[160px]" />
    <div className="absolute inset-0 bg-[radial-gradient(#ffffff08_1px,transparent_1px)] [background-size:24px_24px] opacity-40" />
  </div>
);

export const Hero: React.FC = () => {
  const [interestIndex, setInterestIndex] = useState(0);
  const interests = profile.personal.rotatingInterests;

  useEffect(() => {
    const timer = setInterval(() => {
      setInterestIndex((prev) => (prev + 1) % interests.length);
    }, 2800);
    return () => clearInterval(timer);
  }, [interests.length]);

  const scrollToSection = (id: string) => {
    const elem = document.querySelector(id);
    if (elem) elem.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center justify-center pt-24 pb-16 overflow-hidden bg-[#0a0a0a]"
    >
      {/* 3D WebGL Background Canvas with Fallback */}
      <div className="absolute inset-0 pointer-events-none z-0">
        <WebGLErrorBoundary fallback={<CSSBackground />}>
          <Canvas
            camera={{ position: [0, 0, 5], fov: 60 }}
            gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
            dpr={[1, 1.5]}
            className="w-full h-full pointer-events-none"
          >
            <ambientLight intensity={0.5} />
            <ParticleField />
          </Canvas>
        </WebGLErrorBoundary>
        {/* Subtle radial lighting overlay */}
        <div className="absolute inset-0 bg-radial-vignette pointer-events-none bg-gradient-to-b from-transparent via-[#0a0a0a]/30 to-[#0a0a0a]" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6 sm:px-8 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center min-h-[calc(100vh-160px)]">
          {/* Left Column: Editorial Typography & Actions */}
          <div className="lg:col-span-7 flex flex-col justify-center">
            {/* Top greeting badge & availability indicator */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="flex flex-wrap items-center gap-3 mb-5"
            >
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-orange-500/10 border border-orange-500/20 text-orange-400 text-xs font-mono font-medium tracking-wider uppercase">
                <Sparkles className="w-3.5 h-3.5 text-orange-500" />
                <span>HELLO, I'M AAYAN</span>
              </div>

              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/5 border border-white/10 text-xs font-mono text-gray-300">
                <span className="w-2 h-2 rounded-full bg-emerald-500 animate-ping" />
                <span>{profile.personal.availability}</span>
              </div>
            </motion.div>

            {/* Massive Heading */}
            <motion.h1
              initial={{ opacity: 0, y: 25 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-black tracking-tight text-white uppercase leading-[0.95] mb-4"
            >
              AAYAN <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-white via-gray-200 to-gray-500">
                MADNAS
              </span>
            </motion.h1>

            {/* Subtitle & Animated Rotating Intersts */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="mb-4 flex flex-wrap items-center gap-x-3 gap-y-1 text-lg sm:text-xl font-medium text-gray-300"
            >
              <span className="text-orange-500 font-semibold">{profile.personal.subtitle}</span>
              <span className="text-gray-600 hidden sm:inline">•</span>
              <div className="h-8 overflow-hidden inline-flex items-center">
                <AnimatePresence mode="wait">
                  <motion.span
                    key={interests[interestIndex]}
                    initial={{ y: 20, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    exit={{ y: -20, opacity: 0 }}
                    transition={{ duration: 0.3 }}
                    className="font-mono text-white underline decoration-orange-500 decoration-2 underline-offset-4"
                  >
                    {interests[interestIndex]}
                  </motion.span>
                </AnimatePresence>
              </div>
            </motion.div>

            {/* Tagline */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="text-lg sm:text-xl font-normal text-gray-200 mb-3 max-w-xl leading-relaxed"
            >
              {profile.personal.tagline}
            </motion.p>

            {/* Supporting Text */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="text-sm sm:text-base text-gray-400 mb-8 max-w-xl leading-relaxed"
            >
              {profile.personal.supportingText}
            </motion.p>

            {/* Three Action Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.5 }}
              className="flex flex-wrap items-center gap-4"
            >
              {/* Explore My Work */}
              <button
                onClick={() => scrollToSection('#projects')}
                className="inline-flex items-center gap-2.5 px-6 py-3.5 rounded-xl bg-orange-500 hover:bg-orange-600 text-white font-medium text-sm transition-all shadow-accent-glow hover:scale-[1.02] active:scale-[0.98] cursor-pointer"
              >
                <Briefcase className="w-4 h-4" />
                <span>Explore My Work</span>
              </button>

              {/* Download Resume */}
              <a
                href="/resume.pdf"
                download
                className="inline-flex items-center gap-2.5 px-6 py-3.5 rounded-xl bg-white/5 hover:bg-white/10 text-white border border-white/10 hover:border-white/20 font-medium text-sm transition-all backdrop-blur-md hover:scale-[1.02] active:scale-[0.98]"
              >
                <Download className="w-4 h-4 text-orange-500" />
                <span>Download Resume</span>
              </a>

              {/* Let's Connect */}
              <button
                onClick={() => scrollToSection('#contact')}
                className="inline-flex items-center gap-2 px-5 py-3.5 rounded-xl text-gray-300 hover:text-white font-medium text-sm transition-colors cursor-pointer"
              >
                <Send className="w-4 h-4 text-orange-500" />
                <span>Let's Connect</span>
              </button>
            </motion.div>
          </div>

          {/* Right Column: Profile Photograph Centerpiece */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="lg:col-span-5 flex justify-center items-center relative"
          >
            {/* Subtle background glow behind photo */}
            <div className="absolute -inset-4 bg-gradient-to-tr from-orange-600/30 via-orange-500/10 to-transparent rounded-3xl blur-2xl opacity-70" />

            {/* Profile Frame with subtle float motion */}
            <motion.div
              animate={{ y: [0, -8, 0] }}
              transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
              className="relative rounded-3xl p-2 bg-gradient-to-b from-white/15 to-white/5 border border-white/15 backdrop-blur-md shadow-2xl max-w-sm sm:max-w-md w-full"
            >
              <div className="relative rounded-2xl overflow-hidden aspect-[4/5] bg-[#161616]">
                <img
                  src={profile.personal.photoUrl}
                  alt={profile.personal.name}
                  className="w-full h-full object-cover object-center filter brightness-95 contrast-105 transition-all duration-700 hover:scale-105"
                  onError={(e) => {
                    // Graceful fallback avatar if image fails to load
                    const target = e.currentTarget;
                    target.style.display = 'none';
                    const parent = target.parentElement;
                    if (parent) {
                      parent.innerHTML = `
                        <div class="w-full h-full flex flex-col items-center justify-center p-8 text-center bg-[#161616]">
                          <div class="w-24 h-24 rounded-full bg-orange-500/20 border border-orange-500/40 flex items-center justify-center mb-4 text-3xl font-black text-orange-500">AM</div>
                          <p class="text-white font-bold text-lg">Aayan Madnas</p>
                          <p class="text-gray-400 text-xs mt-1">Profile Photo Placeholder<br/>Add profile.png to public/images/</p>
                        </div>
                      `;
                    }
                  }}
                />

                {/* Subtle Cinematic Vignette on Image */}
                <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a0a]/90 via-transparent to-transparent pointer-events-none" />

                {/* Bottom Overlay Label inside Frame */}
                <div className="absolute bottom-4 left-4 right-4 p-3.5 rounded-xl bg-black/60 backdrop-blur-md border border-white/10 flex items-center justify-between">
                  <div>
                    <p className="text-xs uppercase tracking-wider font-mono text-orange-400">
                      Engineering Student
                    </p>
                    <p className="text-sm font-semibold text-white">Chameli Devi Institutions</p>
                  </div>
                  <div className="w-8 h-8 rounded-lg bg-orange-500/20 border border-orange-500/40 flex items-center justify-center text-orange-400">
                    <Sparkles className="w-4 h-4" />
                  </div>
                </div>
              </div>

              {/* Decorative Corner Accent */}
              <div className="absolute -top-1.5 -right-1.5 w-6 h-6 border-t-2 border-r-2 border-orange-500 rounded-tr-lg pointer-events-none" />
              <div className="absolute -bottom-1.5 -left-1.5 w-6 h-6 border-b-2 border-l-2 border-orange-500 rounded-bl-lg pointer-events-none" />
            </motion.div>
          </motion.div>
        </div>

        {/* Scroll-down Arrow Indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1, duration: 0.5 }}
          className="absolute bottom-4 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 cursor-pointer z-20"
          onClick={() => scrollToSection('#about')}
        >
          <span className="text-[10px] uppercase font-mono tracking-widest text-gray-400">
            Scroll Down
          </span>
          <motion.div
            animate={{ y: [0, 6, 0] }}
            transition={{ duration: 1.5, repeat: Infinity, ease: 'easeInOut' }}
            className="p-1.5 rounded-full bg-white/5 border border-white/10 text-orange-400"
          >
            <ArrowDown className="w-4 h-4" />
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;
