import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowDown, Code2, TerminalSquare, Download } from 'lucide-react';

const TYPED_ROLES = [
  'Full-Stack Developer',
  'React.JS Enthusiast',
  'Problem Solver',
  'CS Student',
];

const useTyped = (words, typingSpeed = 80, deletingSpeed = 50, pauseMs = 1600) => {
  const [display, setDisplay] = useState('');
  const [wordIdx, setWordIdx] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    const current = words[wordIdx];
    let timeout;
    if (!isDeleting && display === current) {
      timeout = setTimeout(() => setIsDeleting(true), pauseMs);
    } else if (isDeleting && display === '') {
      setIsDeleting(false);
      setWordIdx((i) => (i + 1) % words.length);
    } else {
      timeout = setTimeout(() => {
        setDisplay(isDeleting
          ? current.slice(0, display.length - 1)
          : current.slice(0, display.length + 1)
        );
      }, isDeleting ? deletingSpeed : typingSpeed);
    }
    return () => clearTimeout(timeout);
  }, [display, isDeleting, wordIdx, words, typingSpeed, deletingSpeed, pauseMs]);

  return display;
};

const Home = () => {
  const typedText = useTyped(TYPED_ROLES);

  const scrollToAbout = () => {
    document.getElementById('about')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="w-full flex-grow flex flex-col justify-center min-h-[70vh] relative">
      <div className="max-w-4xl relative z-10 mx-auto text-center md:text-left">

        {/* Status badge */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5, type: 'spring' }}
          className="inline-flex items-center space-x-2 px-5 py-2.5 rounded-full bg-white/5 border border-white/10 text-gray-300 font-medium text-sm mb-10 shadow-[0_0_15px_rgba(255,255,255,0.05)] backdrop-blur-md"
        >
          <span className="relative flex h-3 w-3 mr-1">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-brand-400 opacity-75" />
            <span className="relative inline-flex rounded-full h-3 w-3 bg-brand-500 shadow-[0_0_8px_rgba(0,240,255,0.8)]" />
          </span>
          <span className="tracking-wide">Actively Looking for Internships</span>
        </motion.div>

        {/* Name */}
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.1, ease: 'easeOut' }}
          className="text-5xl sm:text-6xl md:text-8xl font-black text-white tracking-tighter mb-6 leading-[1.05] font-display"
        >
          Hi, I'm <br className="hidden md:block" />
          <span className="text-gradient drop-shadow-[0_0_30px_rgba(0,240,255,0.4)]">Abhinav</span>
        </motion.h1>

        {/* Typing animation */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.25 }}
          className="flex items-center justify-center md:justify-start text-xl md:text-2xl font-semibold text-brand-400 mb-8 min-h-[2rem]"
        >
          <Code2 size={22} className="mr-3 flex-shrink-0" />
          <span>{typedText}</span>
          <span className="ml-1 inline-block w-[2px] h-6 bg-brand-400 animate-blink" />
        </motion.div>

        {/* Roles row */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="flex flex-col md:flex-row md:items-center justify-center md:justify-start text-lg md:text-xl font-medium text-gray-400 mb-10 gap-4 md:gap-6"
        >
          <div className="flex items-center justify-center md:justify-start group">
            <div className="p-2 rounded-xl bg-brand-500/10 text-brand-400 mr-3 group-hover:bg-brand-500 group-hover:text-white transition-all shadow-[0_0_15px_rgba(0,240,255,0.2)]">
              <Code2 size={20} />
            </div>
            Full-Stack Developer
          </div>
          <span className="hidden md:inline text-white/20">|</span>
          <div className="flex items-center justify-center md:justify-start group">
            <div className="p-2 rounded-xl bg-accent-500/10 text-accent-400 mr-3 group-hover:bg-accent-500 group-hover:text-white transition-all shadow-[0_0_15px_rgba(192,38,211,0.2)]">
              <TerminalSquare size={20} />
            </div>
            Computer Science Student
          </div>
        </motion.div>

        {/* Bio */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="text-lg md:text-xl text-gray-400 mb-14 max-w-2xl mx-auto md:mx-0 leading-relaxed font-light"
        >
          A passionate Software Engineer dedicated to building scalable full-stack applications using modern technologies. I specialize in data structures, problem-solving, and creating impactful digital solutions.
        </motion.p>

        {/* CTA buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="flex flex-wrap justify-center md:justify-start gap-4 mb-20"
        >
          <button
            onClick={() => document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' })}
            className="group relative inline-flex items-center justify-center px-8 py-4 text-lg font-bold rounded-2xl text-white bg-brand-600 hover:bg-brand-500 transition-all shadow-[0_0_30px_rgba(0,240,255,0.3)] hover:shadow-[0_0_50px_rgba(0,240,255,0.5)] overflow-hidden"
          >
            <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-[200%] group-hover:translate-x-[200%] transition-transform duration-1000" />
            <span className="relative z-10">View Projects</span>
          </button>
          <button
            onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
            className="inline-flex items-center justify-center px-8 py-4 text-lg font-bold rounded-2xl text-white glass hover:bg-white/10 border border-white/20 hover:border-brand-500 transition-all"
          >
            Contact Me
          </button>
          <a
            href="/Abhinav_CV.pdf"
            download="Abhinav_CV.pdf"
            className="group relative inline-flex items-center justify-center px-8 py-4 text-lg font-bold rounded-2xl text-white bg-white/5 hover:bg-white/10 border border-white/10 hover:border-accent-500 transition-all overflow-hidden"
          >
            <div className="absolute inset-0 bg-gradient-to-r from-transparent via-accent-500/20 to-transparent -translate-x-[200%] group-hover:translate-x-[200%] transition-transform duration-1000" />
            <span className="relative z-10">Resume</span>
            <Download className="ml-3 relative z-10" size={20} />
          </a>
        </motion.div>

        {/* Scroll arrow */}
        <motion.button
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1 }}
          onClick={scrollToAbout}
          className="flex flex-col items-center mx-auto md:mx-0 text-gray-500 hover:text-brand-400 transition-colors group"
        >
          <span className="text-xs uppercase tracking-widest mb-2 font-medium">Scroll down</span>
          <motion.div
            animate={{ y: [0, 6, 0] }}
            transition={{ repeat: Infinity, duration: 1.4, ease: 'easeInOut' }}
          >
            <ArrowDown size={20} />
          </motion.div>
        </motion.button>
      </div>
    </div>
  );
};

export default Home;
