import React, { useState, useEffect } from 'react';
import { ThemeProvider } from './context/ThemeContext';
import Navbar from './components/Navbar';
import Overview from './components/Overview';
import MarketSaturation from './components/MarketSaturation';
import SkillGraph from './components/SkillGraph';
import GapToProject from './components/GapToProject';
import ResumeAnalyzer from './components/ResumeAnalyzer';
import HelpDrawer from './components/HelpDrawer';
import AuthScreen from './components/AuthScreen';
import Chatbot from './components/Chatbot/Chatbot';
import { fetchRoles } from './services/api';

function AppContent() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [isTransitioning, setIsTransitioning] = useState(false);
  const [currentUser, setCurrentUser] = useState(null);
  
  const [activeTab, setActiveTab] = useState('overview');
  const [selectedRole, setSelectedRole] = useState('Data Scientist');
  const [rolesData, setRolesData] = useState(null);
  const [detectedMissingSkills, setDetectedMissingSkills] = useState([]);
  const [isHelpOpen, setIsHelpOpen] = useState(false);

  // Load canonical roles from FastAPI backend once on mount
  useEffect(() => {
    let isMounted = true;
    fetchRoles()
      .then((data) => {
        if (isMounted && data?.roles?.length) {
          setRolesData(data);
        }
      })
      .catch(() => {
        // Fallback to local mock data if backend is offline
      });
    return () => {
      isMounted = false;
    };
  }, []);

  // Reset resume-derived missing skills when switching target roles
  const handleSelectRole = (role) => {
    setSelectedRole(role);
    setDetectedMissingSkills([]);
  };

  // Smooth logo transition handler
  const handleLogin = (userData) => {
    setCurrentUser(userData);
    if (userData.role) {
      setSelectedRole(userData.role);
    }
    setIsTransitioning(true);

    // After smooth transition animation completes, switch to full dashboard
    setTimeout(() => {
      setIsAuthenticated(true);
      setIsTransitioning(false);
    }, 600);
  };

  const handleLogout = () => {
    setIsAuthenticated(false);
    setCurrentUser(null);
    setActiveTab('overview');
  };

  // If not authenticated, render the dedicated Auth Screen
  if (!isAuthenticated) {
    return (
      <AuthScreen 
        onLogin={handleLogin} 
        isTransitioning={isTransitioning} 
      />
    );
  }

  // Once authenticated, render dashboard with dual-theme background and header
  return (
    <div className="min-h-screen bg-surface-light dark:bg-navy-950 text-slate-800 dark:text-slate-100 flex flex-col justify-between selection:bg-brand-indigo selection:text-white transition-colors duration-200">
      
      {/* Top Navigation with stable logo, tabs, theme toggle, profile, and instant help */}
      <Navbar 
        activeTab={activeTab} 
        setActiveTab={setActiveTab} 
        onOpenHelp={() => setIsHelpOpen(true)}
        user={currentUser}
        onLogout={handleLogout}
      />

      {/* Main View Container */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 py-8 flex-1 w-full">
        {activeTab === 'overview' && (
          <Overview 
            selectedRole={selectedRole} 
            setSelectedRole={handleSelectRole} 
            setActiveTab={setActiveTab} 
            onOpenHelp={() => setIsHelpOpen(true)}
            user={currentUser}
            rolesData={rolesData}
          />
        )}

        {activeTab === 'saturation' && (
          <MarketSaturation selectedRole={selectedRole} />
        )}

        {activeTab === 'skillgraph' && (
          <SkillGraph selectedRole={selectedRole} />
        )}

        {activeTab === 'projects' && (
          <GapToProject
            selectedRole={selectedRole}
            missingSkills={detectedMissingSkills}
            onClearMissingSkills={() => setDetectedMissingSkills([])}
          />
        )}

        {activeTab === 'resume' && (
          <ResumeAnalyzer 
            selectedRole={selectedRole} 
            onNavigateToProjects={() => setActiveTab('projects')}
            onMissingSkillsDetected={setDetectedMissingSkills}
          />
        )}
      </main>

      {/* Instant Help & Context-Aware Assistant Drawer */}
      <HelpDrawer 
        isOpen={isHelpOpen} 
        onClose={() => setIsHelpOpen(false)}
        activeTab={activeTab}
        onSelectTab={setActiveTab}
      />

      {/* AI Career Assistant — floating chatbot (fixed bottom-right) */}
      <Chatbot selectedRole={selectedRole} />

      {/* Modern Minimal Footer with Blue-Purple Palette Accents */}
      <footer className="border-t border-surface-border dark:border-navy-800 bg-white/90 dark:bg-navy-950/80 backdrop-blur-md py-6 text-center text-xs text-slate-500 dark:text-slate-400 transition-colors">
        <div className="max-w-7xl mx-auto px-6 flex flex-col sm:flex-row items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <span className="font-bold bg-clip-text text-transparent bg-gradient-to-r from-brand-blue to-brand-purple">SkillOrbit</span>
            <span>•</span>
            <span className="text-slate-600 dark:text-slate-400">Find your fit. Build your future.</span>
          </div>
          <p className="text-slate-500 dark:text-slate-400">
            AI Powered Job Market Intelligence • CHARUSAT DEPSTAR (5th Sem)
          </p>
        </div>
      </footer>

    </div>
  );
}

export default function App() {
  return (
    <ThemeProvider>
      <AppContent />
    </ThemeProvider>
  );
}
