
import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Services from './components/Services';
import Portfolio from './components/Portfolio';
import GeminiBrief from './components/GeminiBrief';
import Footer from './components/Footer';

const App: React.FC = () => {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="min-h-screen bg-slate-950 selection:bg-indigo-500/30">
      <Navbar scrolled={scrolled} />
      
      <main>
        <section id="home">
          <Hero />
        </section>

        <section id="services" className="py-24 px-6 md:px-12 bg-slate-900/50">
          <Services />
        </section>

        <section id="portfolio" className="py-24 px-6 md:px-12">
          <Portfolio />
        </section>

        <section id="ai-lab" className="py-24 px-6 md:px-12 bg-indigo-950/20">
          <div className="max-w-7xl mx-auto">
            <div className="text-center mb-16">
              <span className="inline-block px-4 py-1.5 mb-4 text-xs font-bold tracking-widest text-indigo-400 uppercase bg-indigo-500/10 rounded-full border border-indigo-500/20">
                Nexus AI Labs
              </span>
              <h2 className="text-4xl md:text-5xl font-display font-bold mb-6">
                Brand Strategy <span className="text-indigo-500">Accelerator</span>
              </h2>
              <p className="text-slate-400 max-w-2xl mx-auto text-lg">
                Harness the power of Gemini to instantly generate project taglines, strategies, and color palettes.
              </p>
            </div>
            <GeminiBrief />
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
};

export default App;
