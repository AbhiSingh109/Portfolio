import React from 'react';
import { motion } from 'framer-motion';
import { GraduationCap, Briefcase, Calendar, Download, Award, Music } from 'lucide-react';

const FadeIn = ({ children, delay = 0, direction = 'up' }) => {
  const variants = {
    up:    { hidden: { opacity: 0, y: 40 },  visible: { opacity: 1, y: 0 } },
    left:  { hidden: { opacity: 0, x: -40 }, visible: { opacity: 1, x: 0 } },
    right: { hidden: { opacity: 0, x: 40 },  visible: { opacity: 1, x: 0 } },
  };
  return (
    <motion.div
      variants={variants[direction]}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.6, delay, ease: 'easeOut' }}
    >
      {children}
    </motion.div>
  );
};

const About = () => {
  return (
    <div className="w-full py-6">
      <FadeIn>
        <div className="text-center mb-20">
          <h2 className="text-5xl md:text-7xl font-black text-white mb-6 tracking-tight font-display drop-shadow-[0_0_20px_rgba(255,255,255,0.1)]">
            About <span className="text-gradient">Me</span>
          </h2>
          <div className="w-24 h-1.5 bg-gradient-to-r from-brand-500 to-accent-500 mx-auto rounded-full shadow-[0_0_15px_rgba(0,240,255,0.5)]" />
        </div>
      </FadeIn>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 max-w-6xl mx-auto">
        {/* Professional Bio */}
        <FadeIn direction="left" delay={0.1}>
          <div className="glass-card rounded-[2rem] p-10 border border-white/5 relative overflow-hidden group h-full">
            <div className="absolute -inset-20 bg-gradient-to-br from-brand-500/10 to-transparent blur-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none" />
            <div className="flex items-center space-x-4 mb-10 relative z-10">
              <div className="p-4 rounded-2xl bg-brand-500/10 text-brand-400 shadow-[0_0_15px_rgba(0,240,255,0.2)]">
                <Briefcase size={32} />
              </div>
              <h3 className="text-3xl font-bold text-white font-display">Professional Bio</h3>
            </div>
            <div className="space-y-6 text-gray-400 text-lg leading-relaxed font-light relative z-10">
              <p>
                I'm a passionate Computer Science Engineering student at Lovely Professional University, specializing in full-stack web development and problem-solving. I've built production-ready applications supporting real users and business operations, with expertise in modern web technologies and best practices.
              </p>
              <p>
                My technical stack includes <strong className="text-gray-200 font-medium">JavaScript, Python, C++</strong>, along with <strong className="text-gray-200 font-medium">React.JS, Node.JS, Express.js</strong>, and databases like <strong className="text-gray-200 font-medium">MongoDB and MySQL</strong>.
              </p>
              <div className="relative mt-8">
                <div className="absolute left-0 top-0 bottom-0 w-1 bg-gradient-to-b from-brand-500 to-accent-500 rounded-full" />
                <p className="pl-6 py-2 text-gray-300 font-medium italic">
                  Passionate about building scalable applications and creating impact through technology. Experienced in full-stack development, API design, and solving complex problems.
                </p>
              </div>
              <motion.div
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                transition={{ delay: 0.5 }}
                className="mt-10"
              >
                <a
                  href="/Abhinav_CV.pdf"
                  download="Abhinav_CV.pdf"
                  className="group relative inline-flex items-center justify-center px-6 py-3 text-sm font-bold rounded-xl text-white bg-white/5 hover:bg-white/10 border border-white/10 hover:border-brand-500 transition-all overflow-hidden w-full sm:w-auto"
                >
                  <div className="absolute inset-0 bg-gradient-to-r from-transparent via-brand-500/20 to-transparent -translate-x-[200%] group-hover:translate-x-[200%] transition-transform duration-1000" />
                  <Download className="mr-2 relative z-10 text-brand-400 group-hover:text-white transition-colors" size={18} />
                  <span className="relative z-10 tracking-wider uppercase">Download Full CV</span>
                </a>
              </motion.div>
            </div>
          </div>
        </FadeIn>

        {/* Right column */}
        <div className="flex flex-col gap-8">
          {/* Training */}
          <FadeIn direction="right" delay={0.2}>
            <div className="glass-card rounded-[2rem] p-8 border border-white/5 relative overflow-hidden group">
              <div className="absolute -inset-20 bg-gradient-to-bl from-accent-500/10 to-transparent blur-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none" />
              <div className="flex items-center space-x-4 mb-6 relative z-10">
                <div className="p-3 rounded-2xl bg-accent-500/10 text-accent-400 shadow-[0_0_15px_rgba(192,38,211,0.2)]">
                  <GraduationCap size={28} />
                </div>
                <h3 className="text-2xl font-bold text-white font-display">Training</h3>
              </div>
              <div className="relative border-l-2 border-white/10 pl-6 pb-2 ml-3 relative z-10 group-hover:border-white/20 transition-colors">
                <span className="absolute -left-[9px] top-1 px-1 py-1 rounded-full bg-black border-2 border-accent-500 shadow-[0_0_10px_rgba(192,38,211,0.5)]">
                  <span className="block w-2 h-2 rounded-full bg-accent-400" />
                </span>
                <div className="mb-2 flex items-center text-xs font-bold tracking-[0.15em] text-accent-400 uppercase">
                  <Calendar size={12} className="mr-2" />
                  Aug 2023 - Present
                </div>
                <h4 className="text-xl font-bold text-white mb-1 font-display">B.Tech Computer Science & Engineering</h4>
                <p className="text-brand-400 font-medium mb-3">Lovely Professional University, Phagwara, Punjab</p>
                <p className="text-gray-400 font-light leading-relaxed text-sm p-4 bg-white/5 rounded-xl border border-white/5">
                  CGPA: 7.9 | Focused on full-stack development, data structures, algorithms, and software engineering principles.
                </p>
              </div>
            </div>
          </FadeIn>

          {/* Certificates */}
          <FadeIn direction="right" delay={0.3}>
            <div className="glass-card rounded-[2rem] p-8 border border-white/5 relative overflow-hidden group">
              <div className="flex items-center space-x-4 mb-6 relative z-10">
                <div className="p-3 rounded-2xl bg-brand-500/10 text-brand-400 shadow-[0_0_15px_rgba(0,240,255,0.2)]">
                  <Award size={28} />
                </div>
                <h3 className="text-2xl font-bold text-white font-display">Certificates</h3>
              </div>
              <div className="space-y-4 relative z-10">
                {[
                  { name: 'Delta 2.0', org: 'ApnaCollege', date: 'Dec 2023', color: 'brand' },
                  { name: 'Data Structures and Algorithms', org: 'LearnYard', date: 'Nov 2024', color: 'accent' },
                ].map((cert, i) => (
                  <div key={i} className="flex items-start gap-3 p-4 rounded-xl bg-white/5 border border-white/5 hover:border-brand-500/30 transition-colors">
                    <span className={`mt-1 w-2 h-2 rounded-full flex-shrink-0 ${cert.color === 'brand' ? 'bg-brand-400 shadow-[0_0_6px_rgba(0,240,255,0.8)]' : 'bg-accent-400 shadow-[0_0_6px_rgba(192,38,211,0.8)]'}`} />
                    <div>
                      <p className="text-white font-medium">{cert.name}</p>
                      <p className="text-gray-400 text-sm">{cert.org} &bull; {cert.date}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </FadeIn>

          {/* Extra-Curricular */}
          <FadeIn direction="right" delay={0.4}>
            <div className="glass-card rounded-[2rem] p-8 border border-white/5 relative overflow-hidden group">
              <div className="flex items-center space-x-4 mb-6 relative z-10">
                <div className="p-3 rounded-2xl bg-accent-500/10 text-accent-400 shadow-[0_0_15px_rgba(192,38,211,0.2)]">
                  <Music size={28} />
                </div>
                <h3 className="text-2xl font-bold text-white font-display">Extra-Curricular</h3>
              </div>
              <ul className="space-y-3 relative z-10">
                {[
                  'Engaged in various events, demonstrating management and public-speaking abilities',
                  'Volunteered with NSJSS NGO focused on women welfare, education access, and community development',
                  'Full-stack web development expertise across multiple production applications',
                  'Leadership and collaborative development in team environments',
                ].map((item, i) => (
                  <li key={i} className="flex items-start gap-3 text-gray-400 text-sm leading-relaxed">
                    <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-accent-400 flex-shrink-0" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </FadeIn>
        </div>
      </div>
    </div>
  );
};

export default About;
