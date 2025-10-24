import React, { useState } from 'react';
import Notifications from './Notifications';

const Navigation = ({ currentView, setCurrentView, currentUser, onLogout }) => {
  const [showNotifications, setShowNotifications] = useState(false);

  // Base navigation items for all users
  const baseNavItems = [
    { id: 'books', label: '📚 All Books', icon: '📚' },
    { id: 'search', label: '🔍 Search', icon: '🔍' },
    { id: 'dashboard', label: '👤 Dashboard', icon: '👤' },
    { id: 'transactions', label: '📋 Transactions', icon: '📋' },
  ];

  // Admin-only navigation items
  const adminNavItems = [
    { id: 'management', label: '⚙️ Management', icon: '⚙️' }
  ];

  // Librarian navigation items
  const librarianNavItems = [
    { id: 'librarian', label: '📋 Librarian', icon: '📋' },
    { id: 'books', label: '📚 Books', icon: '📚' },
    { id: 'search', label: '🔍 Search', icon: '🔍' },
    { id: 'transactions', label: '📊 Transactions', icon: '📊' }
  ];

  // Combine navigation items based on user role
  const getNavItems = () => {
    if (!currentUser) return baseNavItems;
    
    if (currentUser.role === 'ADMIN') {
      return [...baseNavItems, ...adminNavItems];
    } else if (currentUser.role === 'LIBRARIAN') {
      return librarianNavItems;
    }
    return baseNavItems;
  };

  const navItems = getNavItems();

  return (
    <nav className="navigation">
      <div className="nav-header">
        <h1>🏛️ Smart Campus Library</h1>
        <p>Your Gateway to Knowledge</p>
      </div>
      
      <div className="nav-main">
        <div className="nav-links">
          {navItems.map(item => (
            <button
              key={item.id}
              className={`nav-btn ${currentView === item.id ? 'active' : ''}`}
              onClick={() => setCurrentView(item.id)}
            >
              <span className="nav-icon">{item.icon}</span>
              <span className="nav-label">{item.label}</span>
            </button>
          ))}
        </div>

        <div className="nav-actions">
          {currentUser && (
            <button 
              className="nav-btn notifications-btn"
              onClick={() => setShowNotifications(!showNotifications)}
            >
              <span className="nav-icon">🔔</span>
              <span className="nav-label">Notifications</span>
            </button>
          )}
          
          {currentUser ? (
            <div className="user-section">
              <button className="nav-btn logout-btn" onClick={onLogout}>
                <span className="nav-icon">🚪</span>
                <span className="nav-label">Logout ({currentUser.username})</span>
              </button>
              {currentUser.role === 'ADMIN' && (
                <div className="admin-badge">
                  👑 Admin
                </div>
              )}
              {currentUser.role === 'LIBRARIAN' && (
                <div className="librarian-badge">
                  📚 Librarian
                </div>
              )}
            </div>
          ) : (
            <button 
              className="nav-btn login-btn" 
              onClick={() => setCurrentView('login')}
            >
              <span className="nav-icon">🔑</span>
              <span className="nav-label">Login</span>
            </button>
          )}
        </div>
      </div>

      {/* Notifications Panel */}
      {showNotifications && currentUser && (
        <div className="notifications-container">
          <Notifications currentUser={currentUser} />
        </div>
      )}
    </nav>
  );
};

export default Navigation;