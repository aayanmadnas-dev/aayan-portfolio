// src/components/ScrollProgress.tsx
import React from 'react';
import { motion, useScroll, useSpring } from 'framer-motion';

export const ScrollProgress: React.FC = () => {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 200,
    damping: 30,
    restDelta: 0.001,
  });

  return (
    <motion.div
      className="fixed top-0 left-0 right-0 h-[2.5px] bg-gradient-to-r from-orange-600 via-orange-500 to-amber-400 origin-left z-50 shadow-[0_0_10px_rgba(255,102,0,0.5)]"
      style={{ scaleX }}
    />
  );
};

export default ScrollProgress;
