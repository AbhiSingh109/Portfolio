import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';

// LoadingScreen stays mounted in App's DOM tree while it animates.
// It signals App to show the rest of the portfolio via onComplete.
// We use a two-phase approach: fade the inner content out first, then call onComplete.

const LoadingScreen = ({ onComplete }) => {
  const [visible, setVisible] = useState(true); // controls inner content

  useEffect(() => {
    // Phase 1: start fading after 1.8s
    const t1 = setTimeout(() => setVisible(false), 1800);
    // Phase 2: tell App we're done (600ms after fade starts)
    const t2 = setTimeout(() => onComplete && onComplete(), 2400);
    return () => { clearTimeout(t1); clearTimeout(t2); };
  }, [onComplete]);

  return (
    <motion.div
      animate={visible ? { opacity: 1 } : { opacity: 0, scale: 1.04 }}
      transition={{ duration: 0.55, ease: 'easeInOut' }}
      className="fixed inset-0 z-[9999] flex flex-col items-center justify-center bg-[#050505] overflow-hidden"
    >
      {/* Animated blobs */}
      <div className="absolute top-[-10%] left-[-10%] w-[45%] h-[45%] bg-brand-600/30 blur-[130px] rounded-full animate-blob pointer-events-none" />
      <div className="absolute top-[30%] right-[-10%] w-[40%] h-[40%] bg-accent-600/20 blur-[150px] rounded-full animate-blob pointer-events-none" style={{ animationDelay: '2s' }} />

      {/* Spinning ring logo */}
      <motion.div
        initial={{ scale: 0.5, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 0.7, type: 'spring', bounce: 0.4 }}
        className="relative flex items-center justify-center mb-10"
      >
        {/* Outer ring */}
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 2.5, repeat: Infinity, ease: 'linear' }}
          className="absolute w-28 h-28 rounded-full border-2 border-transparent"
          style={{
            background: 'linear-gradient(#050505, #050505) padding-box, linear-gradient(135deg, #00f0ff, #c026d3) border-box',
          }}
        />
        {/* Inner ring */}
        <motion.div
          animate={{ rotate: -360 }}
          transition={{ duration: 3.5, repeat: Infinity, ease: 'linear' }}
          className="absolute w-20 h-20 rounded-full border border-transparent"
          style={{
            background: 'linear-gradient(#050505, #050505) padding-box, linear-gradient(135deg, #c026d3, #00f0ff) border-box',
            opacity: 0.5,
          }}
        />
        {/* Logo text */}
        <div className="relative z-10 font-display font-black text-4xl tracking-tighter select-none">
          <span className="text-white">H</span>
          <span className="text-brand-500">S</span>
          <span className="text-accent-500">.</span>
        </div>
      </motion.div>

      {/* Name */}
      <motion.p
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5, duration: 0.6 }}
        className="text-gray-300 text-lg font-light tracking-[0.3em] uppercase mb-8"
      >
        Haransh Singh
      </motion.p>

      {/* Progress bar */}
      <div className="w-48 h-[2px] bg-white/10 rounded-full overflow-hidden">
        <motion.div
          initial={{ width: '0%' }}
          animate={{ width: '100%' }}
          transition={{ duration: 1.6, ease: 'easeInOut' }}
          className="h-full bg-gradient-to-r from-brand-500 to-accent-500 rounded-full"
        />
      </div>
    </motion.div>
  );
};

export default LoadingScreen;
