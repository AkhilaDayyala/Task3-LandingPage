
import React from 'react';

const Hero: React.FC = () => {
  return (
    <div className="relative min-h-screen flex items-center overflow-hidden pt-20">
      {/* Background Decor */}
      <div className="absolute top-1/4 -left-20 w-96 h-96 bg-indigo-600/20 rounded-full blur-[120px] -z-10 animate-pulse"></div>
      <div className="absolute bottom-1/4 -right-20 w-96 h-96 bg-purple-600/20 rounded-full blur-[120px] -z-10 animate-pulse"></div>
      
      <div className="max-w-7xl mx-auto px-6 md:px-12 grid lg:grid-cols-2 gap-12 items-center">
        <div className="text-left">
          <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-slate-800/50 border border-slate-700 mb-8 animate-bounce">
            <span className="flex h-2 w-2 rounded-full bg-indigo-500"></span>
            <span className="text-xs font-semibold text-slate-300 uppercase tracking-wider">Available for new projects</span>
          </div>
          
          <h1 className="text-6xl md:text-8xl font-display font-extrabold leading-[1.1] mb-8">
            Digital <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 to-purple-400">Experiences</span> Reimagined.
          </h1>
          
          <p className="text-xl text-slate-400 mb-10 max-w-lg leading-relaxed">
            We bridge the gap between human creativity and technological excellence to build brands that matter.
          </p>
          
          <div className="flex flex-col sm:flex-row space-y-4 sm:space-y-0 sm:space-x-6">
            <a href="#portfolio" className="px-8 py-4 bg-white text-slate-950 rounded-full font-bold hover:bg-slate-200 transition-all text-center">
              View Our Work
            </a>
            <a href="#services" className="px-8 py-4 bg-transparent border border-slate-700 text-white rounded-full font-bold hover:bg-slate-800 transition-all text-center">
              Our Capabilities
            </a>
          </div>

          <div className="mt-16 flex items-center space-x-8 text-slate-500">
            <div>
              <p className="text-2xl font-bold text-slate-200">120+</p>
              <p className="text-xs uppercase tracking-widest">Projects Done</p>
            </div>
            <div className="w-px h-10 bg-slate-800"></div>
            <div>
              <p className="text-2xl font-bold text-slate-200">45+</p>
              <p className="text-xs uppercase tracking-widest">Awards Won</p>
            </div>
            <div className="w-px h-10 bg-slate-800"></div>
            <div>
              <p className="text-2xl font-bold text-slate-200">99%</p>
              <p className="text-xs uppercase tracking-widest">Happy Clients</p>
            </div>
          </div>
        </div>

        <div className="relative hidden lg:block">
          <div className="relative z-10 rounded-2xl overflow-hidden border border-slate-800 shadow-2xl">
            <img 
              src="https://picsum.photos/800/1000?random=1" 
              alt="Creative Design" 
              className="w-full h-auto object-cover transform hover:scale-105 transition-transform duration-700"
            />
          </div>
          <div className="absolute -top-6 -right-6 w-32 h-32 bg-indigo-600 rounded-full flex items-center justify-center -z-10 animate-spin-slow">
            <svg className="w-20 h-20 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364-6.364l-.707.707M6.343 17.657l-.707.707m12.728 0l-.707-.707M6.343 6.343l-.707-.707" />
            </svg>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Hero;
