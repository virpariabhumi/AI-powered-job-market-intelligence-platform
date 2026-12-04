import React, { useState } from 'react';
import { 
  Compass, 
  HelpCircle, 
  Layers, 
  Network, 
  AlertTriangle,
  FileText,
  Menu,
  X,
  LogOut
} from 'lucide-react';
import logoImg from '../assets/skillorbit-logo.png';
import ThemeToggle from './ThemeToggle';

export default function Navbar({ activeTab, setActiveTab, onOpenHelp, user, onLogout }) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navItems = [
    { id: 'overview', label: 'Overview', icon: Compass },
    { id: 'saturation', label: 'Market Saturation', icon: AlertTriangle },
    { id: 'skillgraph', label: 'Skill Graph', icon: Network },
    { id: 'projects', label: 'Gap-to-Project', icon: Layers },
    { id: 'resume', label: 'Resume Analyzer', icon: FileText },
  ];

  return (
    <header className="border-b border-surface-border dark:border-navy-800 bg-white/95 dark:bg-navy-950/90 backdrop-blur-xl sticky top-0 z-40 transition-colors duration-200 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 h-18 flex items-center justify-between">
        
        {/* Brand Logo & Tagline (Blue & Purple Ambient) */}
        <div 
          className="flex items-center gap-3 cursor-pointer select-none" 
          onClick={() => setActiveTab('overview')}
        >
          <div className="relative group">
            <div className="w-11 h-11 rounded-2xl bg-white p-1 flex items-center justify-center shadow-md shadow-brand-blue/20 ring-2 ring-brand-blue/40 dark:ring-brand-purple/40 group-hover:ring-brand-blue transition-all">
              <img 
                src={logoImg} 
                alt="SkillOrbit Logo" 
                className="w-full h-full object-contain"
              />
            </div>
            {/* Ambient subtle glow using Blue & Purple */}
            <div className="absolute -inset-1 rounded-2xl bg-gradient-to-r from-brand-blue via-brand-indigo to-brand-purple opacity-30 group-hover:opacity-60 blur transition-opacity -z-10"></div>
          </div>

          <div>
            <div className="flex items-center gap-2">
              <span className="font-black text-xl tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-brand-blue via-brand-indigo to-brand-purple dark:from-white dark:via-blue-200 dark:to-brand-violet">
                SkillOrbit
              </span>
              <span className="hidden sm:inline-block px-2 py-0.5 rounded-full text-[10px] font-bold bg-blue-500/10 text-brand-blue dark:text-brand-violet border border-blue-500/20">
                AI Platform
              </span>
            </div>
            <p className="text-[11px] text-slate-500 dark:text-slate-400 font-medium tracking-wide">
              Find your fit. Build your future.
            </p>
          </div>
        </div>

        {/* Desktop Navigation Tabs (Blue & Purple Active Gradients) */}
        <nav className="hidden lg:flex items-center gap-1 bg-surface-subtle dark:bg-navy-900/90 p-1.5 rounded-2xl border border-surface-border dark:border-navy-800 shadow-inner transition-colors">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                onClick={() => setActiveTab(item.id)}
                className={`flex items-center gap-2 px-3.5 py-1.5 rounded-xl text-xs font-semibold transition-all duration-200 ${
                  isActive 
                    ? 'bg-gradient-to-r from-brand-blue to-brand-purple text-white shadow-md shadow-indigo-500/25' 
                    : 'text-slate-600 dark:text-slate-400 hover:text-brand-blue dark:hover:text-white hover:bg-white/90 dark:hover:bg-navy-850'
                }`}
              >
                <Icon className={`w-3.5 h-3.5 ${isActive ? 'text-white' : 'text-slate-400 dark:text-slate-400'}`} />
                <span>{item.label}</span>
              </button>
            );
          })}
        </nav>

        {/* Right Action Icons: Help + Theme Toggle + User Profile + Logout */}
        <div className="flex items-center gap-2.5 sm:gap-3">
          
          {/* Instant Help Assistant Trigger */}
          <button
            onClick={onOpenHelp}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold text-slate-700 dark:text-slate-200 bg-white dark:bg-navy-900 border border-surface-border dark:border-navy-800 hover:border-brand-blue dark:hover:border-brand-purple hover:text-brand-blue dark:hover:text-brand-violet transition-all shadow-sm group"
            title="Instant guidance & help"
          >
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-brand-violet opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-brand-blue"></span>
            </span>
            <HelpCircle className="w-3.5 h-3.5 text-brand-blue dark:text-brand-violet group-hover:rotate-12 transition-transform" />
            <span className="hidden sm:inline">Instant Help</span>
          </button>

          {/* Theme Toggle Button */}
          <ThemeToggle />

          {/* User Profile Pill */}
          <div className="hidden sm:flex items-center gap-2 px-3 py-1.5 rounded-xl bg-white dark:bg-navy-900 border border-surface-border dark:border-navy-800 text-xs shadow-sm">
            <div className="w-5 h-5 rounded-full bg-brand-blue/15 border border-brand-blue/40 flex items-center justify-center text-brand-blue dark:text-brand-violet font-bold text-[10px]">
              {user?.name ? user.name.charAt(0) : 'U'}
            </div>
            <span className="font-medium text-slate-700 dark:text-slate-200 truncate max-w-[110px]">
              {user?.name || 'Student'}
            </span>
          </div>

          {/* Log Out */}
          <button
            onClick={onLogout}
            className="p-2 rounded-xl text-slate-400 hover:text-rose-500 hover:bg-rose-50 dark:hover:bg-navy-900 border border-transparent hover:border-rose-200 dark:hover:border-navy-800 transition-colors"
            title="Log Out / Switch Account"
          >
            <LogOut className="w-4 h-4" />
          </button>

          {/* Mobile hamburger menu toggle */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="lg:hidden p-2 rounded-xl text-slate-600 dark:text-slate-400 hover:text-brand-blue dark:hover:text-white bg-white dark:bg-navy-900 border border-surface-border dark:border-navy-800 shadow-sm"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden border-t border-surface-border dark:border-navy-800 bg-white dark:bg-navy-950 px-4 py-3 space-y-1.5 transition-colors">
          <div className="flex items-center justify-between pb-2 mb-2 border-b border-surface-border dark:border-navy-800">
            <span className="text-xs font-medium text-slate-500 dark:text-slate-400">Theme</span>
            <ThemeToggle showLabel={true} />
          </div>
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                onClick={() => {
                  setActiveTab(item.id);
                  setMobileMenuOpen(false);
                }}
                className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-all ${
                  isActive 
                    ? 'bg-gradient-to-r from-brand-blue to-brand-purple text-white shadow-md' 
                    : 'text-slate-600 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-navy-900 hover:text-brand-blue dark:hover:text-white'
                }`}
              >
                <Icon className="w-4 h-4" />
                <span>{item.label}</span>
              </button>
            );
          })}
        </div>
      )}
    </header>
  );
}
