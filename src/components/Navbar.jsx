import React, { useState, useEffect } from 'react';
import { NavLink, useLocation } from 'react-router-dom';
import { useSupabase } from '../context/SupabaseContext';
import { useTheme } from '../context/ThemeContext';
import { BrandLogo, IconKey, IconUtensils, IconPhone, IconSun, IconMoon } from './Icons';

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
          <span className="nav-brand-logo-wrap">
            <BrandLogo size={36} />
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
              <IconKey size={16} />
              <span>Admin</span>
            </NavLink>
            <NavLink 
              to="/waiter" 
              className={({ isActive }) => `nav-link-item ${isActive ? 'active' : ''}`}
            >
              <IconUtensils size={16} />
              <span>Waiter</span>
            </NavLink>
            <NavLink 
              to={`/table/4?cafe=${sessionCafeId || firstCafeId}`} 
              className={({ isActive }) => `nav-link-item ${isActive ? 'active' : ''}`}
            >
              <IconPhone size={16} />
              <span>Customer</span>
            </NavLink>
          </div>

          {/* Light / Dark Mode Sliding Switch */}
          <button
            type="button"
            role="switch"
            aria-checked={isDark}
            className={`theme-switch ${isDark ? 'is-dark' : ''}`}
            onClick={toggleTheme}
            aria-label={isDark ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
            title={isDark ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
          >
            <span className="theme-switch-icon sun"><IconSun size={14} /></span>
            <span className="theme-switch-icon moon"><IconMoon size={14} /></span>
            <span className="theme-switch-thumb" />
          </button>
        </div>
      </div>
    </nav>
  );
}
