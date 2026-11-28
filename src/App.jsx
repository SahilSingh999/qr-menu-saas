import React, { lazy, Suspense, useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate, useLocation } from 'react-router-dom';
import Navbar from './components/Navbar';
import { BrandLogo } from './components/Icons';

// Lazy-load route components for code-splitting and faster mobile page loads
const AdminPanel = lazy(() => import('./components/AdminPanel'));
const WaiterDashboard = lazy(() => import('./components/WaiterDashboard'));
const CustomerView = lazy(() => import('./components/CustomerView'));

// Wireframe Skeleton Fallback Component for smooth route transitions
function PageLoader() {
  return (
    <div className="skeleton-page" aria-busy="true" aria-label="Loading workspace">
      <div className="skeleton-grid">
        <div className="skeleton-col">
          <div className="skel skel-pill" />
          <div className="skel skel-title" />
          <div className="skel skel-title short" />
          <div className="skel skel-text" />
          <div className="skeleton-cards">
            <div className="skel skel-card" />
            <div className="skel skel-card" />
            <div className="skel skel-card" />
            <div className="skel skel-card" />
          </div>
        </div>
        <div className="skel skel-panel" />
      </div>
    </div>
  );
}

// First-visit centered logo preloader (runs once per browser session)
function FirstVisitPreloader() {
  const [visible, setVisible] = useState(() => !sessionStorage.getItem('tf_preloaded'));
  const [fading, setFading] = useState(false);

  useEffect(() => {
    if (!visible) return;
    sessionStorage.setItem('tf_preloaded', '1');
    const fadeTimer = setTimeout(() => setFading(true), 620);
    const hideTimer = setTimeout(() => setVisible(false), 860);
    return () => {
      clearTimeout(fadeTimer);
      clearTimeout(hideTimer);
    };
  }, [visible]);

  if (!visible) return null;

  return (
    <div className={`app-preloader ${fading ? 'is-fading' : ''}`} role="status" aria-label="Loading TableFlow QR">
      <div className="app-preloader-inner">
        <div className="app-preloader-logo">
          <BrandLogo size={68} />
        </div>
        <strong className="app-preloader-name">TableFlow QR</strong>
        <div className="app-preloader-bar">
          <div className="app-preloader-fill" />
        </div>
      </div>
    </div>
  );
}

function AppRoutes() {
  const { pathname } = useLocation();
  const isCustomer = pathname.startsWith('/table/');

  return (
    <div className={isCustomer ? 'customer-page-root' : 'app-container'}>
      {!isCustomer && <FirstVisitPreloader />}

      {/* Global Navigation Header */}
      <Navbar />

      {/* Routing Workspace */}
      <div className={isCustomer ? '' : 'routing-workspace'}>
        <Suspense fallback={<PageLoader />}>
          <Routes>
            {/* Cafe Owner admin panel — only shows owner login */}
            <Route path="/admin" element={<AdminPanel mode="owner" key="owner" />} />
            {/* Super Admin console — hidden URL, shows super admin login only */}
            <Route path="/superadmin" element={<AdminPanel mode="superadmin" key="superadmin" />} />
            <Route path="/waiter" element={<WaiterDashboard />} />
            <Route path="/table/:tableId" element={<CustomerView />} />
            {/* Fallback Redirection */}
            <Route path="*" element={<Navigate to="/admin" replace />} />
          </Routes>
        </Suspense>
      </div>
    </div>
  );
}

function App() {
  return (
    <Router>
      <AppRoutes />
    </Router>
  );
}

export default App;
