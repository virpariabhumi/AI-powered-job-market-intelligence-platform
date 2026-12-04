import React from 'react';
import { 
  X, 
  HelpCircle, 
  Compass, 
  AlertTriangle, 
  Network, 
  Layers, 
  Check, 
  Lightbulb,
  Sparkles
} from 'lucide-react';

export default function HelpModal({ isOpen, onClose }) {
  const [activeFaq, setActiveFaq] = React.useState(null);

  if (!isOpen) return null;

  const guides = [
    {
      step: '01',
      title: 'Choose Target Role',
      desc: 'Select a target tech domain (e.g., AI/Data Science, Full Stack, Cloud). The dashboard dynamically reconfigures live market stats for that role.',
      icon: Compass,
      color: 'text-sky-400',
      bg: 'bg-sky-500/10'
    },
    {
      step: '02',
      title: 'Watch Market Saturation',
      desc: 'Review the Saturation Warning badge. It warns you if a skill is overcrowded so you focus on high-demand, low-competition technologies.',
      icon: AlertTriangle,
      color: 'text-amber-400',
      bg: 'bg-amber-500/10'
    },
    {
      step: '03',
      title: 'Explore Skill Graph',
      desc: 'Use the interactive graph to see what skills industry recruiters expect together (e.g., React + TypeScript + Next.js).',
      icon: Network,
      color: 'text-purple-400',
      bg: 'bg-purple-500/10'
    },
    {
      step: '04',
      title: 'Generate Gap-to-Projects',
      desc: 'Missing a skill? Generate tailor-made portfolio project blueprints with step-by-step milestones to demonstrate competence to recruiters.',
      icon: Layers,
      color: 'text-emerald-400',
      bg: 'bg-emerald-500/10'
    },
  ];

  const faqs = [
    {
      q: 'Where does the job market data come from?',
      a: 'SkillOrbit analyzes real-world job posting trends, specifically filtered and preprocessed for the Indian and global tech ecosystem using NLP extraction algorithms.'
    },
    {
      q: 'What is a "Market Saturation Warning"?',
      a: 'It tells you when too many candidates possess a skill relative to open job postings. This prevents you from wasting months learning flooded technologies.'
    },
    {
      q: 'How does Gap-to-Project help me get hired?',
      a: 'Recruiters value practical GitHub projects over passive certificates. Our generator gives you unique real-world projects that showcase your newly acquired skills.'
    }
  ];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm animate-in fade-in duration-200">
      <div className="relative w-full max-w-2xl bg-slate-900 border border-slate-800 rounded-2xl shadow-2xl overflow-hidden flex flex-col max-h-[90vh]">
        
        {/* Modal Header */}
        <div className="px-6 py-5 border-b border-slate-800 flex items-center justify-between bg-slate-950/60">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-sky-500/15 border border-sky-500/30 flex items-center justify-center text-sky-400">
              <Sparkles className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-base font-bold text-white">SkillOrbit Interactive Guide</h3>
              <p className="text-xs text-slate-400">Never get lost — everything you need to navigate the platform.</p>
            </div>
          </div>
          <button 
            onClick={onClose}
            className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Scrollable Content */}
        <div className="p-6 overflow-y-auto space-y-6 text-sm">
          
          {/* Quick Walkthrough Steps */}
          <div>
            <h4 className="text-xs font-semibold uppercase tracking-wider text-slate-400 mb-3 flex items-center gap-2">
              <Lightbulb className="w-3.5 h-3.5 text-amber-400" />
              Quick 4-Step Workflow
            </h4>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {guides.map((g) => {
                const Icon = g.icon;
                return (
                  <div key={g.step} className="p-4 rounded-xl bg-slate-950/60 border border-slate-800/80 hover:border-slate-700 transition-colors">
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-slate-800 text-slate-400 font-bold">
                        STEP {g.step}
                      </span>
                      <div className={`p-1.5 rounded-lg ${g.bg} ${g.color}`}>
                        <Icon className="w-4 h-4" />
                      </div>
                    </div>
                    <h5 className="font-semibold text-white text-xs mb-1">{g.title}</h5>
                    <p className="text-[11px] text-slate-400 leading-relaxed">{g.desc}</p>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Quick FAQ / Trouble Resolver */}
          <div>
            <h4 className="text-xs font-semibold uppercase tracking-wider text-slate-400 mb-3 flex items-center gap-2">
              <HelpCircle className="w-3.5 h-3.5 text-sky-400" />
              Frequently Asked Questions
            </h4>
            <div className="space-y-2">
              {faqs.map((faq, i) => (
                <div key={i} className="rounded-xl border border-slate-800 bg-slate-950/40 overflow-hidden">
                  <button
                    onClick={() => setActiveFaq(activeFaq === i ? null : i)}
                    className="w-full px-4 py-3 text-left font-medium text-xs text-slate-200 hover:text-white flex items-center justify-between"
                  >
                    <span>{faq.q}</span>
                    <span className="text-slate-500 font-bold">{activeFaq === i ? '−' : '+'}</span>
                  </button>
                  {activeFaq === i && (
                    <div className="px-4 pb-3 text-xs text-slate-400 leading-relaxed border-t border-slate-800/60 pt-2 bg-slate-900/30">
                      {faq.a}
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Modal Footer */}
        <div className="px-6 py-4 border-t border-slate-800 bg-slate-950/60 flex items-center justify-between">
          <span className="text-xs text-slate-400">Need more help? Chat with your AI mentor anytime.</span>
          <button
            onClick={onClose}
            className="flex items-center gap-2 px-4 py-2 rounded-xl bg-gradient-to-r from-sky-500 to-blue-600 hover:from-sky-400 hover:to-blue-500 text-white font-semibold text-xs transition-all shadow-lg shadow-sky-500/20"
          >
            <Check className="w-3.5 h-3.5" />
            Got it, Let's Explore!
          </button>
        </div>

      </div>
    </div>
  );
}
