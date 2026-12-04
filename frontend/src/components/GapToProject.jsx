import React, { useState } from 'react';
import { 
  Layers, 
  Sparkles, 
  Clock, 
  Copy, 
  Check 
} from 'lucide-react';
import { ROLE_DETAILS } from '../data/mockData';

export default function GapToProject({ selectedRole }) {
  const roleData = ROLE_DETAILS[selectedRole] || ROLE_DETAILS.ds_ai;
  const projects = roleData.projectBlueprints || [];

  const [copiedId, setCopiedId] = useState(null);
  const [completedTasks, setCompletedTasks] = useState({});

  const toggleTask = (projId, taskIdx) => {
    const key = `${projId}-${taskIdx}`;
    setCompletedTasks((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  const copyBlueprint = (proj) => {
    const text = `Project: ${proj.title}\nTargeted Gap: ${proj.targetedGap}\nStack: ${proj.tags.join(', ')}\nMilestones:\n${proj.deliverables.map(d => `- [ ] ${d}`).join('\n')}`;
    navigator.clipboard.writeText(text);
    setCopiedId(proj.id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  // Cycling badge colors across the blue & purple palette
  const tagColorStyles = [
    'bg-blue-500/10 text-brand-blue dark:text-brand-sky border-blue-500/20',
    'bg-indigo-500/10 text-brand-indigo dark:text-brand-violet border-indigo-500/20',
    'bg-purple-500/10 text-brand-purple dark:text-purple-300 border-purple-500/20',
    'bg-cyan-500/10 text-cyan-600 dark:text-cyan-400 border-cyan-500/20',
  ];

  return (
    <div className="space-y-6 animate-in fade-in duration-300">
      
      {/* Header */}
      <div className="p-6 sm:p-8 rounded-3xl bg-white dark:bg-navy-900 border border-surface-border dark:border-navy-800 flex flex-col md:flex-row items-start md:items-center justify-between gap-6 shadow-xl transition-colors duration-200">
        <div>
          <div className="flex items-center gap-2 text-brand-indigo dark:text-brand-violet text-xs font-bold uppercase tracking-wider mb-2">
            <Layers className="w-4 h-4" />
            Unique Feature #1
          </div>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white tracking-tight">
            Gap-to-Project Generator
          </h2>
          <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 mt-1 max-w-xl">
            Generic courses don't prove competence — GitHub code does. We map your identified skill gaps directly into production-grade project blueprints with step-by-step milestone checklists.
          </p>
        </div>

        <div className="flex items-center gap-2 p-3.5 rounded-2xl bg-indigo-500/10 border border-indigo-500/20 text-xs text-brand-indigo dark:text-brand-violet font-medium">
          <Sparkles className="w-4 h-4 shrink-0 text-brand-indigo dark:text-brand-violet" />
          <span>Automated portfolio specifications for {roleData.title}</span>
        </div>
      </div>

      {/* Projects List */}
      <div className="grid grid-cols-1 gap-6">
        {projects.map((proj) => (
          <div
            key={proj.id}
            className="p-6 sm:p-8 rounded-3xl bg-white dark:bg-navy-900 border border-surface-border dark:border-navy-800 hover:border-brand-blue/50 dark:hover:border-navy-700 transition-all duration-300 shadow-xl"
          >
            {/* Top Info Bar */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-surface-border dark:border-navy-800 pb-5 mb-5">
              <div>
                <div className="flex items-center gap-2 mb-2">
                  <span className="px-2.5 py-0.5 rounded-md text-[11px] font-bold bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border border-emerald-500/25">
                    Bridges: {proj.targetedGap}
                  </span>
                  <span className="flex items-center gap-1 text-[11px] text-slate-500 dark:text-slate-400">
                    <Clock className="w-3 h-3 text-slate-400" />
                    {proj.timeline}
                  </span>
                  <span className="text-[11px] text-slate-400 dark:text-slate-500">•</span>
                  <span className="text-[11px] text-brand-blue dark:text-brand-violet font-semibold">{proj.difficulty}</span>
                </div>
                <h3 className="text-xl sm:text-2xl font-bold text-slate-900 dark:text-white tracking-tight">{proj.title}</h3>
              </div>

              {/* Action Buttons */}
              <div className="flex items-center gap-2">
                <button
                  onClick={() => copyBlueprint(proj)}
                  className="flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-surface-subtle dark:bg-navy-850 hover:bg-slate-200/80 dark:hover:bg-navy-800 text-xs font-semibold text-slate-700 dark:text-slate-200 transition-colors border border-surface-border dark:border-navy-700"
                >
                  {copiedId === proj.id ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-emerald-500" />
                      <span className="text-emerald-600 dark:text-emerald-400 font-bold">Copied!</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5 text-slate-400 dark:text-slate-400" />
                      <span>Copy Blueprint</span>
                    </>
                  )}
                </button>
              </div>
            </div>

            {/* Description */}
            <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed mb-6">
              {proj.description}
            </p>

            {/* Tech Stack Tags */}
            <div className="mb-6">
              <span className="text-[11px] font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider block mb-2.5">
                Required Tech Stack:
              </span>
              <div className="flex flex-wrap gap-2">
                {proj.tags.map((tag, idx) => {
                  const styleClass = tagColorStyles[idx % tagColorStyles.length];
                  return (
                    <span
                      key={idx}
                      className={`px-3 py-1 rounded-xl border text-xs font-mono font-medium ${styleClass}`}
                    >
                      #{tag}
                    </span>
                  );
                })}
              </div>
            </div>

            {/* Deliverables Checklist with interactive tracking */}
            <div className="p-5 rounded-2xl bg-surface-subtle dark:bg-navy-950 border border-surface-border dark:border-navy-800">
              <span className="text-xs font-bold text-slate-900 dark:text-slate-200 block mb-3">
                Key Milestone Deliverables (Click to check off as you build):
              </span>
              <div className="space-y-3">
                {proj.deliverables.map((item, idx) => {
                  const key = `${proj.id}-${idx}`;
                  const isChecked = !!completedTasks[key];
                  return (
                    <div
                      key={idx}
                      onClick={() => toggleTask(proj.id, idx)}
                      className="flex items-center gap-3 cursor-pointer select-none group"
                    >
                      <div
                        className={`w-4 h-4 rounded-md border flex items-center justify-center transition-colors ${
                          isChecked 
                            ? 'bg-gradient-to-r from-brand-blue to-brand-purple border-transparent text-white' 
                            : 'border-slate-300 dark:border-navy-700 bg-white dark:bg-navy-900 group-hover:border-brand-blue'
                        }`}
                      >
                        {isChecked && <Check className="w-3 h-3 stroke-[3]" />}
                      </div>
                      <span className={`text-xs ${isChecked ? 'line-through text-slate-400 dark:text-slate-500' : 'text-slate-700 dark:text-slate-300 font-medium'}`}>
                        {item}
                      </span>
                    </div>
                  );
                })}
              </div>
            </div>

          </div>
        ))}
      </div>

    </div>
  );
}
