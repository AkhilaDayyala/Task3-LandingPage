
import React from 'react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-slate-950 border-t border-slate-900 py-20">
      <div className="max-w-7xl mx-auto px-6 md:px-12 grid grid-cols-1 md:grid-cols-4 gap-12">
        <div className="md:col-span-2 space-y-6">
          <div className="flex items-center space-x-2">
            <div className="w-8 h-8 bg-indigo-600 rounded-lg flex items-center justify-center">
              <span className="font-display font-bold text-white">N</span>
            </div>
            <span className="text-2xl font-display font-bold tracking-tight">NEXUS</span>
          </div>
          <p className="text-slate-500 max-w-sm leading-relaxed">
            A specialized design and development studio pushing the boundaries of what's possible in the digital age.
          </p>
          <div className="flex space-x-4">
            {['Twitter', 'Instagram', 'LinkedIn', 'Dribbble'].map((social) => (
              <a key={social} href="#" className="w-10 h-10 rounded-full bg-slate-900 border border-slate-800 flex items-center justify-center text-slate-400 hover:text-white hover:border-indigo-500 transition-all">
                <span className="sr-only">{social}</span>
                <div className="w-5 h-5 bg-slate-600 rounded-sm"></div>
              </a>
            ))}
          </div>
        </div>

        <div>
          <h4 className="font-display font-bold text-white mb-6">Quick Links</h4>
          <ul className="space-y-4 text-slate-500 text-sm">
            <li><a href="#services" className="hover:text-indigo-400 transition-colors">Services</a></li>
            <li><a href="#portfolio" className="hover:text-indigo-400 transition-colors">Case Studies</a></li>
            <li><a href="#ai-lab" className="hover:text-indigo-400 transition-colors">AI Lab</a></li>
            <li><a href="#" className="hover:text-indigo-400 transition-colors">Careers</a></li>
          </ul>
        </div>

        <div>
          <h4 className="font-display font-bold text-white mb-6">Newsletter</h4>
          <p className="text-slate-500 text-sm mb-4">Get creative insights and studio news delivered monthly.</p>
          <div className="flex bg-slate-900 border border-slate-800 rounded-xl p-1">
            <input 
              type="email" 
              placeholder="Your email" 
              className="bg-transparent border-none px-4 py-2 text-sm focus:outline-none w-full"
            />
            <button className="bg-white text-slate-950 px-4 py-2 rounded-lg font-bold text-xs hover:bg-slate-200 transition-all">
              Join
            </button>
          </div>
        </div>
      </div>
      
      <div className="max-w-7xl mx-auto px-6 md:px-12 mt-20 pt-8 border-t border-slate-900 flex flex-col md:flex-row justify-between items-center text-slate-600 text-xs">
        <p>© 2024 Nexus Creative Studio. All rights reserved.</p>
        <div className="flex space-x-6 mt-4 md:mt-0">
          <a href="#" className="hover:text-slate-400 transition-colors">Privacy Policy</a>
          <a href="#" className="hover:text-slate-400 transition-colors">Terms of Service</a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
