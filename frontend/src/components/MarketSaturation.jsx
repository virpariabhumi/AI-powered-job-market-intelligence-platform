import React, { useState, useEffect } from 'react';
import { 
  AlertTriangle, 
  Search, 
  TrendingUp, 
  Info, 
  ArrowUpRight, 
  ShieldAlert 
} from 'lucide-react';
import { ROLE_DETAILS } from '../data/mockData';
import { fetchSaturation } from '../services/api';

const LEGACY_MAP = {
  'Data Scientist': 'ds_ai',
  'Full Stack Developer': 'fullstack',
  'DevOps / Cloud Engineer': 'cloud_devops',
};

export default function MarketSaturation({ selectedRole }) {
  const [searchTerm, setSearchTerm] = useState('');
  const [filter, setFilter] = useState('all'); // 'all', 'warning', 'opportunity'
  const [scope, setScope] = useState('role'); // 'role' | 'all'
  const [skills, setSkills] = useState([]);
  const [activeRoleTitle, setActiveRoleTitle] = useState(selectedRole);
  const [loadedKey, setLoadedKey] = useState('');

  const requestKey = `${selectedRole}::${scope}`;
  const isLoading = loadedKey !== requestKey;

  useEffect(() => {
    let isMounted = true;
    fetchSaturation(selectedRole, scope)
      .then((data) => {
        if (!isMounted) return;
        setSkills(data?.skills || []);
        setActiveRoleTitle(data?.role || selectedRole);
        setLoadedKey(requestKey);
      })
      .catch(() => {
        if (!isMounted) return;
        const fallbackKey = LEGACY_MAP[selectedRole] || selectedRole;
        const roleData = ROLE_DETAILS[fallbackKey] || ROLE_DETAILS.ds_ai;
        setSkills(roleData.topSkills || []);
        setActiveRoleTitle(roleData.title);
        setLoadedKey(requestKey);
      });

    return () => {
      isMounted = false;
    };
  }, [selectedRole, scope, requestKey]);

  const filteredSkills = skills.filter((item) => {
    const matchesSearch = item.name.toLowerCase().includes(searchTerm.toLowerCase());
    if (filter === 'all') return matchesSearch;
    return matchesSearch && item.status === filter;
  });

  return (
    <div className="space-y-6 animate-in fade-in duration-300">
      
      {/* Header Banner (Blue & Purple theme) */}
      <div className="p-6 sm:p-8 rounded-3xl bg-white dark:bg-navy-900 border border-surface-border dark:border-navy-800 flex flex-col md:flex-row items-start md:items-center justify-between gap-6 shadow-xl transition-colors duration-200">
        <div>
          <div className="flex items-center gap-2 text-brand-indigo dark:text-brand-violet text-xs font-bold uppercase tracking-wider mb-2">
            <ShieldAlert className="w-4 h-4" />
            Unique Feature #3
          </div>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white tracking-tight">
            Market Saturation Warning Radar
          </h2>
          <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 mt-1 max-w-xl">
            Detects candidate oversaturation for <strong className="text-slate-900 dark:text-white">{activeRoleTitle}</strong>. Avoid flooded technologies and prioritize high-leverage skills where qualified candidate supply is scarce.
          </p>
        </div>

        {/* Scope toggle + Informational Tooltip Pill */}
        <div className="flex flex-col sm:items-end gap-2">
          <div className="inline-flex bg-surface-subtle dark:bg-navy-950 p-1 rounded-xl border border-surface-border dark:border-navy-800">
            <button
              type="button"
              onClick={() => setScope('role')}
              className={`px-3 py-1 rounded-lg text-[11px] font-bold transition-all ${
                scope === 'role'
                  ? 'bg-gradient-to-r from-brand-blue to-brand-purple text-white shadow-sm'
                  : 'text-slate-600 dark:text-slate-400 hover:text-brand-blue dark:hover:text-white'
              }`}
            >
              Role Skills
            </button>
            <button
              type="button"
              onClick={() => setScope('all')}
              className={`px-3 py-1 rounded-lg text-[11px] font-bold transition-all ${
                scope === 'all'
                  ? 'bg-gradient-to-r from-brand-blue to-brand-purple text-white shadow-sm'
                  : 'text-slate-600 dark:text-slate-400 hover:text-brand-blue dark:hover:text-white'
              }`}
            >
              All Market Skills
            </button>
          </div>
          <div className="flex items-center gap-2 p-3 rounded-2xl bg-indigo-50 dark:bg-navy-850 border border-indigo-200/60 dark:border-navy-700 text-xs text-brand-indigo dark:text-brand-violet max-w-sm font-medium">
            <Info className="w-4 h-4 shrink-0 text-brand-indigo dark:text-brand-violet" />
            <span>Computed from demand prevalence and cross-role ubiquity across 12,187 Indian jobs.</span>
          </div>
        </div>
      </div>

      {/* Filter & Search Toolbar */}
      <div className="flex flex-col sm:flex-row items-center justify-between gap-3">
        {/* Search Bar */}
        <div className="relative w-full sm:w-80">
          <Search className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400 dark:text-slate-500" />
          <input
            type="text"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder="Search skill (e.g. Python, Docker)..."
            className="w-full bg-white dark:bg-navy-900 border border-surface-border dark:border-navy-800 rounded-xl pl-10 pr-4 py-2.5 text-xs text-slate-900 dark:text-white placeholder-slate-400 dark:placeholder-slate-500 focus:outline-none focus:border-brand-blue dark:focus:border-brand-purple transition-colors shadow-sm"
          />
        </div>

        {/* Filter Buttons */}
        <div className="flex items-center gap-2 w-full sm:w-auto">
          <button
            onClick={() => setFilter('all')}
            className={`flex-1 sm:flex-initial px-4 py-2 rounded-xl text-xs font-bold transition-all shadow-sm ${
              filter === 'all' 
                ? 'bg-gradient-to-r from-brand-blue to-brand-purple text-white shadow-md shadow-indigo-500/20' 
                : 'bg-white dark:bg-navy-900 text-slate-600 dark:text-slate-400 border border-surface-border dark:border-navy-800 hover:text-brand-blue dark:hover:text-white'
            }`}
          >
            All Skills ({skills.length})
          </button>
          <button
            onClick={() => setFilter('warning')}
            className={`flex-1 sm:flex-initial flex items-center justify-center gap-1.5 px-4 py-2 rounded-xl text-xs font-bold transition-all ${
              filter === 'warning' 
                ? 'bg-amber-500 text-white font-bold shadow-md shadow-amber-500/25' 
                : 'bg-white dark:bg-navy-900 text-amber-600 dark:text-amber-400 border border-surface-border dark:border-navy-800 hover:bg-amber-50/50 dark:hover:bg-navy-850'
            }`}
          >
            <AlertTriangle className="w-3.5 h-3.5" />
            <span>High Competition</span>
          </button>
          <button
            onClick={() => setFilter('opportunity')}
            className={`flex-1 sm:flex-initial flex items-center justify-center gap-1.5 px-4 py-2 rounded-xl text-xs font-bold transition-all ${
              filter === 'opportunity' 
                ? 'bg-emerald-500 text-white font-bold shadow-md shadow-emerald-500/25' 
                : 'bg-white dark:bg-navy-900 text-emerald-600 dark:text-emerald-400 border border-surface-border dark:border-navy-800 hover:bg-emerald-50/50 dark:hover:bg-navy-850'
            }`}
          >
            <TrendingUp className="w-3.5 h-3.5" />
            <span>High Leverage</span>
          </button>
        </div>
      </div>

      {/* Skills Grid */}
      {isLoading ? (
        <div className="p-10 rounded-2xl bg-white dark:bg-navy-900 border border-surface-border dark:border-navy-800 text-center text-xs text-slate-500 dark:text-slate-400">
          Loading market saturation intelligence...
        </div>
      ) : filteredSkills.length === 0 ? (
        <div className="p-10 rounded-2xl bg-white dark:bg-navy-900 border border-surface-border dark:border-navy-800 text-center text-xs text-slate-500 dark:text-slate-400">
          No skills match your current search/filter.
        </div>
      ) : (
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {filteredSkills.map((skill, index) => {
          const isWarning = skill.status === 'warning';
          const isOpportunity = skill.status === 'opportunity';
          const scoreWidth = Math.min(100, Math.max(4, Number(skill.demandScore) || 0));

          return (
            <div
              key={skill.name || index}
              className={`p-6 rounded-2xl bg-white dark:bg-navy-900 border transition-all duration-200 hover:-translate-y-0.5 shadow-sm ${
                isWarning 
                  ? 'border-amber-300 dark:border-amber-500/30 hover:border-amber-500/60 shadow-amber-500/5' 
                  : isOpportunity 
                  ? 'border-emerald-300 dark:border-emerald-500/30 hover:border-emerald-500/60 shadow-emerald-500/5'
                  : 'border-surface-border dark:border-navy-800 hover:border-brand-blue/50 dark:hover:border-navy-700'
              }`}
            >
              <div className="flex items-start justify-between gap-3 mb-3">
                <div>
                  <h3 className="font-bold text-slate-900 dark:text-white text-base flex flex-wrap items-center gap-2">
                    {skill.name}
                    {isWarning && (
                      <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-amber-500/15 text-amber-600 dark:text-amber-400 border border-amber-500/30">
                        OVERSATURATED
                      </span>
                    )}
                    {isOpportunity && (
                      <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-emerald-500/15 text-emerald-600 dark:text-emerald-400 border border-emerald-500/30">
                        HIGH LEVERAGE
                      </span>
                    )}
                  </h3>
                  <span className="text-xs text-slate-500 dark:text-slate-400 block mt-1">
                    Market Ratio: <strong className="text-slate-700 dark:text-slate-200">{skill.ratio}</strong>
                  </span>
                </div>

                <div className="text-right shrink-0">
                  <span className="text-[10px] text-slate-400 dark:text-slate-500 block uppercase font-mono">
                    {scope === 'all' ? 'Saturation Index' : 'Role Demand'}
                  </span>
                  <span className="text-xl font-black text-brand-blue dark:text-brand-violet">
                    {skill.demandScore}{scope === 'all' ? '/100' : '%'}
                  </span>
                </div>
              </div>

              {/* Saturation Progress Bar */}
              <div className="space-y-1.5 mt-4">
                <div className="flex items-center justify-between text-xs">
                  <span className="text-slate-500 dark:text-slate-400 font-medium">Competition Density:</span>
                  <span className={isWarning ? 'text-amber-600 dark:text-amber-400 font-bold' : isOpportunity ? 'text-emerald-600 dark:text-emerald-400 font-bold' : 'text-slate-600 dark:text-slate-300 font-medium'}>
                    {skill.saturation}
                  </span>
                </div>
                <div className="w-full bg-slate-100 dark:bg-navy-950 h-2 rounded-full overflow-hidden">
                  <div
                    className={`h-full rounded-full transition-all duration-500 ${
                      isWarning 
                        ? 'bg-gradient-to-r from-amber-400 to-rose-500' 
                        : isOpportunity 
                        ? 'bg-gradient-to-r from-emerald-400 to-teal-500' 
                        : 'bg-gradient-to-r from-brand-blue to-brand-purple'
                    }`}
                    style={{ width: `${scoreWidth}%` }}
                  ></div>
                </div>
              </div>

              {/* Action Tip */}
              <div className="mt-4 pt-3 border-t border-slate-100 dark:border-navy-800 text-[11px] text-slate-500 dark:text-slate-400 flex items-center justify-between gap-2">
                <span>
                  {skill.recommendation
                    ? skill.recommendation
                    : isWarning
                    ? '💡 Pair this skill with a complementary tool in the Skill Graph.'
                    : '⚡ Prioritize this skill in your Gap-to-Project generator blueprint.'}
                </span>
                <ArrowUpRight className="w-3.5 h-3.5 text-slate-400 shrink-0" />
              </div>
            </div>
          );
        })}
      </div>
      )}

    </div>
  );
}
