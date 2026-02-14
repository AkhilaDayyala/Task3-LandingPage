
import React from 'react';

const projects = [
  { title: 'Aurora Dashboard', category: 'SaaS Design', img: 'https://picsum.photos/800/600?random=10' },
  { title: 'Velvet E-commerce', category: 'Fashion Brand', img: 'https://picsum.photos/800/600?random=11' },
  { title: 'CryptoPulse App', category: 'FinTech', img: 'https://picsum.photos/800/600?random=12' },
  { title: 'Zenith Branding', category: 'Visual Identity', img: 'https://picsum.photos/800/600?random=13' },
  { title: 'Pulse Wearables', category: 'Industrial Design', img: 'https://picsum.photos/800/600?random=14' },
  { title: 'Horizon Travel', category: 'Experience', img: 'https://picsum.photos/800/600?random=15' },
];

const Portfolio: React.FC = () => {
  return (
    <div className="max-w-7xl mx-auto">
      <div className="mb-16">
        <h2 className="text-4xl md:text-5xl font-display font-bold mb-6">Our Selected <span className="text-indigo-400">Works</span></h2>
        <div className="flex flex-wrap gap-4">
          {['All Projects', 'UI/UX', 'Branding', 'Web Dev'].map((cat, i) => (
            <button 
              key={cat} 
              className={`px-6 py-2 rounded-full text-sm font-semibold border transition-all ${i === 0 ? 'bg-indigo-600 border-indigo-600 text-white' : 'border-slate-800 text-slate-400 hover:border-slate-700'}`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
        {projects.map((project, idx) => (
          <div key={idx} className="group cursor-pointer">
            <div className="relative overflow-hidden rounded-3xl aspect-[4/3] bg-slate-900 border border-slate-800">
              <img 
                src={project.img} 
                alt={project.title} 
                className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-700 scale-100 group-hover:scale-110" 
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-8">
                <span className="text-indigo-400 text-xs font-bold uppercase tracking-widest mb-2">{project.category}</span>
                <h3 className="text-2xl font-display font-bold text-white">{project.title}</h3>
              </div>
            </div>
          </div>
        ))}
      </div>
      
      <div className="mt-16 text-center">
        <button className="inline-flex items-center space-x-3 text-slate-300 hover:text-indigo-400 font-bold transition-colors">
          <span>Explore All Case Studies</span>
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
          </svg>
        </button>
      </div>
    </div>
  );
};

export default Portfolio;
