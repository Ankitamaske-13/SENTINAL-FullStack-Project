import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { LayoutDashboard, ShieldAlert, Database, Circle, LogOut } from 'lucide-react';

const Sidebar = ({ setIsLoggedIn }) => {
  const location = useLocation();

  // Helper function to highlight the active link
  const isActive = (path) => location.pathname === path ? 'bg-primary text-white' : 'text-secondary';

  const handleLogout = () => {
    // This triggers the state change in App.js
    setIsLoggedIn(false);
  };

  return (
    <div className="bg-dark vh-100 d-flex flex-column p-3 shadow" style={{ width: '280px', position: 'fixed', left: 0, top: 0, zIndex: 1000 }}>
      {/* Brand Logo */}
      <div className="mb-5 mt-2 px-3">
        <h2 className="text-info fw-bold tracking-tight" style={{ letterSpacing: '2px' }}>SENTINEL</h2>
        <small className="text-muted text-uppercase fw-bold" style={{ fontSize: '0.7rem' }}>Security Command Center</small>
      </div>

      {/* Navigation Links */}
      <ul className="nav nav-pills flex-column mb-auto">
        <li className="nav-item mb-2">
          <Link to="/" className={`nav-link d-flex align-items-center gap-3 py-3 ${isActive('/')}`}>
            <LayoutDashboard size={20} />
            <span>Dashboard</span>
          </Link>
        </li>
        <li className="nav-item mb-2">
          <Link to="/risks" className={`nav-link d-flex align-items-center gap-3 py-3 ${isActive('/risks')}`}>
            <ShieldAlert size={20} />
            <span>Active Threats</span>
          </Link>
        </li>
        <li className="nav-item mb-2">
          <Link to="/assets" className={`nav-link d-flex align-items-center gap-3 py-3 ${isActive('/assets')}`}>
            <Database size={20} />
            <span>Asset Inventory</span>
          </Link>
        </li>
      </ul>

      {/* Logout Action */}
      <div className="px-3 mb-4">
        <button 
          onClick={handleLogout}
          className="btn btn-primary w-100 d-flex align-items-center justify-content-center gap-2 border-0 opacity-75 hover-opacity-100"
          style={{ transition: '0.3s' }}
        >
          <LogOut size={20} />
          <span>Logout</span>
        </button>
      </div>
    </div>
  );
};

export default Sidebar;