import React, { useState } from 'react';
import { 
  ArrowRight, 
  Lock, 
  Mail, 
  User, 
  Briefcase, 
  ShieldCheck, 
  BookOpen,
  X,
  CheckCircle2,
  Sparkles,
  HelpCircle,
  KeyRound,
  Compass
} from 'lucide-react';
import logoImg from '../assets/skillorbit-logo.png';
import ThemeToggle from './ThemeToggle';

export default function AuthScreen({ onLogin, isTransitioning }) {
  const [mode, setMode] = useState('login'); // 'login' | 'register'
  const [email, setEmail] = useState('student@charusat.edu.in');
  const [password, setPassword] = useState('password123');
  const [fullName, setFullName] = useState('Yatri Pavasiya');
  const [targetRole, setTargetRole] = useState('Data Scientist');
  const [showGuide, setShowGuide] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    onLogin({
      name: mode === 'login' ? (fullName || 'Yatri Pavasiya') : fullName,
      email: email,
      role: targetRole,
    });
  };

  const handleAutofillDemo = () => {
    setEmail('student@charusat.edu.in');
    setPassword('password123');
    setFullName('Yatri Pavasiya');
    setTargetRole('Data Scientist');
    setMode('login');
    setShowGuide(false);
  };

  return (
    <div className="min-h-screen bg-surface-light dark:bg-navy-950 text-slate-800 dark:text-slate-100 flex flex-col items-center justify-center p-4 relative overflow-hidden transition-colors duration-200">
      
      {/* Top right theme toggle */}
      <div className="absolute top-5 right-5 z-20">
        <ThemeToggle showLabel={true} />
      </div>

      {/* Ambient background light orbs (Purple & Blue shades) */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-brand-blue/15 dark:bg-brand-blue/20 rounded-full blur-3xl pointer-events-none -z-0"></div>
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-brand-purple/15 dark:bg-brand-purple/20 rounded-full blur-3xl pointer-events-none -z-0"></div>
      <div className="absolute top-1/2 right-1/3 w-80 h-80 bg-brand-cyan/10 dark:bg-brand-cyan/15 rounded-full blur-3xl pointer-events-none -z-0"></div>

      {/* Main Authentication Card */}
      <div 
        className={`w-full max-w-md bg-white/95 dark:bg-navy-900/95 border border-surface-border dark:border-navy-800 rounded-3xl p-8 sm:p-9 shadow-2xl shadow-indigo-500/5 dark:shadow-black/50 relative z-10 transition-all duration-500 backdrop-blur-xl ${
          isTransitioning ? 'opacity-0 scale-95 pointer-events-none translate-y-4' : 'opacity-100 scale-100'
        }`}
      >
        
        {/* Top-Left Logo on the Login/Register Box */}
        <div className="flex items-center justify-between pb-6 mb-6 border-b border-surface-border dark:border-navy-800">
          <div className="flex items-center gap-3">
            {/* Logo box */}
            <div 
              id="auth-logo"
              className="w-12 h-12 rounded-2xl bg-white p-1.5 flex items-center justify-center shadow-md shadow-brand-blue/20 ring-2 ring-brand-blue/30 dark:ring-brand-purple/40"
            >
              <img 
                src={logoImg} 
                alt="SkillOrbit Logo" 
                className="w-full h-full object-contain"
              />
            </div>
            <div>
              <span className="font-extrabold text-xl tracking-tight text-slate-900 dark:text-white block leading-tight">
                SkillOrbit
              </span>
              <span className="text-[11px] font-semibold text-brand-blue dark:text-brand-violet tracking-wide">
                Find your fit. Build your future.
              </span>
            </div>
          </div>

          <div className="flex items-center gap-1 text-[11px] px-2.5 py-1 rounded-full bg-blue-50 dark:bg-navy-850 border border-blue-200/60 dark:border-navy-700 text-brand-blue dark:text-brand-violet font-medium">
            <ShieldCheck className="w-3.5 h-3.5 text-brand-blue dark:text-brand-violet" />
            <span>Secure Portal</span>
          </div>
        </div>

        {/* Tab switch (Sign In vs Create Account) */}
        <div className="flex bg-surface-subtle dark:bg-navy-950 p-1 rounded-xl border border-surface-border dark:border-navy-800 mb-6">
          <button
            type="button"
            onClick={() => setMode('login')}
            className={`flex-1 py-2 text-xs font-bold rounded-lg transition-all ${
              mode === 'login'
                ? 'bg-gradient-to-r from-brand-blue to-brand-indigo text-white shadow-md shadow-blue-500/20'
                : 'text-slate-600 dark:text-slate-400 hover:text-brand-blue dark:hover:text-white'
            }`}
          >
            Sign In
          </button>
          <button
            type="button"
            onClick={() => setMode('register')}
            className={`flex-1 py-2 text-xs font-bold rounded-lg transition-all ${
              mode === 'register'
                ? 'bg-gradient-to-r from-brand-indigo to-brand-purple text-white shadow-md shadow-purple-500/20'
                : 'text-slate-600 dark:text-slate-400 hover:text-brand-purple dark:hover:text-white'
            }`}
          >
            Create Account
          </button>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="space-y-4">
          {mode === 'register' && (
            <div>
              <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5">Full Name</label>
              <div className="relative">
                <User className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400 dark:text-slate-500" />
                <input
                  type="text"
                  required
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  placeholder="e.g. Yatri Pavasiya"
                  className="w-full bg-slate-50 dark:bg-navy-950 border border-slate-200 dark:border-navy-800 rounded-xl pl-10 pr-4 py-2.5 text-xs text-slate-900 dark:text-white placeholder-slate-400 dark:placeholder-slate-500 focus:outline-none focus:border-brand-blue dark:focus:border-brand-purple transition-colors"
                />
              </div>
            </div>
          )}

          <div>
            <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5">Email Address</label>
            <div className="relative">
              <Mail className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400 dark:text-slate-500" />
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="name@charusat.edu.in"
                className="w-full bg-slate-50 dark:bg-navy-950 border border-slate-200 dark:border-navy-800 rounded-xl pl-10 pr-4 py-2.5 text-xs text-slate-900 dark:text-white placeholder-slate-400 dark:placeholder-slate-500 focus:outline-none focus:border-brand-blue dark:focus:border-brand-purple transition-colors"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5">Password</label>
            <div className="relative">
              <Lock className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400 dark:text-slate-500" />
              <input
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                className="w-full bg-slate-50 dark:bg-navy-950 border border-slate-200 dark:border-navy-800 rounded-xl pl-10 pr-4 py-2.5 text-xs text-slate-900 dark:text-white placeholder-slate-400 dark:placeholder-slate-500 focus:outline-none focus:border-brand-blue dark:focus:border-brand-purple transition-colors"
              />
            </div>
          </div>

          {mode === 'register' && (
            <div>
              <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5">Primary Target Role</label>
              <div className="relative">
                <Briefcase className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400 dark:text-slate-500" />
                <select
                  value={targetRole}
                  onChange={(e) => setTargetRole(e.target.value)}
                  className="w-full bg-slate-50 dark:bg-navy-950 border border-slate-200 dark:border-navy-800 rounded-xl pl-10 pr-4 py-2.5 text-xs text-slate-900 dark:text-white focus:outline-none focus:border-brand-blue dark:focus:border-brand-purple transition-colors"
                >
                  <option value="Data Scientist">Data Scientist</option>
                  <option value="Data Analyst">Data Analyst</option>
                  <option value="Full Stack Developer">Full Stack Developer</option>
                  <option value="Backend Developer">Backend Developer</option>
                  <option value="Frontend Developer">Frontend Developer</option>
                  <option value="DevOps / Cloud Engineer">DevOps / Cloud Engineer</option>
                  <option value="Machine Learning Engineer">Machine Learning Engineer</option>
                  <option value="Data Engineer">Data Engineer</option>
                  <option value="Software Engineer">Software Engineer</option>
                  <option value="Business Analyst">Business Analyst</option>
                </select>
              </div>
            </div>
          )}

          <button
            type="submit"
            className="w-full mt-2 py-3 rounded-xl bg-gradient-to-r from-brand-blue via-brand-indigo to-brand-purple hover:opacity-95 text-white font-bold text-xs flex items-center justify-center gap-2 shadow-lg shadow-indigo-500/25 transition-all hover:scale-[1.01]"
          >
            <span>{mode === 'login' ? 'Sign In to SkillOrbit' : 'Create Student Account'}</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </form>

        {/* USER GUIDE: Dedicated button that explains steps WITHOUT logging in or rendering home page */}
        <div className="mt-6 pt-5 border-t border-surface-border dark:border-navy-800 text-center">
          <button
            type="button"
            onClick={() => setShowGuide(true)}
            className="w-full py-2.5 px-3 rounded-xl bg-indigo-50 dark:bg-navy-850 hover:bg-indigo-100/70 dark:hover:bg-navy-800 border border-indigo-200/80 dark:border-navy-700 text-xs font-bold text-brand-indigo dark:text-brand-violet flex items-center justify-center gap-2 transition-all shadow-sm group"
          >
            <BookOpen className="w-4 h-4 text-brand-indigo dark:text-brand-violet group-hover:scale-110 transition-transform" />
            <span>User Guide: How to Login & Sign Up</span>
          </button>
        </div>

      </div>

      {/* USER GUIDE MODAL (Explains login/signup steps clearly without changing page) */}
      {showGuide && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm animate-in fade-in duration-200">
          <div className="relative w-full max-w-lg bg-white dark:bg-navy-900 border border-surface-border dark:border-navy-800 rounded-3xl shadow-2xl p-6 sm:p-7 overflow-hidden text-slate-800 dark:text-slate-100 max-h-[90vh] flex flex-col justify-between">
            
            {/* Modal Header */}
            <div className="flex items-center justify-between pb-4 border-b border-surface-border dark:border-navy-800">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-2xl bg-gradient-to-br from-brand-blue to-brand-purple flex items-center justify-center text-white shadow-md shadow-indigo-500/30">
                  <BookOpen className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-base font-bold text-slate-900 dark:text-white leading-tight">
                    Login & Sign Up User Guide
                  </h3>
                  <p className="text-xs text-slate-500 dark:text-slate-400">
                    Step-by-step instructions to access your SkillOrbit account
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setShowGuide(false)}
                className="p-1.5 rounded-xl text-slate-400 hover:text-slate-700 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-navy-800 transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Modal Body: Clear Steps */}
            <div className="py-4 space-y-4 overflow-y-auto text-xs leading-relaxed">
              
              {/* Step 1 */}
              <div className="p-3.5 rounded-2xl bg-blue-50/70 dark:bg-navy-950 border border-blue-200/60 dark:border-navy-800">
                <div className="flex items-center gap-2 mb-1.5 font-bold text-brand-blue dark:text-brand-sky">
                  <span className="w-5 h-5 rounded-full bg-brand-blue text-white flex items-center justify-center text-[10px]">1</span>
                  <span>Choose "Sign In" or "Create Account"</span>
                </div>
                <p className="text-slate-600 dark:text-slate-300 pl-7 text-[11px]">
                  Use the top toggle on the login box. If you are a new student, click <strong>Create Account</strong>. If already registered, select <strong>Sign In</strong>.
                </p>
              </div>

              {/* Step 2 */}
              <div className="p-3.5 rounded-2xl bg-purple-50/70 dark:bg-navy-950 border border-purple-200/60 dark:border-navy-800">
                <div className="flex items-center gap-2 mb-1.5 font-bold text-brand-purple dark:text-brand-violet">
                  <span className="w-5 h-5 rounded-full bg-brand-purple text-white flex items-center justify-center text-[10px]">2</span>
                  <span>Fill Required Credentials</span>
                </div>
                <ul className="text-slate-600 dark:text-slate-300 pl-7 space-y-1 text-[11px]">
                  <li>• <strong>Full Name:</strong> Enter your registered name.</li>
                  <li>• <strong>Email:</strong> Enter your student/institutional email (e.g., <code>name@charusat.edu.in</code>).</li>
                  <li>• <strong>Password:</strong> Enter your secure password.</li>
                  <li>• <strong>Target Role:</strong> Choose AI & Data Science, Full Stack, or Cloud & DevOps so the platform personalizes your data.</li>
                </ul>
              </div>

              {/* Step 3 */}
              <div className="p-3.5 rounded-2xl bg-indigo-50/70 dark:bg-navy-950 border border-indigo-200/60 dark:border-navy-800">
                <div className="flex items-center gap-2 mb-1.5 font-bold text-brand-indigo dark:text-brand-violet">
                  <span className="w-5 h-5 rounded-full bg-brand-indigo text-white flex items-center justify-center text-[10px]">3</span>
                  <span>Submit & Unlock Dashboard</span>
                </div>
                <p className="text-slate-600 dark:text-slate-300 pl-7 text-[11px]">
                  Click the main button to log in. The logo will smoothly move to the navbar, unlocking the <strong>Market Saturation Warning</strong>, <strong>Demand Skill Graph</strong>, <strong>Gap-to-Project Generator</strong>, and <strong>Resume Analyzer</strong>.
                </p>
              </div>

            </div>

            {/* Modal Footer with Autofill Convenience */}
            <div className="pt-4 border-t border-surface-border dark:border-navy-800 flex flex-col sm:flex-row items-center justify-between gap-3">
              <button
                type="button"
                onClick={handleAutofillDemo}
                className="w-full sm:w-auto px-4 py-2 rounded-xl bg-surface-subtle dark:bg-navy-850 hover:bg-slate-200/80 dark:hover:bg-navy-800 border border-surface-border dark:border-navy-700 text-xs font-semibold text-slate-700 dark:text-slate-200 flex items-center justify-center gap-1.5 transition-colors"
              >
                <KeyRound className="w-3.5 h-3.5 text-brand-blue dark:text-brand-violet" />
                <span>Autofill Sample Student Credentials</span>
              </button>

              <button
                type="button"
                onClick={() => setShowGuide(false)}
                className="w-full sm:w-auto px-5 py-2 rounded-xl bg-gradient-to-r from-brand-blue to-brand-purple hover:opacity-90 text-white font-bold text-xs transition-opacity"
              >
                Got It, Return to Login
              </button>
            </div>

          </div>
        </div>
      )}

      {/* Floating Transition Clone for the Logo to smoothly move to the Navbar */}
      {isTransitioning && (
        <div 
          className="fixed z-50 flex items-center gap-3 transition-all duration-700 ease-in-out"
          style={{
            top: '1rem',
            left: '1.5rem',
            transform: 'scale(0.95)',
          }}
        >
          <div className="w-11 h-11 rounded-2xl bg-white p-1 shadow-lg ring-2 ring-brand-blue">
            <img src={logoImg} alt="SkillOrbit" className="w-full h-full object-contain" />
          </div>
          <div>
            <span className="font-extrabold text-lg text-slate-900 dark:text-white block leading-tight">SkillOrbit</span>
            <span className="text-[10px] text-brand-blue dark:text-brand-violet font-bold">Find your fit. Build your future.</span>
          </div>
        </div>
      )}

      {/* College Project Footer */}
      <footer className="mt-8 text-center text-xs text-slate-500 relative z-10">
        AI Powered Job Market Intelligence • CHARUSAT DEPSTAR (5th Sem)
      </footer>

    </div>
  );
}
