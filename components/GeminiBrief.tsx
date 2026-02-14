
import React, { useState } from 'react';
import { generateCreativeBrief } from '../services/geminiService';
import { BriefResponse } from '../types';

const GeminiBrief: React.FC = () => {
  const [name, setName] = useState('');
  const [desc, setDesc] = useState('');
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<BriefResponse | null>(null);
  const [error, setError] = useState('');

  const handleGenerate = async () => {
    if (!name || !desc) {
      setError('Please fill in both fields.');
      return;
    }
    setError('');
    setLoading(true);
    try {
      const data = await generateCreativeBrief(name, desc);
      setResult(data);
    } catch (err) {
      setError('Failed to reach the Nexus Mind. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="grid lg:grid-cols-2 gap-12 bg-slate-900 rounded-[2.5rem] p-8 md:p-12 border border-slate-800 shadow-xl overflow-hidden relative">
      <div className="absolute top-0 right-0 w-64 h-64 bg-indigo-600/10 blur-[100px] -z-10"></div>
      
      <div className="space-y-8">
        <div>
          <h3 className="text-2xl font-display font-bold mb-4">Brief the AI Strategist</h3>
          <p className="text-slate-400">Describe your project and let Gemini help you define its core identity.</p>
        </div>

        <div className="space-y-4">
          <div>
            <label className="block text-sm font-semibold text-slate-400 mb-2">Project Name</label>
            <input 
              type="text" 
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="e.g. EcoSphere, Nebula Pay..."
              className="w-full bg-slate-800 border border-slate-700 rounded-2xl px-6 py-4 text-white focus:outline-none focus:border-indigo-500 transition-colors"
            />
          </div>
          <div>
            <label className="block text-sm font-semibold text-slate-400 mb-2">What's it about?</label>
            <textarea 
              rows={4}
              value={desc}
              onChange={(e) => setDesc(e.target.value)}
              placeholder="Describe your vision, target audience, and goals..."
              className="w-full bg-slate-800 border border-slate-700 rounded-2xl px-6 py-4 text-white focus:outline-none focus:border-indigo-500 transition-colors"
            />
          </div>
          
          {error && <p className="text-red-400 text-sm font-medium">{error}</p>}
          
          <button 
            onClick={handleGenerate}
            disabled={loading}
            className={`w-full py-4 rounded-2xl font-bold transition-all flex items-center justify-center space-x-3 ${loading ? 'bg-slate-800 text-slate-500 cursor-not-allowed' : 'bg-indigo-600 hover:bg-indigo-500 text-white shadow-lg shadow-indigo-600/20'}`}
          >
            {loading ? (
              <>
                <div className="w-5 h-5 border-2 border-indigo-500 border-t-transparent rounded-full animate-spin"></div>
                <span>Thinking...</span>
              </>
            ) : (
              <>
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                </svg>
                <span>Generate Strategy</span>
              </>
            )}
          </button>
        </div>
      </div>

      <div className="relative">
        {result ? (
          <div className="h-full animate-in fade-in zoom-in duration-500 space-y-8">
            <div className="bg-slate-800/50 rounded-3xl p-8 border border-slate-700">
              <span className="text-indigo-400 text-xs font-bold uppercase tracking-widest mb-2 block">Proposed Tagline</span>
              <p className="text-3xl font-display font-bold text-white italic">"{result.tagline}"</p>
            </div>
            
            <div>
              <span className="text-slate-500 text-xs font-bold uppercase tracking-widest mb-4 block">Strategic Vision</span>
              <p className="text-slate-300 leading-relaxed">{result.strategy}</p>
            </div>

            <div className="flex flex-wrap gap-3">
              {result.keywords.map(kw => (
                <span key={kw} className="px-4 py-2 bg-slate-800 rounded-full text-xs font-semibold text-slate-300 border border-slate-700">
                  {kw}
                </span>
              ))}
            </div>

            <div>
              <span className="text-slate-500 text-xs font-bold uppercase tracking-widest mb-4 block">Visual DNA</span>
              <div className="flex space-x-3">
                {result.colorPalette.map(color => (
                  <div key={color} className="group relative">
                    <div 
                      className="w-12 h-12 rounded-xl border border-slate-700 shadow-inner" 
                      style={{ backgroundColor: color }}
                    />
                    <span className="absolute -bottom-6 left-1/2 -translate-x-1/2 text-[10px] opacity-0 group-hover:opacity-100 transition-opacity font-mono text-slate-500">
                      {color}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        ) : (
          <div className="h-full flex flex-col items-center justify-center text-center p-12 border-2 border-dashed border-slate-800 rounded-3xl">
            <div className="w-20 h-20 bg-slate-800 rounded-3xl flex items-center justify-center mb-6 text-slate-600">
              <svg className="w-10 h-10" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
              </svg>
            </div>
            <h4 className="text-xl font-display font-semibold text-slate-400">Waiting for input</h4>
            <p className="text-sm text-slate-500 mt-2 max-w-[200px]">Fill in the brief to see the creative magic unfold.</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default GeminiBrief;
