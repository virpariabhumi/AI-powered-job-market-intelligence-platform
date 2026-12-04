import React, { useState, useEffect } from 'react';
import { 
  Sparkles, 
  TrendingUp, 
  AlertTriangle, 
  Network, 
  Layers, 
  ArrowRight, 
  Briefcase,
  Compass,
  FileText
} from 'lucide-react';
import { TARGET_ROLES, ROLE_DETAILS } from '../data/mockData';
import { fetchOverview } from '../services/api';

const LEGACY_MAP = {
  'Data Scientist': 'ds_ai',
  'Full Stack Developer': 'fullstack',
  'DevOps / Cloud Engineer': 'cloud_devops',
};

export default function Overview({ selectedRole, setSelectedRole, setActiveTab, onOpenHelp, user, rolesData }) {
  const [overview, setOverview] = useState(null);
  const [showAllRoles, setShowAllRoles] = useState(false);

  useEffect(() => {
    let isMounted = true;
    fetchOverview(selectedRole)
      .then((data) => {
        if (isMounted) setOverview(data);
      })
      .catch(() => {
        if (isMounted) setOverview(null);
      });
    return () => {
      isMounted = false;
    };
  }, [selectedRole]);

  const fallbackKey = LEGACY_MAP[selectedRole] || selectedRole;
  const fallbackRoleData = ROLE_DETAILS[fallbackKey] || ROLE_DETAILS.ds_ai;

  const availableRoles = rolesData?.roles?.length
    ? (showAllRoles ? rolesData.roles : rolesData.roles.slice(0, 8))
    : TARGET_ROLES;

  const totalJobsLabel = overview?.total_jobs_analyzed
    ? `${overview.total_jobs_analyzed.toLocaleString()} jobs`
    : fallbackRoleData.totalJobsAnalyzed;

  const rolePostingsLabel = overview?.role_postings_count
    ? `${overview.role_postings_count.toLocaleString()} ${overview.role} listings`
    : 'Preprocessed from Indian tech hubs';

  const topRoleSkill = overview?.top_skills?.[0];
  const velocityLabel = topRoleSkill
    ? `${topRoleSkill.skill} (${topRoleSkill.role_demand_pct}%)`
    : 'High Demand';
  const velocitySubtext = topRoleSkill
    ? `Top demanded skill in ${overview.role} postings`
    : 'Open listings outpace qualified applicant ratio';

  return (
    <div className="space-y-8 animate-in fade-in duration-300">
      
      {/* Hero Welcome Banner (Blue & Purple Gradient) */}
      <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-white via-blue-50/40 to-indigo-50/50 dark:from-navy-900 dark:via-navy-900/90 dark:to-indigo-950/40 border border-surface-border dark:border-navy-800 p-6 sm:p-10 shadow-xl transition-colors duration-200">
        <div className="relative z-10 max-w-3xl">
          
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-500/10 border border-blue-500/20 text-brand-blue dark:text-brand-violet text-xs font-bold uppercase tracking-wider mb-4">
            <Sparkles className="w-3.5 h-3.5 text-brand-indigo" />
            Welcome back, {user?.name || 'Candidate'}
          </div>

          <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white tracking-tight leading-tight mb-3">
            AI-Powered Career Intelligence <br />
            <span className="bg-clip-text text-transparent bg-gradient-to-r from-brand-blue via-brand-indigo to-brand-purple">
              Tailored for the Tech Market
            </span>
          </h1>

          <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed mb-6">
            SkillOrbit eliminates guesswork by cross-referencing Indian tech job listings with your individual skill profile. Identify market saturation warnings, uncover skill co-occurrences, and auto-generate portfolio projects.
          </p>

          {/* Target Role Selector Pills (Blue & Purple Selection) */}
          <div>
            <div className="flex items-center justify-between mb-2.5">
              <span className="text-[11px] font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                Select Your Target Career Track:
              </span>
              {rolesData?.roles?.length > 8 && (
                <button
                  type="button"
                  onClick={() => setShowAllRoles((prev) => !prev)}
                  className="text-[11px] font-bold text-brand-blue dark:text-brand-violet hover:underline"
                >
                  {showAllRoles ? 'Show Top 8' : `View All ${rolesData.roles.length} Roles`}
                </button>
              )}
            </div>
            <div className="flex flex-wrap gap-2.5">
              {availableRoles.map((role) => {
                const isSelected = selectedRole === role.id;
                const badgeText = role.postings_count
                  ? `${role.postings_count} jobs`
                  : role.demandGrowth;
                return (
                  <button
                    key={role.id}
                    onClick={() => setSelectedRole(role.id)}
                    className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-bold transition-all duration-200 ${
                      isSelected
                        ? 'bg-gradient-to-r from-brand-blue to-brand-purple text-white shadow-lg shadow-indigo-500/25 ring-2 ring-brand-blue/40'
                        : 'bg-white dark:bg-navy-950 text-slate-700 dark:text-slate-300 hover:bg-blue-50/50 dark:hover:bg-navy-850 hover:text-brand-blue border border-surface-border dark:border-navy-800 shadow-sm'
                    }`}
                  >
                    <span>{role.name}</span>
                    <span className={`text-[10px] px-1.5 py-0.5 rounded-full ${
                      isSelected 
                        ? 'bg-white/20 text-white' 
                        : 'bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 font-black'
                    }`}>
                      {badgeText}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

        </div>

        {/* Ambient Glows using Blue & Purple */}
        <div className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-12 w-96 h-96 bg-brand-blue/15 dark:bg-brand-blue/20 rounded-full blur-3xl pointer-events-none -z-0"></div>
        <div className="absolute right-20 bottom-0 w-64 h-64 bg-brand-purple/15 dark:bg-brand-purple/15 rounded-full blur-3xl pointer-events-none -z-0"></div>
      </div>

      {/* Snapshot Metrics */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        {/* Metric 1 */}
        <div className="p-5 rounded-2xl bg-white dark:bg-navy-900 border border-surface-border dark:border-navy-800 shadow-sm transition-colors">
          <div className="flex items-center justify-between text-slate-500 dark:text-slate-400 mb-2">
            <span className="text-xs font-semibold">NLP Job Sample Size</span>
            <div className="w-8 h-8 rounded-lg bg-blue-500/10 flex items-center justify-center">
              <Briefcase className="w-4 h-4 text-brand-blue" />
            </div>
          </div>
          <div className="text-2xl font-black text-slate-900 dark:text-white mb-1">{totalJobsLabel}</div>
          <p className="text-[11px] text-slate-500 dark:text-slate-400">{rolePostingsLabel}</p>
        </div>

        {/* Metric 2 */}
        <div className="p-5 rounded-2xl bg-white dark:bg-navy-900 border border-surface-border dark:border-navy-800 shadow-sm transition-colors">
          <div className="flex items-center justify-between text-slate-500 dark:text-slate-400 mb-2">
            <span className="text-xs font-semibold">Top Role Skill Signal</span>
            <div className="w-8 h-8 rounded-lg bg-emerald-500/10 flex items-center justify-center">
              <TrendingUp className="w-4 h-4 text-emerald-500" />
            </div>
          </div>
          <div className="text-2xl font-black text-emerald-600 dark:text-emerald-400 mb-1 truncate">{velocityLabel}</div>
          <p className="text-[11px] text-slate-500 dark:text-slate-400">{velocitySubtext}</p>
        </div>

        {/* Metric 3 */}
        <div className="p-5 rounded-2xl bg-white dark:bg-navy-900 border border-surface-border dark:border-navy-800 shadow-sm transition-colors">
          <div className="flex items-center justify-between text-slate-500 dark:text-slate-400 mb-2">
            <span className="text-xs font-semibold">Core Unique Pillars</span>
            <div className="w-8 h-8 rounded-lg bg-purple-500/10 flex items-center justify-center">
              <Sparkles className="w-4 h-4 text-brand-purple" />
            </div>
          </div>
          <div className="text-2xl font-black text-slate-900 dark:text-white mb-1">4 Modules</div>
          <p className="text-[11px] text-slate-500 dark:text-slate-400">Saturation • Skill Graph • Projects • Resume</p>
        </div>
      </div>

      {/* 4 Core Capabilities Grid */}
      <div>
        <div className="flex items-center justify-between mb-4">
          <div>
            <h2 className="text-lg font-bold text-slate-900 dark:text-white">Platform Intelligence Capabilities</h2>
            <p className="text-xs text-slate-500 dark:text-slate-400">Directly jump into any core module</p>
          </div>
          <button
            onClick={onOpenHelp}
            className="text-xs font-bold text-brand-blue dark:text-brand-violet hover:underline flex items-center gap-1 transition-colors"
          >
            <span>Platform Guide</span>
            <Compass className="w-3.5 h-3.5" />
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          
          {/* Card 1: Resume Analyzer */}
          <div 
            onClick={() => setActiveTab('resume')}
            className="group cursor-pointer p-5 rounded-2xl bg-white dark:bg-navy-900/80 border border-surface-border dark:border-navy-800 hover:border-brand-blue hover:shadow-lg hover:shadow-blue-500/10 dark:hover:bg-navy-900 transition-all duration-300 hover:-translate-y-1 shadow-sm flex flex-col justify-between"
          >
            <div>
              <div className="w-10 h-10 rounded-xl bg-blue-500/10 border border-blue-500/20 text-brand-blue flex items-center justify-center mb-4 group-hover:scale-105 transition-transform">
                <FileText className="w-5 h-5 text-brand-blue" />
              </div>
              <h3 className="text-sm font-bold text-slate-900 dark:text-white mb-1.5">Resume Analyzer</h3>
              <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
                Upload your PDF resume to get verified skill tags, gap analysis, and tailored solutions.
              </p>
            </div>
            <div className="mt-5 pt-3 border-t border-surface-border dark:border-navy-800/80 flex items-center justify-between text-xs font-bold text-brand-blue">
              <span>Scan Resume</span>
              <ArrowRight className="w-3.5 h-3.5 transform group-hover:translate-x-1 transition-transform" />
            </div>
          </div>

          {/* Card 2: Saturation Warning */}
          <div 
            onClick={() => setActiveTab('saturation')}
            className="group cursor-pointer p-5 rounded-2xl bg-white dark:bg-navy-900/80 border border-surface-border dark:border-navy-800 hover:border-amber-400 hover:shadow-lg hover:shadow-amber-500/10 dark:hover:bg-navy-900 transition-all duration-300 hover:-translate-y-1 shadow-sm flex flex-col justify-between"
          >
            <div>
              <div className="w-10 h-10 rounded-xl bg-amber-500/10 border border-amber-500/20 text-amber-500 flex items-center justify-center mb-4 group-hover:scale-105 transition-transform">
                <AlertTriangle className="w-5 h-5" />
              </div>
              <h3 className="text-sm font-bold text-slate-900 dark:text-white mb-1.5">Market Saturation</h3>
              <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
                Flags flooded skills with high applicant competition vs. high-leverage niche technologies.
              </p>
            </div>
            <div className="mt-5 pt-3 border-t border-surface-border dark:border-navy-800/80 flex items-center justify-between text-xs font-bold text-amber-500">
              <span>Check Saturation</span>
              <ArrowRight className="w-3.5 h-3.5 transform group-hover:translate-x-1 transition-transform" />
            </div>
          </div>

          {/* Card 3: Skill Graph */}
          <div 
            onClick={() => setActiveTab('skillgraph')}
            className="group cursor-pointer p-5 rounded-2xl bg-white dark:bg-navy-900/80 border border-surface-border dark:border-navy-800 hover:border-brand-purple hover:shadow-lg hover:shadow-purple-500/10 dark:hover:bg-navy-900 transition-all duration-300 hover:-translate-y-1 shadow-sm flex flex-col justify-between"
          >
            <div>
              <div className="w-10 h-10 rounded-xl bg-purple-500/10 border border-purple-500/20 text-brand-purple flex items-center justify-center mb-4 group-hover:scale-105 transition-transform">
                <Network className="w-5 h-5 text-brand-purple" />
              </div>
              <h3 className="text-sm font-bold text-slate-900 dark:text-white mb-1.5">Demand Skill Graph</h3>
              <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
                Visual network mapping complementary technologies demanded together by employers.
              </p>
            </div>
            <div className="mt-5 pt-3 border-t border-surface-border dark:border-navy-800/80 flex items-center justify-between text-xs font-bold text-brand-purple">
              <span>Explore Graph</span>
              <ArrowRight className="w-3.5 h-3.5 transform group-hover:translate-x-1 transition-transform" />
            </div>
          </div>

          {/* Card 4: Gap-to-Project */}
          <div 
            onClick={() => setActiveTab('projects')}
            className="group cursor-pointer p-5 rounded-2xl bg-white dark:bg-navy-900/80 border border-surface-border dark:border-navy-800 hover:border-brand-indigo hover:shadow-lg hover:shadow-indigo-500/10 dark:hover:bg-navy-900 transition-all duration-300 hover:-translate-y-1 shadow-sm flex flex-col justify-between"
          >
            <div>
              <div className="w-10 h-10 rounded-xl bg-indigo-500/10 border border-indigo-500/20 text-brand-indigo flex items-center justify-center mb-4 group-hover:scale-105 transition-transform">
                <Layers className="w-5 h-5 text-brand-indigo" />
              </div>
              <h3 className="text-sm font-bold text-slate-900 dark:text-white mb-1.5">Gap-to-Project</h3>
              <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
                Converts identified skill gaps into portfolio project blueprints with milestone checklists.
              </p>
            </div>
            <div className="mt-5 pt-3 border-t border-surface-border dark:border-navy-800/80 flex items-center justify-between text-xs font-bold text-brand-indigo">
              <span>Generate Projects</span>
              <ArrowRight className="w-3.5 h-3.5 transform group-hover:translate-x-1 transition-transform" />
            </div>
          </div>

        </div>
      </div>

    </div>
  );
}
