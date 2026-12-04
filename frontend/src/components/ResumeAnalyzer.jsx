import React, { useState } from 'react';
import { 
  FileText, 
  UploadCloud, 
  CheckCircle2, 
  AlertTriangle, 
  ArrowRight, 
  Sparkles, 
  BarChart3, 
  RefreshCw, 
  ShieldAlert, 
  Layers, 
  FileCheck 
} from 'lucide-react';
import { ROLE_DETAILS } from '../data/mockData';
import { analyzeResumeFile, analyzeResumeText } from '../services/api';

const LEGACY_MAP = {
  'Data Scientist': 'ds_ai',
  'Full Stack Developer': 'fullstack',
  'DevOps / Cloud Engineer': 'cloud_devops',
};

const SAMPLE_RESUME_TEXT = `
Yatri Pavasiya — B.Tech Computer Science & Engineering (5th Semester)
Summary: Aspiring AI & Data Science Engineer with strong hands-on experience in data analysis, machine learning, and SQL databases.
Skills: Python, SQL, Pandas, NumPy, Scikit-learn, Machine Learning, Data Analysis, Git, GitHub, Tableau, Communication
Projects:
1. Student Performance Predictive Analytics using Python, Pandas, and Scikit-learn
2. Sales KPI Dashboard built with SQL and Tableau
Education: CHARUSAT DEPSTAR — B.Tech CSE
`;

export default function ResumeAnalyzer({ selectedRole, onNavigateToProjects, onMissingSkillsDetected }) {
  const [_file, setFile] = useState(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [report, setReport] = useState(null);
  const [errorMsg, setErrorMsg] = useState('');

  const fallbackKey = LEGACY_MAP[selectedRole] || selectedRole;
  const currentRole = ROLE_DETAILS[fallbackKey] || { title: selectedRole, projectBlueprints: [] };

  const sampleResumeData = {
    fileName: 'Yatri_Pavasiya_5thSem_Resume.pdf',
    fileSize: '248 KB',
    matchScore: 78,
    readinessVerdict: 'Moderate Match - Close to role requirements with a few critical gaps.',
    atsReadability: '92%',
    roleTarget: currentRole.title || selectedRole,
    detectedSkills: [
      { name: 'Python', strength: 'Strong', context: 'Used in 3 academic projects' },
      { name: 'SQL', strength: 'Strong', context: 'Coursework + MySQL queries' },
      { name: 'Pandas & NumPy', strength: 'Proficient', context: 'Data cleaning pipeline' },
      { name: 'Git & GitHub', strength: 'Good', context: 'Version control mentioned' },
      { name: 'Machine Learning', strength: 'Basic', context: 'Scikit-learn classification' },
    ],
    missingSkills: [
      { name: 'FastAPI / Production APIs', priority: 'High', reason: '92% of target listings require backend deployment' },
      { name: 'Docker / Containers', priority: 'High', reason: 'Critical differentiator for cloud-native workflows' },
      { name: 'NLP & HuggingFace Transformers', priority: 'Medium', reason: 'High growth area in Indian AI market (+38%)' },
      { name: 'Vector DBs (Pinecone/Chroma)', priority: 'Moderate', reason: 'Emerging skill for RAG and GenAI applications' },
    ],
    categoryComparison: [
      { category: 'Core Languages', resume: 85, market: 90 },
      { category: 'Data & ML Libraries', resume: 75, market: 85 },
      { category: 'API & Web Frameworks', resume: 35, market: 80 },
      { category: 'DevOps & Containers', resume: 20, market: 75 },
    ],
    recommendedProjects: currentRole.projectBlueprints || []
  };

  const applyReport = (analysisReport) => {
    setReport(analysisReport);
    if (onMissingSkillsDetected) {
      const missingNames = (analysisReport?.missingSkills || []).map((m) => m.name);
      onMissingSkillsDetected(missingNames);
    }
  };

  const handleFileUpload = async (e) => {
    const uploadedFile = e.target.files[0];
    if (!uploadedFile) return;

    setFile({ name: uploadedFile.name, size: `${Math.max(1, Math.round(uploadedFile.size / 1024))} KB` });
    setIsAnalyzing(true);
    setReport(null);
    setErrorMsg('');

    try {
      const result = await analyzeResumeFile(uploadedFile, selectedRole);
      applyReport(result);
    } catch (err) {
      setErrorMsg(err.message || 'Failed to analyze resume file. Please ensure the backend is running.');
    } finally {
      setIsAnalyzing(false);
    }
  };

  const handleLoadSample = async () => {
    setFile({ name: 'Sample_Student_Resume.pdf', size: '210 KB' });
    setIsAnalyzing(true);
    setReport(null);
    setErrorMsg('');

    try {
      const result = await analyzeResumeText(
        SAMPLE_RESUME_TEXT,
        selectedRole,
        'Sample_Student_Resume.pdf'
      );
      applyReport(result);
    } catch {
      // Offline fallback if backend server is not running
      applyReport(sampleResumeData);
    } finally {
      setIsAnalyzing(false);
    }
  };

  const handleReset = () => {
    setFile(null);
    setReport(null);
    setErrorMsg('');
  };

  return (
    <div className="space-y-8 animate-in fade-in duration-300">
      
      {/* Header Banner (Blue & Purple Gradient) */}
      <div className="p-6 sm:p-8 rounded-3xl bg-white dark:bg-navy-900 border border-surface-border dark:border-navy-800 flex flex-col md:flex-row items-start md:items-center justify-between gap-6 shadow-xl transition-colors duration-200">
        <div>
          <div className="flex items-center gap-2 text-brand-blue dark:text-brand-violet text-xs font-bold uppercase tracking-wider mb-2">
            <FileCheck className="w-4 h-4" />
            AI Resume Intelligence Analyzer
          </div>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white tracking-tight">
            Resume-to-Market Fit Audit
          </h2>
          <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 mt-1 max-w-xl">
            Upload your resume PDF to uncover verified skills, critical market gaps against <strong className="text-slate-900 dark:text-white">{selectedRole}</strong>, and automated project solutions to elevate your profile.
          </p>
        </div>

        <div className="flex items-center gap-2 px-3.5 py-2 rounded-2xl bg-blue-500/10 dark:bg-navy-850 border border-blue-500/20 dark:border-navy-700 text-xs text-brand-blue dark:text-brand-violet font-bold">
          <Sparkles className="w-4 h-4 text-brand-indigo shrink-0" />
          <span>NLP Extraction against 80+ Canonical Skills</span>
        </div>
      </div>

      {errorMsg && (
        <div className="p-4 rounded-2xl bg-rose-500/10 border border-rose-500/30 text-xs text-rose-600 dark:text-rose-400 flex items-center justify-between gap-3">
          <span>{errorMsg}</span>
          <button type="button" onClick={() => setErrorMsg('')} className="font-bold underline">Dismiss</button>
        </div>
      )}

      {/* Upload Box (When no report is active) */}
      {!report && !isAnalyzing && (
        <div className="rounded-3xl bg-white/80 dark:bg-navy-900/60 border-2 border-dashed border-indigo-200 dark:border-navy-700 hover:border-brand-blue dark:hover:border-brand-purple p-10 sm:p-14 text-center transition-all duration-200 shadow-sm">
          <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-brand-blue/15 to-brand-purple/15 border border-brand-indigo/30 text-brand-indigo dark:text-brand-violet flex items-center justify-center mx-auto mb-4">
            <UploadCloud className="w-8 h-8" />
          </div>

          <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-1">Upload Your Resume (PDF)</h3>
          <p className="text-xs text-slate-500 dark:text-slate-400 max-w-md mx-auto mb-6">
            Drag and drop your PDF resume here, or browse files from your computer. Our NLP model will parse your skills in seconds.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
            <label className="cursor-pointer px-5 py-2.5 rounded-xl bg-gradient-to-r from-brand-blue to-brand-indigo hover:opacity-95 text-white font-bold text-xs flex items-center gap-2 shadow-lg shadow-blue-500/20 transition-all">
              <FileText className="w-4 h-4" />
              <span>Browse PDF File</span>
              <input 
                type="file" 
                accept=".pdf,.docx,.txt" 
                onChange={handleFileUpload} 
                className="hidden" 
              />
            </label>

            <button
              onClick={handleLoadSample}
              className="px-5 py-2.5 rounded-xl bg-purple-50 hover:bg-purple-100/70 dark:bg-navy-850 dark:hover:bg-navy-800 text-brand-purple dark:text-brand-violet border border-purple-200/80 dark:border-navy-700 font-bold text-xs flex items-center gap-2 transition-all shadow-sm"
            >
              <Sparkles className="w-4 h-4 text-brand-purple" />
              <span>Load Sample Student Resume (1-Click)</span>
            </button>
          </div>
        </div>
      )}

      {/* Analyzing Loader */}
      {isAnalyzing && (
        <div className="rounded-3xl bg-white dark:bg-navy-900/60 border border-surface-border dark:border-navy-800 p-12 text-center shadow-lg">
          <div className="w-12 h-12 rounded-full border-4 border-brand-blue/30 border-t-brand-purple animate-spin mx-auto mb-4"></div>
          <h3 className="text-base font-bold text-slate-900 dark:text-white mb-1">Analyzing Resume with NLP...</h3>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            Parsing technical entities, checking skill frequency, and benchmarking against {currentRole.title} requirements.
          </p>
        </div>
      )}

      {/* Full Generated Intelligence Report */}
      {report && (
        <div className="space-y-6">
          
          {/* Action Bar for Report */}
          <div className="flex items-center justify-between bg-white dark:bg-navy-900 p-4 rounded-2xl border border-surface-border dark:border-navy-800 shadow-sm transition-colors">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-xl bg-blue-500/10 border border-blue-500/30 text-brand-blue flex items-center justify-center">
                <CheckCircle2 className="w-5 h-5 text-brand-blue" />
              </div>
              <div>
                <h4 className="text-xs font-bold text-slate-900 dark:text-white">{report.fileName}</h4>
                <span className="text-[11px] text-slate-500 dark:text-slate-400">{report.fileSize} • Target: {report.roleTarget}</span>
              </div>
            </div>

            <button
              onClick={handleReset}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-surface-subtle dark:bg-navy-850 dark:hover:bg-navy-800 text-xs font-bold text-slate-700 dark:text-slate-300 border border-surface-border dark:border-navy-700 hover:border-brand-blue transition-colors shadow-sm"
            >
              <RefreshCw className="w-3.5 h-3.5" />
              <span>Analyze Another Resume</span>
            </button>
          </div>

          {/* Top Score Cards Grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            
            {/* Radial Match Score Card */}
            <div className="p-6 rounded-2xl bg-white dark:bg-navy-900 border border-surface-border dark:border-navy-800 flex flex-col items-center text-center justify-center shadow-sm">
              <span className="text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider mb-3">
                Overall Market Match
              </span>
              
              <div className="relative w-32 h-32 flex items-center justify-center my-2">
                <svg className="w-full h-full -rotate-90" viewBox="0 0 100 100">
                  <circle
                    cx="50"
                    cy="50"
                    r="40"
                    fill="transparent"
                    stroke="currentColor"
                    strokeWidth="8"
                    className="text-slate-100 dark:text-navy-800"
                  />
                  <circle
                    cx="50"
                    cy="50"
                    r="40"
                    fill="transparent"
                    stroke="#4f46e5"
                    strokeWidth="8"
                    strokeDasharray={2 * Math.PI * 40}
                    strokeDashoffset={2 * Math.PI * 40 * (1 - report.matchScore / 100)}
                    strokeLinecap="round"
                    className="transition-all duration-1000"
                  />
                </svg>
                <div className="absolute flex flex-col items-center">
                  <span className="text-3xl font-black text-brand-indigo dark:text-brand-violet">{report.matchScore}%</span>
                  <span className="text-[10px] text-emerald-600 dark:text-emerald-400 font-black">
                    {report.matchScore >= 75 ? 'Job Ready' : report.matchScore >= 40 ? 'Moderate' : 'Building'}
                  </span>
                </div>
              </div>

              <p className="text-[11px] text-slate-500 dark:text-slate-400 mt-2">
                {report.detectedSkills?.length || 0} skills matched against {report.roleTarget} top benchmark requirements.
              </p>
            </div>

            {/* ATS Readability & Strength */}
            <div className="p-6 rounded-2xl bg-white dark:bg-navy-900 border border-surface-border dark:border-navy-800 flex flex-col justify-between shadow-sm">
              <div>
                <span className="text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider block mb-2">
                  ATS Readability Index
                </span>
                <div className="text-3xl font-black text-slate-900 dark:text-white mb-1">{report.atsReadability}</div>
                <div className="w-full bg-slate-100 dark:bg-navy-950 h-2 rounded-full overflow-hidden my-3">
                  <div
                    className="bg-gradient-to-r from-brand-blue via-brand-indigo to-brand-purple h-full rounded-full transition-all duration-700"
                    style={{ width: report.atsReadability || '85%' }}
                  ></div>
                </div>
                <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                  Clean structure and standard heading typography ensure strong recruiter search rankings.
                </p>
              </div>

              <div className="mt-4 pt-3 border-t border-slate-100 dark:border-navy-800 text-[11px] text-brand-indigo dark:text-brand-violet flex items-center gap-1.5 font-bold">
                <CheckCircle2 className="w-3.5 h-3.5" />
                <span>Parsed {report.detectedSkills?.length || 0} canonical skills</span>
              </div>
            </div>

            {/* Focus Verdict */}
            <div className="p-6 rounded-2xl bg-white dark:bg-navy-900 border border-surface-border dark:border-navy-800 flex flex-col justify-between shadow-sm">
              <div>
                <span className="text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider block mb-2">
                  Executive AI Verdict
                </span>
                <div className="text-base font-bold text-amber-500 mb-2 flex items-center gap-1.5">
                  <AlertTriangle className="w-4 h-4 text-amber-500 shrink-0" />
                  <span>{report.missingSkills?.length ? `${report.missingSkills.length} Priority Gaps Found` : 'Strong Role Readiness'}</span>
                </div>
                <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                  {report.readinessVerdict || `Evaluated against ${report.roleTarget} market requirements.`}
                  {report.missingSkills?.length > 0 && (
                    <> Top gaps: <strong className="text-slate-900 dark:text-white">{report.missingSkills.slice(0, 2).map((m) => m.name).join(' & ')}</strong>.</>
                  )}
                </p>
              </div>

              <div className="mt-4 pt-3 border-t border-slate-100 dark:border-navy-800 text-[11px] text-slate-500 dark:text-slate-400">
                💡 Fix: Build 1 targeted portfolio project covering your missing skills below.
              </div>
            </div>

          </div>

          {/* Detailed Skill Breakdown: Verified vs. Missing */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            
            {/* Verified Skills */}
            <div className="p-6 rounded-2xl bg-white dark:bg-navy-900 border border-surface-border dark:border-navy-800 shadow-sm">
              <h4 className="text-xs font-bold text-emerald-600 dark:text-emerald-400 uppercase tracking-wider mb-4 flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-500" />
                Skills Verified in Your Resume ({report.detectedSkills.length})
              </h4>
              <div className="space-y-3">
                {report.detectedSkills.map((s, idx) => (
                  <div key={idx} className="p-3 rounded-xl bg-slate-50 dark:bg-navy-950/70 border border-slate-200 dark:border-navy-800/80 flex items-center justify-between">
                    <div>
                      <span className="text-xs font-bold text-slate-900 dark:text-white block">{s.name}</span>
                      <span className="text-[11px] text-slate-500 dark:text-slate-400">{s.context}</span>
                    </div>
                    <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border border-emerald-500/25">
                      {s.strength}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Missing Critical Skill Gaps */}
            <div className="p-6 rounded-2xl bg-white dark:bg-navy-900 border border-surface-border dark:border-navy-800 shadow-sm">
              <h4 className="text-xs font-bold text-amber-500 uppercase tracking-wider mb-4 flex items-center gap-2">
                <ShieldAlert className="w-4 h-4 text-amber-500" />
                Priority Skill Gaps in Current Market ({report.missingSkills.length})
              </h4>
              <div className="space-y-3">
                {report.missingSkills.map((s, idx) => (
                  <div key={idx} className="p-3 rounded-xl bg-slate-50 dark:bg-navy-950/70 border border-slate-200 dark:border-navy-800/80 flex items-center justify-between">
                    <div>
                      <span className="text-xs font-bold text-slate-900 dark:text-white block">{s.name}</span>
                      <span className="text-[11px] text-slate-500 dark:text-slate-400">{s.reason}</span>
                    </div>
                    <span className="px-2 py-0.5 rounded text-[10px] font-black bg-amber-500/10 text-amber-600 dark:text-amber-400 border border-amber-500/30">
                      {s.priority}
                    </span>
                  </div>
                ))}
              </div>
            </div>

          </div>

          {/* Visual Category Comparison Chart */}
          <div className="p-6 rounded-2xl bg-white dark:bg-navy-900 border border-surface-border dark:border-navy-800 shadow-sm">
            <h4 className="text-xs font-bold text-slate-800 dark:text-slate-200 uppercase tracking-wider mb-4 flex items-center gap-2">
              <BarChart3 className="w-4 h-4 text-brand-indigo" />
              Category Benchmarking: Your Resume vs. Market Expectation
            </h4>
            <div className="space-y-4">
              {report.categoryComparison.map((cat, idx) => (
                <div key={idx} className="space-y-1.5">
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-semibold text-slate-900 dark:text-white">{cat.category}</span>
                    <span className="text-slate-500 dark:text-slate-400 font-mono text-[11px]">
                      Resume: <strong className="text-brand-indigo dark:text-brand-violet font-bold">{cat.resume}%</strong> | Market: <strong className="text-brand-blue font-bold">{cat.market}%</strong>
                    </span>
                  </div>
                  {/* Two comparative bars */}
                  <div className="space-y-1">
                    <div className="w-full bg-slate-100 dark:bg-navy-950 h-2 rounded-full overflow-hidden">
                      <div 
                        className="bg-gradient-to-r from-brand-indigo to-brand-purple h-full rounded-full transition-all duration-700" 
                        style={{ width: `${cat.resume}%` }}
                      ></div>
                    </div>
                    <div className="w-full bg-slate-100 dark:bg-navy-950 h-1.5 rounded-full overflow-hidden opacity-60">
                      <div 
                        className="bg-brand-blue h-full rounded-full transition-all duration-700" 
                        style={{ width: `${cat.market}%` }}
                      ></div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
            <div className="mt-4 pt-3 border-t border-slate-100 dark:border-navy-800 flex items-center gap-4 text-[11px] text-slate-500 dark:text-slate-400">
              <div className="flex items-center gap-1.5">
                <span className="w-2.5 h-2.5 rounded-full bg-brand-indigo"></span>
                <span className="font-semibold text-slate-700 dark:text-slate-300">Your Resume Score</span>
              </div>
              <div className="flex items-center gap-1.5">
                <span className="w-2.5 h-2.5 rounded-full bg-brand-blue"></span>
                <span className="font-semibold text-slate-700 dark:text-slate-300">Market Baseline</span>
              </div>
            </div>
          </div>

          {/* Direct Solution Bridge to Gap-to-Project Generator (Purple & Blue Gradient) */}
          <div className="p-6 rounded-3xl bg-gradient-to-r from-blue-50 via-indigo-50/70 to-purple-50/50 dark:from-navy-900 dark:via-navy-850 dark:to-indigo-950/40 border-2 border-brand-indigo/30 shadow-xl transition-colors">
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
              <div>
                <div className="flex items-center gap-2 text-brand-indigo dark:text-brand-violet text-xs font-bold uppercase tracking-wider mb-1">
                  <Layers className="w-4 h-4" />
                  SkillOrbit AI Solution
                </div>
                <h3 className="text-lg font-bold text-slate-900 dark:text-white">Turn These Resume Gaps Into A Live Portfolio Project</h3>
                <p className="text-xs text-slate-600 dark:text-slate-300 mt-1 max-w-xl">
                  We automatically mapped your missing skills ({report.missingSkills?.slice(0, 3).map((m) => m.name).join(', ') || 'top role gaps'}) to end-to-end portfolio project blueprints with milestone checklists.
                </p>
              </div>

              <button
                onClick={onNavigateToProjects}
                className="px-5 py-2.5 rounded-xl bg-gradient-to-r from-brand-blue via-brand-indigo to-brand-purple hover:opacity-95 text-white font-bold text-xs flex items-center gap-2 shadow-lg shadow-indigo-500/25 transition-all shrink-0 hover:scale-[1.02]"
              >
                <span>Open Project Blueprint</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>

        </div>
      )}

    </div>
  );
}
