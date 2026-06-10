import React from 'react';
import { motion } from 'framer-motion';
import { Github, ExternalLink } from 'lucide-react';

const ProjectCard = ({ title, description, features, techStack, githubLink, liveLink, delay = 0 }) => (
  <motion.div
    initial={{ opacity: 0, y: 40 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, amount: 0.15 }}
    transition={{ duration: 0.6, delay, type: 'spring', bounce: 0.2 }}
    whileHover={{ y: -8, scale: 1.01 }}
    className="glass-card rounded-[2rem] overflow-hidden flex flex-col h-full group relative"
  >
    <div className="absolute inset-0 bg-gradient-to-br from-brand-500/10 to-accent-500/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
    <div className="absolute inset-0 border-2 border-transparent group-hover:border-brand-500/30 rounded-[2rem] transition-colors duration-500 pointer-events-none" />

    <div className="p-8 sm:p-10 flex flex-col flex-grow relative z-10">
      {/* Title */}
      <h3 className="text-3xl font-display font-bold text-white mb-4 group-hover:text-transparent group-hover:bg-clip-text group-hover:bg-gradient-to-r group-hover:from-brand-400 group-hover:to-accent-400 transition-all duration-300">
        {title}
      </h3>
      <p className="text-gray-400 text-lg mb-8 flex-grow leading-relaxed font-light">{description}</p>

      {/* Features */}
      <div className="mb-8">
        <h4 className="text-xs font-bold text-gray-500 mb-4 uppercase tracking-[0.2em]">Key Features</h4>
        <ul className="space-y-3">
          {features.map((f, i) => (
            <li key={i} className="flex items-start text-sm text-gray-300">
              <span className="w-1.5 h-1.5 rounded-full bg-brand-500 mt-1.5 mr-3 flex-shrink-0 shadow-[0_0_8px_rgba(0,240,255,0.8)]" />
              <span className="leading-relaxed">{f}</span>
            </li>
          ))}
        </ul>
      </div>

      <div className="mt-auto pt-8 border-t border-white/10">
        {/* Tech badges */}
        <div className="flex flex-wrap gap-2 mb-6">
          {techStack.map((tech, i) => (
            <span key={i} className="px-3 py-1 text-xs font-medium rounded-full bg-white/5 text-gray-300 border border-white/10 group-hover:border-brand-500/30 transition-colors">
              {tech}
            </span>
          ))}
        </div>

        {/* Buttons */}
        <div className="flex gap-3">
          <a
            href={githubLink}
            target="_blank"
            rel="noopener noreferrer"
            className="group/btn relative flex-1 inline-flex items-center justify-center px-5 py-3 rounded-xl bg-white/5 hover:bg-white/10 text-white transition-all overflow-hidden border border-white/10 hover:border-brand-500/50"
          >
            <div className="absolute inset-0 bg-gradient-to-r from-brand-500/20 to-accent-500/20 translate-y-[100%] group-hover/btn:translate-y-0 transition-transform duration-300" />
            <Github size={16} className="mr-2 relative z-10" />
            <span className="font-semibold relative z-10 text-sm">Source</span>
          </a>

          {liveLink && liveLink !== '#' ? (
            <a
              href={liveLink}
              target="_blank"
              rel="noopener noreferrer"
              className="group/btn relative flex-1 inline-flex items-center justify-center px-5 py-3 rounded-xl bg-brand-600/20 hover:bg-brand-500/30 text-brand-400 hover:text-white transition-all overflow-hidden border border-brand-500/30 hover:border-brand-500"
            >
              <ExternalLink size={16} className="mr-2 relative z-10" />
              <span className="font-semibold relative z-10 text-sm">Live Demo</span>
            </a>
          ) : (
            <span className="flex-1 inline-flex items-center justify-center px-5 py-3 rounded-xl bg-white/3 text-gray-600 border border-white/5 text-sm font-medium cursor-not-allowed select-none">
              <ExternalLink size={16} className="mr-2" />
              Coming Soon
            </span>
          )}
        </div>
      </div>
    </div>
  </motion.div>
);

const projects = [
  {
    title: 'RENTLUX: Car Rental & Logistics Management',
    description: 'A full-stack car rental platform supporting 100+ simulated bookings with centralized fleet management and real-time availability tracking.',
    features: [
      'Built a full-stack platform using React, Node.js, Express.js and MongoDB',
      'Designed REST APIs with centralized fleet management system',
      'Real-time availability tracking reducing booking conflicts by ~60%',
      'Secure authentication and role-based access control',
      'Reduced manual booking operations by ~45%',
    ],
    techStack: ['React.js', 'HTML5', 'CSS3', 'JavaScript', 'Node.js', 'Express.js', 'MongoDB'],
    githubLink: 'https://github.com/AbhiSingh109/Car-rental.git',
    liveLink: 'https://www.sumittravel.in',
  },
  {
    title: 'PROLABOUR: Workforce & Payroll Management',
    description: 'A full-stack workforce management platform supporting 50+ active profiles with attendance tracking and payroll automation.',
    features: [
      'Engineered full-stack platform reducing manual time by ~50%',
      'Built attendance tracking using face-api.js for security',
      'Implemented payroll automation workflows',
      'Created analytics-driven dashboard for insights',
      'Improved workforce data accuracy by ~40%',
    ],
    techStack: ['React.js', 'HTML5', 'CSS3', 'JavaScript', 'Node.js', 'Express.js', 'MongoDB'],
    githubLink: 'https://github.com/AbhiSingh109/prolabour.git',
    liveLink: 'https://www.prolabour.in/',
  },
  {
    title: 'LunaMart: E-Commerce Marketplace Platform',
    description: 'A full-stack e-commerce platform with product catalogue management, shopping cart, and streamlined purchasing workflows.',
    features: [
      'Designed full-stack e-commerce platform with React and Node.js',
      'Implemented product catalogue and shopping cart functionality',
      'Category-based browsing and promotional sections',
      'Dynamic inventory management with organized collections',
      'Responsive storefront interfaces for all devices',
    ],
    techStack: ['React.js', 'HTML5', 'CSS3', 'JavaScript', 'Node.js', 'Express.js', 'MongoDB'],
    githubLink: 'https://github.com/AbhiSingh109/LunaMart.git',
    liveLink: 'https://lunamart.vercel.app/',
  },
];

const Projects = () => (
  <div className="w-full py-6">
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.5 }}
      className="text-center mb-20"
    >
      <h2 className="text-5xl md:text-7xl font-black text-white mb-6 tracking-tight font-display drop-shadow-[0_0_20px_rgba(255,255,255,0.1)]">
        Featured <span className="text-gradient">Projects</span>
      </h2>
      <div className="w-24 h-1.5 bg-gradient-to-r from-brand-500 to-accent-500 mx-auto rounded-full shadow-[0_0_15px_rgba(0,240,255,0.5)] mb-8" />
      <p className="text-lg md:text-xl text-gray-400 max-w-2xl mx-auto font-light leading-relaxed">
        A selection of my recent work showcasing full-stack development, responsive UI design, and modular frontend architecture.
      </p>
    </motion.div>

    <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 max-w-6xl mx-auto">
      {projects.map((project, index) => (
        <ProjectCard key={index} {...project} delay={index * 0.15} />
      ))}
    </div>
  </div>
);

export default Projects;
