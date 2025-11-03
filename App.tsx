import React, { useState, useCallback } from 'react';
import AssessmentTool from './components/AssessmentTool';
import ResultsPage from './components/ResultsPage';
import EntryPage from './components/EntryPage';
import Dashboard from './components/Dashboard';
import AdminDashboard from './components/admin/AdminDashboard'; // Import the new Admin Dashboard
import { Answers } from './types';

interface AssessmentResult {
  score: number;
  answers: Answers;
}

const App: React.FC = () => {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [isAdminLoggedIn, setIsAdminLoggedIn] = useState(false); // New state for admin
  const [appState, setAppState] = useState<'entry' | 'assessment' | 'results'>('entry');
  const [assessmentResult, setAssessmentResult] = useState<AssessmentResult | null>(null);
  const [loading, setLoading] = useState(false);

  const handleAssessmentComplete = useCallback((result: AssessmentResult) => {
    setAssessmentResult(result);
    setAppState('results');
  }, []);

  const handleRetake = useCallback(() => {
    setAssessmentResult(null);
    setAppState('assessment');
  }, []);
  
  const handleLogin = useCallback(() => {
    setIsLoggedIn(true);
  }, []);

  const handleAdminLogin = useCallback(() => {
    setIsAdminLoggedIn(true);
  }, []);

  const handleLogout = async () => {
    setIsLoggedIn(false);
    setAppState('entry');
  };

  const handleAdminLogout = () => {
    setIsAdminLoggedIn(false);
    setAppState('entry');
  };

  const renderUnauthenticatedView = () => {
    switch (appState) {
      case 'assessment':
        return <AssessmentTool onComplete={handleAssessmentComplete} />;
      case 'results':
        return <ResultsPage result={assessmentResult!} onRetake={handleRetake} onJoin={handleLogin} />;
      case 'entry':
      default:
        return <EntryPage onLogin={handleLogin} onAdminLogin={handleAdminLogin} onAssess={() => setAppState('assessment')} />;
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-gray-light">
        <div className="w-16 h-16 border-4 border-gold border-t-transparent rounded-full animate-spin"></div>
      </div>
    );
  }

  const renderContent = () => {
    if (isAdminLoggedIn) {
      return <AdminDashboard onLogout={handleAdminLogout} />;
    }
    if (isLoggedIn) {
      return <Dashboard onLogout={handleLogout} />;
    }
    return renderUnauthenticatedView();
  }

  return (
    <div className="bg-gray-light min-h-screen">
      {renderContent()}
    </div>
  );
};

export default App;