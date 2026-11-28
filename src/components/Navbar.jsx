import React, { useState, useEffect } from 'react';
import { NavLink, useLocation } from 'react-router-dom';
import { useSupabase } from '../context/SupabaseContext';
import { useTheme } from '../context/ThemeContext';

export default function Navbar() {
  const { pathname } = useLocation();
  const { fetchCafes } = useSupabase();
  const { isDark, toggleTheme } = useTheme();
  const [firstCafeId, setFirstCafeId] = useState('1');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [sessionCafeId, setSessionCafeId] = useState(() => localStorage.getItem('admin_session_cafe_id'));

  useEffect(() => {
    const handleStorageChange = () => {
      setSessionCafeId(localStorage.getItem('admin_session_cafe_id'));
    };
    window.addEventListener('storage', handleStorageChange);
    const timer = setInterval(handleStorageChange, 1000);
    return () => {
      window.removeEventListener('storage', handleStorageChange);
      clearInterval(timer);
    };
  }, []);

  useEffect(() => {
    const loadFirstCafe = async () => {
      try {
        const cafes = await fetchCafes();
        if (cafes && cafes.length > 0) {
          const activeCafe = cafes.find(c => c.is_activated !== false) || cafes[0];
          setFirstCafeId(activeCafe.id);
        }
      } catch (e) {
        console.error('Error fetching cafes for navbar:', e);
      }
    };
    loadFirstCafe();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Close mobile menu on route change
  useEffect(() => {
    setMobileMenuOpen(false);
  }, [pathname]);

  if (pathname.startsWith('/table/')) return null;

  return (
    <nav className="debug-navbar">
      <div className="nav-inner">
        <div className="nav-logo">
          <span className="nav-brand-mark" aria-hidden="true">
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
              <rect x="3" y="3" width="7" height="7" rx="1.5" />
              <rect x="14" y="3" width="7" height="7" rx="1.5" />
              <rect x="3" y="14" width="7" height="7" rx="1.5" />
              <path d="M14 14h3v3h-3zM20 14v7M14 20h3" />
            </svg>
          </span>
          <div className="nav-brand-text">
            <strong>TableFlow QR</strong>
            <span className="nav-brand-tag">Smart Cafe Ordering &amp; POS</span>
          </div>
        </div>

        {/* Mobile hamburger button */}
        <button 
          className={`hamburger-btn ${mobileMenuOpen ? 'open' : ''}`}
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          aria-label="Toggle menu"
        >
          <span className="bar"></span>
          <span className="bar"></span>
          <span className="bar"></span>
        </button>

        <div 
          className={`mobile-backdrop ${mobileMenuOpen ? 'open' : ''}`}
          onClick={() => setMobileMenuOpen(false)}
          aria-hidden="true"
        />

        <div className={`nav-right ${mobileMenuOpen ? 'mobile-open' : ''}`}>
          <div className="nav-links">
            <NavLink 
              to="/admin" 
              className={({ isActive }) => `nav-link-item ${isActive ? 'active' : ''}`}
            >
              🔑 Admin
            </NavLink>
            <NavLink 
              to="/waiter" 
              className={({ isActive }) => `nav-link-item ${isActive ? 'active' : ''}`}
            >
              👨‍🍳 Waiter
            </NavLink>
            <NavLink 
              to={`/table/4?cafe=${sessionCafeId || firstCafeId}`} 
              className={({ isActive }) => `nav-link-item ${isActive ? 'active' : ''}`}
            >
              📱 Customer
            </NavLink>
          </div>

          {/* Theme Toggle Switch */}
          <button 
            className="theme-toggle-btn"
            onClick={toggleTheme}
            aria-label="Toggle light/dark theme"
            title={isDark ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
          >
            <span className="toggle-icon">{isDark ? '🌙' : '☀️'}</span>
            <span className="toggle-label">{isDark ? 'Dark' : 'Light'}</span>
          </button>
        </div>
      </div>
    </nav>
  );
}
