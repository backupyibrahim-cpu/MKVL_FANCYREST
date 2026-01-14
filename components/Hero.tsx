
import React from 'react';

const Hero: React.FC = () => {
  return (
    <div className="relative overflow-hidden bg-slate-950 pt-16 pb-32 lg:pt-32 lg:pb-48">
      <div className="absolute inset-0 z-0">
        <img 
          src="https://images.unsplash.com/photo-1517836357463-d25dfeac3438?auto=format&fit=crop&q=80&w=2000" 
          alt="Athlete working out" 
          className="w-full h-full object-cover opacity-30"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/60 to-transparent"></div>
      </div>
      
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <div className="inline-flex items-center px-3 py-1 rounded-full bg-orange-600/20 border border-orange-500/30 text-orange-400 text-xs font-bold tracking-wider uppercase mb-8">
          🔥 Join 50,000+ Performance Seekers
        </div>
        <h1 className="text-5xl md:text-8xl font-display font-bold text-white mb-6 leading-none">
          FUEL YOUR <span className="text-orange-500 italic">LIMITLESS</span> PERFORMANCE
        </h1>
        <p className="max-w-2xl mx-auto text-lg md:text-xl text-slate-300 mb-10 leading-relaxed">
          Clean protein. Ridiculous flavor. Zero compromises. Engineered for those who demand more from their nutrition.
        </p>
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <a href="#products" className="w-full sm:w-auto px-10 py-4 bg-orange-600 text-white rounded-full text-lg font-extrabold hover:bg-orange-500 transition-all transform hover:scale-105 shadow-xl shadow-orange-900/20">
            SHOP THE DROP
          </a>
          <a href="#ai-finder" className="w-full sm:w-auto px-10 py-4 bg-transparent border-2 border-white/20 text-white rounded-full text-lg font-bold hover:bg-white/10 transition">
            TAKE THE QUIZ
          </a>
        </div>
        
        <div className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-8">
          {[
            { label: 'High Protein', value: '20g+' },
            { label: 'Low Sugar', value: '< 2g' },
            { label: 'Plant Based', value: 'Available' },
            { label: 'Bioavailable', value: '100%' }
          ].map((stat) => (
            <div key={stat.label} className="flex flex-col">
              <span className="text-orange-500 font-display text-4xl font-bold">{stat.value}</span>
              <span className="text-slate-400 text-sm font-semibold uppercase tracking-widest">{stat.label}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Hero;
