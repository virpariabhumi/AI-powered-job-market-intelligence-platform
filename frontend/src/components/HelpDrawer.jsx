import React, { useState } from 'react';
import { 
  X, 
  Compass, 
  AlertTriangle, 
  Network, 
  Layers, 
  FileText, 
  Search, 
  LifeBuoy
} from 'lucide-react';

export default function HelpDrawer({ isOpen, onClose, activeTab, onSelectTab }) {
  const [searchQuery, setSearchQuery] = useState('');
  const [activeFaq, setActiveFaq] = useState(null);

  if (!isOpen) return null;

  // Context-aware guidance for whichever tab the user is currently on
  const tabGuidance = {
    overview: {
      title: 'Dashboard Overview Guidance',
      icon: Compass,
      color: 'text-brand-blue',
      tip: 'Use the Role Selector pills at the top to reconfigure all metrics. Click any of the 4 feature cards to jump directly to deep insights.',
    },
    saturation: {
      title: 'Market Saturation Guidance',
      icon: AlertTriangle,
      color: 'text-amber-500',
      tip: 'The saturation badge measures applicant volume vs. open postings. "High Competition" means the market has too many entry-level resumes. Look for "High Leverage" skills to gain an unfair advantage.',
    },
    skillgraph: {
      title: 'Demand-Weighted Skill Graph Guidance',
      icon: Network,
      color: 'text-brand-purple',
      tip: 'Click any node on the graph. The glowing connections show which skills employers demand together (e.g. Python + FastAPI). Larger nodes indicate higher overall market demand weight.',
    },
    projects: {
      title: 'Gap-to-Project Generator Guidance',
      icon: Layers,
      color: 'text-brand-indigo',
      tip: 'Instead of doing tutorial clones (like a generic ToDo list), build these tailored blueprints. Check off deliverables as you build on GitHub to impress technical interviewers.',
    },
    resume: {
      title: 'Resume Analyzer Guidance',
      icon: FileText,
      color: 'text-brand-violet',
      tip: 'Upload any standard PDF resume or click "Load Sample". The system benchmarks your extracted skills against live market data and points you to projects that solve your gaps.',
    }
  };

  const currentGuide = tabGuidance[activeTab] || tabGuidance.overview;
  const GuideIcon = currentGuide.icon;

  const faqs = [
    {
      q: 'How do I identify which skills I should learn next?',
      a: 'Go to the Market Saturation tab. Filter by "High Leverage". These technologies have high employer demand but fewer candidate applicants, giving you maximum leverage.'
    },
    {
      q: 'Can I test the Resume Analyzer without a real PDF?',
      a: 'Yes! Click "Load Sample Student Resume" inside the Resume tab to instantly test the full NLP match report, radar benchmarks, and project solutions.'
    },
    {
      q: 'How does the Demand-Weighted Skill Graph calculate edges?',
      a: 'The edge percentages reflect the statistical co-occurrence frequency of skills appearing in the same job requirements across our cleaned dataset.'
    },
    {
      q: 'Are the project blueprints ready for college portfolio submission?',
      a: 'Yes. Each blueprint includes an architecture breakdown, required libraries, and milestone deliverables suitable for 5th-semester project reviews.'
    }
  ];

  const filteredFaqs = faqs.filter(
    f => f.q.toLowerCase().includes(searchQuery.toLowerCase()) || f.a.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="fixed inset-0 z-50 overflow-hidden bg-black/60 backdrop-blur-sm animate-in fade-in duration-200">
      <div className="absolute inset-y-0 right-0 max-w-full flex pl-10">
        
        <div className="w-screen max-w-md bg-white dark:bg-navy-900 border-l border-surface-border dark:border-navy-800 shadow-2xl flex flex-col justify-between transition-colors duration-200">
          
          {/* Header */}
          <div className="p-6 border-b border-surface-border dark:border-navy-800 bg-surface-subtle dark:bg-navy-950/70 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-brand-blue to-brand-purple flex items-center justify-center text-white shadow-md shadow-indigo-500/20">
                <LifeBuoy className="w-5 h-5" />
              </div>
              <div>
                <h3 className="text-sm font-bold text-slate-900 dark:text-white">SkillOrbit Instant Assistant</h3>
                <p className="text-[11px] text-slate-500 dark:text-slate-400">Contextual help for your current view</p>
              </div>
            </div>

            <button
              onClick={onClose}
              className="p-1.5 rounded-lg text-slate-400 hover:text-slate-700 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-navy-800 transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Drawer Body */}
          <div className="p-6 overflow-y-auto space-y-6 flex-1 text-xs">
            
            {/* Live Context Card */}
            <div className="p-4 rounded-2xl bg-blue-50/60 dark:bg-navy-950/80 border border-blue-200/60 dark:border-navy-800">
              <div className="flex items-center gap-2 mb-2">
                <GuideIcon className={`w-4 h-4 ${currentGuide.color}`} />
                <span className="font-bold text-slate-900 dark:text-white text-xs">{currentGuide.title}</span>
              </div>
              <p className="text-slate-600 dark:text-slate-300 leading-relaxed text-[11px]">
                {currentGuide.tip}
              </p>
            </div>

            {/* Quick Feature Jump Navigation */}
            <div>
              <span className="text-[10px] font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 block mb-2">
                Direct Feature Navigation
              </span>
              <div className="grid grid-cols-2 gap-2">
                <button
                  onClick={() => { onSelectTab('saturation'); onClose(); }}
                  className="p-2.5 rounded-xl bg-surface-subtle dark:bg-navy-950 border border-surface-border dark:border-navy-800 hover:border-amber-400 text-left transition-colors flex items-center gap-2 shadow-sm"
                >
                  <AlertTriangle className="w-3.5 h-3.5 text-amber-500 shrink-0" />
                  <span className="text-[11px] text-slate-700 dark:text-slate-200 font-bold truncate">Saturation Radar</span>
                </button>
                <button
                  onClick={() => { onSelectTab('skillgraph'); onClose(); }}
                  className="p-2.5 rounded-xl bg-surface-subtle dark:bg-navy-950 border border-surface-border dark:border-navy-800 hover:border-brand-purple text-left transition-colors flex items-center gap-2 shadow-sm"
                >
                  <Network className="w-3.5 h-3.5 text-brand-purple shrink-0" />
                  <span className="text-[11px] text-slate-700 dark:text-slate-200 font-bold truncate">Skill Graph</span>
                </button>
                <button
                  onClick={() => { onSelectTab('projects'); onClose(); }}
                  className="p-2.5 rounded-xl bg-surface-subtle dark:bg-navy-950 border border-surface-border dark:border-navy-800 hover:border-brand-indigo text-left transition-colors flex items-center gap-2 shadow-sm"
                >
                  <Layers className="w-3.5 h-3.5 text-brand-indigo shrink-0" />
                  <span className="text-[11px] text-slate-700 dark:text-slate-200 font-bold truncate">Project Generator</span>
                </button>
                <button
                  onClick={() => { onSelectTab('resume'); onClose(); }}
                  className="p-2.5 rounded-xl bg-surface-subtle dark:bg-navy-950 border border-surface-border dark:border-navy-800 hover:border-brand-blue text-left transition-colors flex items-center gap-2 shadow-sm"
                >
                  <FileText className="w-3.5 h-3.5 text-brand-blue shrink-0" />
                  <span className="text-[11px] text-slate-700 dark:text-slate-200 font-bold truncate">Resume Audit</span>
                </button>
              </div>
            </div>

            {/* Search Help */}
            <div>
              <div className="relative mb-3">
                <Search className="w-3.5 h-3.5 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 dark:text-slate-500" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search questions or tips..."
                  className="w-full bg-slate-50 dark:bg-navy-950 border border-surface-border dark:border-navy-800 rounded-xl pl-9 pr-3 py-2 text-[11px] text-slate-900 dark:text-white placeholder-slate-400 dark:placeholder-slate-500 focus:outline-none focus:border-brand-blue shadow-sm"
                />
              </div>

              {/* FAQ Accordions */}
              <div className="space-y-2">
                {filteredFaqs.map((faq, idx) => (
                  <div key={idx} className="rounded-xl border border-surface-border dark:border-navy-800 bg-surface-subtle dark:bg-navy-950/60 overflow-hidden shadow-sm">
                    <button
                      onClick={() => setActiveFaq(activeFaq === idx ? null : idx)}
                      className="w-full p-3 text-left font-bold text-[11px] text-slate-800 dark:text-slate-200 hover:text-brand-blue flex items-center justify-between"
                    >
                      <span>{faq.q}</span>
                      <span className="text-brand-indigo font-black">{activeFaq === idx ? '−' : '+'}</span>
                    </button>
                    {activeFaq === idx && (
                      <div className="px-3 pb-3 pt-1 text-[11px] text-slate-600 dark:text-slate-300 leading-relaxed border-t border-surface-border dark:border-navy-800/80 bg-white/60 dark:bg-navy-900/40">
                        {faq.a}
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>

          </div>

          {/* Footer */}
          <div className="p-4 border-t border-surface-border dark:border-navy-800 bg-surface-subtle dark:bg-navy-950/70 flex items-center justify-between">
            <span className="text-[10px] text-slate-500 dark:text-slate-400">SkillOrbit • CHARUSAT 5th Sem</span>
            <button
              onClick={onClose}
              className="px-3.5 py-1.5 rounded-xl bg-gradient-to-r from-brand-blue to-brand-purple hover:opacity-95 text-white font-bold text-xs transition-opacity shadow-md shadow-indigo-500/20"
            >
              Resume Workspace
            </button>
          </div>

        </div>

      </div>
    </div>
  );
}
