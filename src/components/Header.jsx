import React from 'react';
import { Bell, Search, User } from 'lucide-react';
import { useLocation } from 'react-router-dom';

export default function Header() {
  const location = useLocation();
  const getPageTitle = (path) => {
    if (path === '/') return 'Dashboard Overview';
    if (path.startsWith('/users')) return 'Users Management';
    if (path === '/sessions') return 'Conversations';
    if (path === '/jobs') return 'Resume Jobs';
    if (path === '/errors') return 'System Errors';
    return 'Admin Panel';
  };

  return (
    <header className="top-header glass-panel">
      <div className="header-left">
        <h1 className="page-title">{getPageTitle(location.pathname)}</h1>
      </div>
      
      <div className="header-right">
        <div className="search-bar">
          <Search size={18} className="search-icon" />
          <input type="text" placeholder="Search..." />
        </div>
        
        <button className="icon-btn">
          <Bell size={20} />
          <span className="badge">3</span>
        </button>
        
        <div className="user-profile">
          <div className="avatar">
            <User size={20} />
          </div>
          <span className="username">Admin User</span>
        </div>
      </div>
    </header>
  );
}
