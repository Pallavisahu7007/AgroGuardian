import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Link, useLocation, Navigate } from 'react-router-dom';

// Pages & Components
import Home from './pages/Home';
import Detection from './pages/Detection';
import History from './pages/History';
import Marketplace from './pages/Marketplace';
import Auth from './pages/Auth';
import Navbar from './components/Navbar';
import SplashScreen from './components/SplashScreen';
import Dashboard from './pages/Dashboard';
import Settings from './pages/Settings';
import { Home as HomeIcon, Scan, ShoppingBag } from 'lucide-react';

/**
 * UPDATED: NavigationWrapper
 * Removed the !isLoggedIn check so it shows for Guests too.
 */
function NavigationWrapper() {
  const location = useLocation();

  // Hide ONLY on the Auth page to keep the login screen clean
  if (location.pathname === '/auth') return null;

  return (
    <footer className="fixed bottom-0 left-0 right-0 bg-white/90 backdrop-blur-xl border-t border-gray-100 flex justify-around items-end pb-6 pt-2 z-[100] shadow-[0_-10px_25px_rgba(0,0,0,0.05)]">
      <Link to="/" className="flex flex-col items-center min-w-[64px] transition-all active:scale-90">
        <HomeIcon 
          size={24} 
          className={`transition-colors duration-300 ${location.pathname === '/' ? 'text-green-600' : 'text-gray-400'}`} 
        />
        <span className={`text-[10px] mt-1 font-black uppercase tracking-tighter ${location.pathname === '/' ? 'text-green-600' : 'text-gray-400'}`}>
          Home
        </span>
      </Link>

      <Link to="/detect" className="flex flex-col items-center -mt-10 relative group">
        <div className="absolute inset-0 bg-green-500/20 rounded-full blur-xl group-active:blur-lg transition-all"></div>
        <div className="relative bg-green-600 text-white p-5 rounded-full border-[6px] border-slate-50 shadow-2xl shadow-green-200 active:scale-95 active:bg-green-700 transition-all duration-200">
          <Scan size={28} strokeWidth={2.5} />
        </div>
        <span className="text-[10px] mt-2 font-black text-green-700 uppercase tracking-[0.1em]">Scan</span>
      </Link>

      <Link to="/marketplace" className="flex flex-col items-center min-w-[64px] transition-all active:scale-90">
        <ShoppingBag 
          size={24} 
          className={`transition-colors duration-300 ${location.pathname === '/marketplace' ? 'text-green-600' : 'text-gray-400'}`} 
        />
        <span className={`text-[10px] mt-1 font-black uppercase tracking-tighter ${location.pathname === '/marketplace' ? 'text-green-600' : 'text-gray-400'}`}>
          Shop
        </span>
      </Link>
    </footer>
  );
}

function App() {
  const [loading, setLoading] = useState(true);
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  useEffect(() => {
    const authStatus = localStorage.getItem('isLoggedIn') === 'true';
    setIsLoggedIn(authStatus);
    const timer = setTimeout(() => setLoading(false), 3000);
    return () => clearTimeout(timer);
  }, []);

  const handleLogout = () => {
    localStorage.clear();
    setIsLoggedIn(false);
  };

  if (loading) return <SplashScreen onFinish={() => setLoading(false)} />;

  return (
    <Router>
      <div className="h-screen flex flex-col bg-slate-50 font-sans text-gray-900 overflow-hidden">
        
        {/* UPDATED: Navbar shows for everyone except on Auth page */}
        <div className="shrink-0 z-50">
          <Routes>
            <Route path="/auth" element={null} />
            <Route path="*" element={<Navbar onLogout={handleLogout} isLoggedIn={isLoggedIn} />} />
          </Routes>
        </div>

        <main className="flex-1 overflow-y-auto pb-32">
          <div className="max-w-md mx-auto px-4 pt-2">
            <Routes>
              <Route path="/" element={<Home />} />
              <Route 
                path="/auth" 
                element={!isLoggedIn ? <Auth onLogin={() => setIsLoggedIn(true)} /> : <Navigate to="/" replace />} 
              />
              <Route path="/detect" element={<Detection />} />
              <Route path="/marketplace" element={<Marketplace />} />
              
              {/* Strictly Private */}
              <Route path="/history" element={isLoggedIn ? <History /> : <Navigate to="/auth" replace />} />
              <Route path="/dashboard" element={isLoggedIn ? <Dashboard /> : <Navigate to="/auth" replace />} />
              <Route path="*" element={<Navigate to="/" replace />} />
              <Route path="/settings" element={<Settings />} />
            </Routes>
          </div>
        </main>

        {/* UPDATED: Footer shows for everyone now */}
        <NavigationWrapper />
        
      </div>
    </Router>
  );
}

export default App;