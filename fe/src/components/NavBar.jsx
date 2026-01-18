import React, { useState, useEffect, useRef } from 'react';
import { Menu, X, Search, Compass, ChevronRight, LogOut, User } from 'lucide-react';
import { useAuthStore } from '../store/authStore';
import { Link, useNavigate } from 'react-router-dom';
import Avatar from '../components/Avtar';
import { motion, AnimatePresence } from "framer-motion";

export default function GeologicalNavbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isUserMenuOpen, setIsUserMenuOpen] = useState(false);
  const [isLargeScreen, setIsLargeScreen] = useState(window.innerWidth > 912);
  const [searchQuery, setSearchQuery] = useState(''); // Search State
  
  const userMenuRef = useRef(null);
  const navigate = useNavigate();
  const { user, logout } = useAuthStore();

  const toggleMenu = () => setIsMenuOpen(!isMenuOpen);
  const toggleUserMenu = () => setIsUserMenuOpen(!isUserMenuOpen);

  const handleLogout = () => {
    logout();
    setIsMenuOpen(false);
    setIsUserMenuOpen(false);
  };

  // --- Search Logic ---
  const handleSearch = (e) => {
    // Trigger search on Enter key
    if (e.key === 'Enter' && searchQuery.trim() !== '') {
      executeSearch();
    }
  };

  const executeSearch = () => {
    if (searchQuery.trim()) {
      // Navigates to /search?q=your_query
      navigate(`/search?q=${encodeURIComponent(searchQuery.trim())}`);
      setSearchQuery(''); // Optional: clear input after search
      setIsMenuOpen(false); // Close mobile menu if it was open
    }
  };

  // Click Outside logic for User Dropdown
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (isUserMenuOpen && userMenuRef.current && !userMenuRef.current.contains(event.target)) {
        setIsUserMenuOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, [isUserMenuOpen]);

  // Sync state with exact 912px breakpoint
  useEffect(() => {
    const handleResize = () => {
      setIsLargeScreen(window.innerWidth > 912);
      if (window.innerWidth > 912) setIsMenuOpen(false);
    };
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const dashboardRoute = user?.role === 'admin' ? '/admin-panel' : user?.role === 'user' ? '/user-dashboard' : user?.role === 'super-admin' ? '/super-admin-panel' : '/';

  return (
    <nav className="bg-gradient-to-br from-blue-300 via-blue-100 backdrop-blur-md shadow-lg w-full top-0 z-[40000] relative">
      <div className="max-w-7xl mx-auto px-4 lg:px-8">
        <div className="flex justify-between items-center h-16">
          
          {/* 1. LOGO SECTION */}
          <Link to="/" className="flex items-center group cursor-pointer flex-shrink-0">
            <Compass className="w-7 h-7 text-emerald-500 mr-2 transition-transform duration-500 group-hover:rotate-180" />
            <span className="bg-gradient-to-r from-emerald-600 to-blue-700 bg-clip-text text-transparent text-xl font-bold tracking-tight">
              {isLargeScreen ? 'GeoSurvey.Com' : 'GeoSurvey'}
            </span>
          </Link>

          {/* 2. DESKTOP NAVIGATION (Hidden <= 912px) */}
          <div className="hidden min-[913px]:flex items-center space-x-1 xl:space-x-4">
            {['Home', 'Equipments', 'Projects', 'LMS', 'Contact'].map((item) => (
              <Link
                key={item}
                to={item === 'Home' ? '/' : `/${item.toLowerCase()}`}
                className="px-3 py-2 text-sm font-semibold text-slate-700 hover:text-emerald-600 transition-colors relative group"
              >
                {item}
                <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-emerald-500 group-hover:w-full transition-all duration-300"></span>
              </Link>
            ))}
          </div>

          {/* 3. RIGHT SIDE: SEARCH & AUTH */}
          <div className="flex items-center space-x-3">
            
            {/* Desktop Search */}
            <div className="hidden min-[1100px]:block relative">
              <input
                type="text"
                placeholder="Quick search..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                onKeyDown={handleSearch}
                className="w-40 xl:w-60 bg-white/50 border border-slate-300 rounded-full py-1.5 pl-9 pr-4 text-sm focus:w-72 transition-all outline-none focus:border-emerald-500 focus:bg-white"
              />
              <Search 
                className="absolute left-3 top-2 w-4 h-4 text-slate-400 cursor-pointer hover:text-emerald-500" 
                onClick={executeSearch}
              />
            </div>

            {/* User Profile / Auth Buttons */}
            {user ? (
              <div className="hidden min-[913px]:block relative" ref={userMenuRef}>
                <button 
                  onClick={toggleUserMenu}
                  className="flex items-center p-1 rounded-full hover:bg-white/40 transition-all border border-transparent hover:border-white/50"
                >
                  <Avatar fname={user.firstName} lname={user.lastName} size={32} />
                  <span className="ml-2 text-sm font-bold text-slate-800">{user.firstName}</span>
                </button>

                <AnimatePresence>
                  {isUserMenuOpen && (
                    <motion.div
                      initial={{ opacity: 0, y: 10, scale: 0.95 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, y: 10, scale: 0.95 }}
                      className="absolute right-0 mt-2 w-56 bg-white rounded-2xl shadow-2xl border border-slate-100 p-2 z-[110]"
                    >
                      <Link to={dashboardRoute} className="flex items-center gap-3 px-4 py-3 text-sm text-slate-600 hover:bg-emerald-50 hover:text-emerald-700 rounded-xl transition-colors">
                        <User className="w-4 h-4" /> Dashboard
                      </Link>
                      <button 
                        onClick={handleLogout}
                        className="flex w-full items-center gap-3 px-4 py-3 text-sm text-red-500 hover:bg-red-50 rounded-xl transition-colors"
                      >
                        <LogOut className="w-4 h-4" /> Logout
                      </button>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            ) : (
              <div className="hidden min-[913px]:flex items-center space-x-2">
                <Link to="/login" className="px-5 py-2 text-sm font-bold text-slate-700 hover:text-emerald-600 transition-colors">Login</Link>
                <Link to="/signup" className="px-5 py-2 text-sm font-bold bg-emerald-500 text-white rounded-full shadow-lg shadow-emerald-200 hover:bg-emerald-600 transition-all active:scale-95">Sign Up</Link>
              </div>
            )}

            {/* 4. MOBILE HAMBURGER */}
            <button
              onClick={toggleMenu}
              className="min-[913px]:hidden p-2 text-slate-800 hover:bg-white/30 rounded-xl transition-all"
            >
              {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* 5. MOBILE OVERLAY MENU */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="min-[913px]:hidden bg-white/95 backdrop-blur-xl border-t border-slate-200 shadow-2xl overflow-hidden"
          >
            <div className="p-6 space-y-4">
              {/* Mobile Search */}
              <div className="relative">
                <input 
                  type="text" 
                  placeholder="Search projects or tools..." 
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  onKeyDown={handleSearch}
                  className="w-full bg-slate-100 rounded-xl py-3 pl-10 pr-4 text-sm outline-none focus:ring-2 focus:ring-emerald-500/20" 
                />
                <Search className="absolute left-3 top-3.5 w-4 h-4 text-slate-400" />
              </div>

              {/* Mobile Links */}
              <nav className="grid grid-cols-1 gap-1">
                {['Home', 'Equipments', 'Projects', 'LMS', 'Contact'].map((item) => (
                  <Link
                    key={item}
                    to={item === 'Home' ? '/' : `/${item.toLowerCase()}`}
                    onClick={() => setIsMenuOpen(false)}
                    className="flex justify-between items-center p-4 rounded-xl hover:bg-emerald-50 text-slate-700 font-semibold hover:text-emerald-600 transition-all"
                  >
                    {item} <ChevronRight className="w-4 h-4" />
                  </Link>
                ))}
              </nav>

              {/* Mobile Auth/Profile Footer */}
              <div className="pt-4 border-t border-slate-100">
                {user ? (
                  <div className="space-y-3">
                    <div className="flex items-center p-3 bg-slate-50 rounded-2xl">
                      <Avatar fname={user.firstName} lname={user.lastName} size={44} />
                      <div className="ml-3">
                        <p className="text-slate-900 font-bold">{user.firstName} {user.lastName}</p>
                        <p className="text-slate-500 text-xs uppercase tracking-wider">{user.role}</p>
                      </div>
                    </div>
                    <div className="grid grid-cols-2 gap-3">
                      <Link to={dashboardRoute} onClick={() => setIsMenuOpen(false)} className="py-3 text-center bg-slate-100 text-slate-700 rounded-xl font-bold">Profile</Link>
                      <button onClick={handleLogout} className="py-3 text-center bg-red-50 text-red-500 rounded-xl font-bold">Logout</button>
                    </div>
                  </div>
                ) : (
                  <div className="grid grid-cols-2 gap-3">
                    <Link to="/login" onClick={() => setIsMenuOpen(false)} className="py-3 text-center border border-slate-200 text-slate-700 rounded-xl font-bold">Login</Link>
                    <Link to="/signup" onClick={() => setIsMenuOpen(false)} className="py-3 text-center bg-emerald-500 text-white rounded-xl font-bold shadow-lg shadow-emerald-100">Sign Up</Link>
                  </div>
                )}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}