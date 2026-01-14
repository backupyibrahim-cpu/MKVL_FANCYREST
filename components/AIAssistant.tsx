
import React, { useState } from 'react';
import { getSmartRecommendation } from '../services/geminiService';
import { RecommendationRequest, RecommendationResponse, Product } from '../types';
import { PRODUCTS } from '../constants';

interface AIAssistantProps {
  onAddRecommended: (product: Product) => void;
}

const AIAssistant: React.FC<AIAssistantProps> = ({ onAddRecommended }) => {
  const [loading, setLoading] = useState(false);
  const [step, setStep] = useState<'intro' | 'quiz' | 'result'>('intro');
  const [form, setForm] = useState<RecommendationRequest>({ goal: 'muscle', flavorProfile: 'chocolate' });
  const [result, setResult] = useState<RecommendationResponse | null>(null);

  const handleStart = () => setStep('quiz');

  const handleSubmit = async () => {
    setLoading(true);
    const recommendation = await getSmartRecommendation(form);
    setResult(recommendation);
    setLoading(false);
    setStep('result');
  };

  const recommendedProduct = result ? PRODUCTS.find(p => p.id === result.recommendedId) : null;

  return (
    <section id="ai-finder" className="py-24 bg-orange-50 border-y border-orange-100">
      <div className="max-w-4xl mx-auto px-4 text-center">
        {step === 'intro' && (
          <div className="space-y-6">
            <div className="inline-block px-4 py-1 rounded-full bg-white border border-orange-200 text-orange-600 text-xs font-bold uppercase tracking-widest">
              AI Powered Discovery
            </div>
            <h2 className="text-4xl md:text-5xl font-display font-bold text-slate-900">
              CANT DECIDE? FIND YOUR <span className="text-orange-600">PERFECT MATCH</span>
            </h2>
            <p className="text-lg text-slate-600 max-w-2xl mx-auto">
              Tell our AI about your fitness goals and taste preferences, and we'll engineer the perfect protein strategy for you.
            </p>
            <button 
              onClick={handleStart}
              className="mt-8 px-12 py-4 bg-orange-600 text-white rounded-full font-bold shadow-xl shadow-orange-200 hover:bg-orange-700 transition transform hover:-translate-y-1"
            >
              Start AI Bar Finder
            </button>
          </div>
        )}

        {step === 'quiz' && (
          <div className="bg-white p-8 rounded-3xl shadow-xl text-left border border-slate-100">
            <h3 className="text-2xl font-bold mb-8 text-slate-900">Customize Your Performance</h3>
            
            <div className="space-y-8">
              <div>
                <label className="block text-sm font-bold text-slate-500 uppercase tracking-widest mb-4">What's your main goal?</label>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                  {(['muscle', 'weight-loss', 'energy', 'recovery'] as const).map((g) => (
                    <button
                      key={g}
                      onClick={() => setForm({ ...form, goal: g })}
                      className={`px-4 py-3 rounded-xl border-2 text-sm font-bold transition-all ${
                        form.goal === g ? 'border-orange-600 bg-orange-50 text-orange-600' : 'border-slate-100 text-slate-500 hover:border-slate-200'
                      }`}
                    >
                      {g.replace('-', ' ').toUpperCase()}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="block text-sm font-bold text-slate-500 uppercase tracking-widest mb-4">Preferred flavor profile?</label>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                  {(['sweet', 'salty', 'fruity', 'chocolate'] as const).map((f) => (
                    <button
                      key={f}
                      onClick={() => setForm({ ...form, flavorProfile: f })}
                      className={`px-4 py-3 rounded-xl border-2 text-sm font-bold transition-all ${
                        form.flavorProfile === f ? 'border-orange-600 bg-orange-50 text-orange-600' : 'border-slate-100 text-slate-500 hover:border-slate-200'
                      }`}
                    >
                      {f.toUpperCase()}
                    </button>
                  ))}
                </div>
              </div>

              <button 
                onClick={handleSubmit}
                disabled={loading}
                className="w-full py-4 bg-slate-900 text-white rounded-xl font-bold hover:bg-orange-600 transition disabled:opacity-50 flex items-center justify-center gap-2"
              >
                {loading ? (
                  <>
                    <svg className="animate-spin h-5 w-5 text-white" viewBox="0 0 24 24">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                    </svg>
                    Analyzing Your Macros...
                  </>
                ) : 'Get My Match'}
              </button>
            </div>
          </div>
        )}

        {step === 'result' && result && recommendedProduct && (
          <div className="bg-white rounded-3xl shadow-2xl overflow-hidden border border-orange-200 transform animate-in fade-in zoom-in duration-500">
            <div className="md:flex">
              <div className="md:w-1/2 bg-slate-50 p-8 flex items-center justify-center">
                <img 
                  src={recommendedProduct.image} 
                  alt={recommendedProduct.name} 
                  className="w-full max-w-xs rounded-2xl shadow-xl transform rotate-3"
                />
              </div>
              <div className="md:w-1/2 p-8 text-left">
                <div className="text-orange-600 font-bold text-sm uppercase tracking-widest mb-2">Our Recommendation:</div>
                <h3 className="text-3xl font-bold text-slate-900 mb-4">{recommendedProduct.name}</h3>
                <p className="text-slate-600 mb-6 italic leading-relaxed">
                  "{result.reason}"
                </p>
                
                <div className="mb-8">
                  <h4 className="text-xs font-black text-slate-400 uppercase tracking-tighter mb-4">Personalized Tips</h4>
                  <ul className="space-y-2">
                    {result.tips.map((tip, i) => (
                      <li key={i} className="flex items-center gap-2 text-sm text-slate-700">
                        <span className="w-1.5 h-1.5 rounded-full bg-orange-500"></span>
                        {tip}
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="flex gap-4">
                  <button 
                    onClick={() => onAddRecommended(recommendedProduct)}
                    className="flex-1 py-4 bg-orange-600 text-white rounded-xl font-bold hover:bg-orange-700 shadow-lg shadow-orange-100 transition"
                  >
                    Add to Cart
                  </button>
                  <button 
                    onClick={() => setStep('quiz')}
                    className="px-6 py-4 border-2 border-slate-100 text-slate-500 rounded-xl font-bold hover:bg-slate-50 transition"
                  >
                    Reset
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
};

export default AIAssistant;
