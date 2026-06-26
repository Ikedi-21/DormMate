import React, { useState } from 'react';
import { BrowserRouter, Routes, Route, Navigate, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'motion/react';
import { UserRole } from './types';

// Components
import Sidebar from './layouts/Sidebar';
import Navbar from './layouts/Navbar';
import StudentPortal from './pages/StudentPortal';
import AdminDashboard from './pages/AdminDashboard';
import MaintenancePage from './pages/MaintenancePage';
import AnnouncementsPage from './pages/AnnouncementsPage';
import MapPage from './pages/MapPage';
import StudentDirectoryPage from './pages/StudentDirectoryPage';
import LandingPage from './pages/LandingPage';
import LoginPage from './pages/LoginPage';
import SignupPage from './pages/SignupPage';
import ProfilePage from './pages/ProfilePage';

function AppContent() {
  const [role, setRole] = useState<UserRole>('student');
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [isSidebarOpen, setSidebarOpen] = useState(true);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const location = useLocation();

  const handleLogin = (selectedRole: UserRole) => {
    setRole(selectedRole);
    setIsAuthenticated(true);
  };

  // Close mobile menu on route change
  React.useEffect(() => {
    setIsMobileMenuOpen(false);
  }, [location.pathname]);

  // If not authenticated, show public routes without sidebar/navbar
  if (!isAuthenticated) {
    return (
      <AnimatePresence mode="wait">
        <Routes location={location}>
          <Route path="/welcome" element={<LandingPage />} />
          <Route path="/login" element={<LoginPage onLogin={handleLogin} />} />
          <Route path="/signup" element={<SignupPage />} />
          <Route path="*" element={<Navigate to="/welcome" replace />} />
        </Routes>
      </AnimatePresence>
    );
  }

  return (
    <div className="flex h-screen overflow-hidden bg-slate-50">
      {/* Sidebar - Desktop & Tablet */}
      <div className="hidden lg:block shrink-0">
        <Sidebar 
          role={role} 
          setRole={setRole} 
          isOpen={isSidebarOpen}
          setIsOpen={setSidebarOpen}
          onLogout={() => {
            setIsAuthenticated(false);
            setRole('student');
          }}
        />
      </div>

      {/* Sidebar - Mobile Drawer */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <>
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsMobileMenuOpen(false)}
              className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm z-50 lg:hidden"
            />
            <motion.div 
              initial={{ x: '-100%' }}
              animate={{ x: 0 }}
              exit={{ x: '-100%' }}
              transition={{ type: 'spring', damping: 25, stiffness: 200 }}
              className="fixed inset-y-0 left-0 z-50 lg:hidden"
            >
              <Sidebar 
                role={role} 
                setRole={setRole} 
                isOpen={true}
                setIsOpen={() => {}}
                onLogout={() => {
                  setIsAuthenticated(false);
                  setRole('student');
                }}
              />
            </motion.div>
          </>
        )}
      </AnimatePresence>

      <main className="flex-1 flex flex-col min-w-0 relative">
        <Navbar 
          setSidebarOpen={setSidebarOpen}
          setIsMobileMenuOpen={setIsMobileMenuOpen}
          role={role}
        />
        
        <div className="flex-1 overflow-y-auto p-6 md:px-12 md:pt-12 md:pb-8">
          <AnimatePresence mode="wait">
            <motion.div
              key={location.pathname}
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 10 }}
              transition={{ duration: 0.15, ease: "easeOut" }}
              className="max-w-7xl mx-auto w-full"
            >
              <Routes location={location}>
                {/* Student Routes */}
                <Route path="/" element={<StudentPortal />} />
                <Route path="/maintenance" element={<MaintenancePage />} />
                <Route path="/announcements" element={<AnnouncementsPage />} />
                <Route path="/map" element={<MapPage />} />
                <Route path="/profile" element={<ProfilePage />} />
                
                {/* Admin Routes */}
                <Route path="/admin" element={<AdminDashboard />} />
                <Route path="/admin/students" element={<StudentDirectoryPage />} />
                <Route path="/admin/requests" element={<MaintenancePage />} />
                <Route path="/admin/news" element={<AnnouncementsPage />} />

                {/* Fallback */}
                <Route path="*" element={<Navigate to="/" replace />} />
              </Routes>
            </motion.div>
          </AnimatePresence>
        </div>
      </main>
    </div>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <AppContent />
    </BrowserRouter>
  );
}
