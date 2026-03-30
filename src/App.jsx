import React, { useState } from 'react';
import LoadingScreen from './components/ui/LoadingScreen';
import ScrollProgress from './components/ui/ScrollProgress';
import BackToTop from './components/ui/BackToTop';
import Navbar from './components/layout/Navbar';
import Footer from './components/layout/Footer';
import Home from './pages/Home';
import About from './pages/About';
import Skills from './pages/Skills';
import Projects from './pages/Projects';
import Contact from './pages/Contact';

function App() {
  const [loading, setLoading] = useState(true);

  return (
    <>
      {loading && <LoadingScreen onComplete={() => setLoading(false)} />}

      {!loading && (
        <div className="flex flex-col min-h-screen relative text-white selection:bg-brand-500/30 selection:text-brand-100">
          <ScrollProgress />

          {/* Global ambient background */}
          <div className="fixed inset-0 z-[-1] overflow-hidden pointer-events-none">
            <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-brand-600/20 blur-[120px] rounded-full animate-blob" />
            <div className="absolute top-[20%] right-[-10%] w-[50%] h-[50%] bg-accent-600/10 blur-[150px] rounded-full animate-blob" style={{ animationDelay: '2s' }} />
            <div className="absolute bottom-[-20%] left-[20%] w-[60%] h-[60%] bg-brand-900/40 blur-[150px] rounded-full animate-blob" style={{ animationDelay: '4s' }} />
            {/* Noise texture */}
            <div className="absolute inset-0 opacity-[0.03]" style={{
              backgroundImage: 'url("data:image/svg+xml,%3Csvg viewBox=%220 0 200 200%22 xmlns=%22http://www.w3.org/2000/svg%22%3E%3Cfilter id=%22noiseFilter%22%3E%3CfeTurbulence type=%22fractalNoise%22 baseFrequency=%220.65%22 numOctaves=%223%22 stitchTiles=%22stitch%22/%3E%3C/filter%3E%3Crect width=%22100%25%22 height=%22100%25%22 filter=%22url(%23noiseFilter)%22/%3E%3C/svg%3E")',
              backgroundRepeat: 'repeat',
            }} />
          </div>

          <Navbar />

          <main className="flex-grow w-full">
            {/* HOME */}
            <section id="home" className="min-h-screen flex items-center max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-28 pb-16">
              <Home />
            </section>

            <div className="section-divider mx-4 sm:mx-8 lg:mx-16" />

            {/* ABOUT */}
            <section id="about" className="py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <About />
            </section>

            <div className="section-divider mx-4 sm:mx-8 lg:mx-16" />

            {/* SKILLS */}
            <section id="skills" className="py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <Skills />
            </section>

            <div className="section-divider mx-4 sm:mx-8 lg:mx-16" />

            {/* PROJECTS */}
            <section id="projects" className="py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <Projects />
            </section>

            <div className="section-divider mx-4 sm:mx-8 lg:mx-16" />

            {/* CONTACT */}
            <section id="contact" className="py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <Contact />
            </section>
          </main>

          <Footer />
          <BackToTop />
        </div>
      )}
    </>
  );
}

export default App;
