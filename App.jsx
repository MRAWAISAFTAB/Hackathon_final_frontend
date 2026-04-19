import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AnimatePresence } from 'framer-motion';
import { AppProvider, useApp } from './context/AppContext';
import Navbar from './components/Navbar';

// Page Imports
import LandingPage from './pages/LandingPage';
import Login from './pages/Login';
import Dashboard from './pages/Dashboard';
import Explore from './pages/Explore';
import CreateRequest from './pages/CreateRequest';
import RequestDetail from './pages/RequestDetail';
import AICenter from './pages/AICenter';
import Leaderboard from './pages/Leaderboard';
import Messages from './pages/Messages';
import Notifications from './pages/Notifications';
import Profile from './pages/Profile';
import Onboarding from './pages/Onboarding';

// Protected route wrapper
const ProtectedRoute = ({ children }) => {
  const { currentUser } = useApp();
  if (!currentUser) return <Navigate to="/auth" replace />;
  return children;
};

const AppContent = () => {
  return (
    <Router>
      <div className="min-h-screen bg-landing-gradient font-outfit text-dark-green selection:bg-primary/20 p-3 md:p-5">
        <div className="max-w-[1400px] mx-auto bg-white rounded-[2rem] shadow-2xl shadow-black/5 min-h-[95vh] relative overflow-hidden border border-white/40">
          <Navbar />
          
          <main>
            <AnimatePresence mode="wait">
              <Routes>
                {/* Public */}
                <Route path="/" element={<LandingPage />} />
                <Route path="/auth" element={<Login />} />
                <Route path="/onboarding" element={<Onboarding />} />
                <Route path="/explore" element={<Explore />} />
                <Route path="/leaderboard" element={<Leaderboard />} />
                <Route path="/ai-center" element={<AICenter />} />
                <Route path="/request/:id" element={<RequestDetail />} />

                {/* Protected */}
                <Route path="/dashboard" element={<ProtectedRoute><Dashboard /></ProtectedRoute>} />
                <Route path="/create" element={<ProtectedRoute><CreateRequest /></ProtectedRoute>} />
                <Route path="/create-request" element={<ProtectedRoute><CreateRequest /></ProtectedRoute>} />
                <Route path="/messages" element={<ProtectedRoute><Messages /></ProtectedRoute>} />
                <Route path="/notifications" element={<ProtectedRoute><Notifications /></ProtectedRoute>} />
                <Route path="/profile" element={<ProtectedRoute><Profile /></ProtectedRoute>} />
                
                <Route path="*" element={<Navigate to="/" />} />
              </Routes>
            </AnimatePresence>
          </main>

          <footer className="px-8 py-6 border-t border-gray-50 flex justify-center">
            <p className="text-[10px] font-black text-gray-300 uppercase tracking-[0.25em] text-center leading-relaxed">
              HelpHub AI — community support platform · Express + SQLite backend · React/Vite frontend
            </p>
          </footer>
        </div>
      </div>
    </Router>
  );
};

function App() {
  return (
    <AppProvider>
      <AppContent />
    </AppProvider>
  );
}

export default App;
