import React, { useState, useEffect } from 'react';
import './App.css';
import Navigation from './components/Navigation';
import BookList from './components/BookList';
import BookSearch from './components/BookSearch';
import Login from './components/Login';
import UserDashboard from './components/UserDashboard';
import TransactionHistory from './components/TransactionHistory';
import BookManagement from './components/BookManagement';
import LibrarianDashboard from './components/LibrarianDashboard'; // Add this import

function App() {
  const [currentView, setCurrentView] = useState('books');
  const [currentUser, setCurrentUser] = useState(null);
  const [loading, setLoading] = useState(true);

  // Check for stored user on app start
  useEffect(() => {
    const storedUser = localStorage.getItem('libraryUser');
    if (storedUser) {
      setCurrentUser(JSON.parse(storedUser));
    }
    setLoading(false);
  }, []);

  const handleLogin = (user) => {
    setCurrentUser(user);
    localStorage.setItem('libraryUser', JSON.stringify(user));
    setCurrentView('books');
  };

  const handleLogout = () => {
    setCurrentUser(null);
    localStorage.removeItem('libraryUser');
    setCurrentView('books');
  };

  const renderCurrentView = () => {
    if (loading) {
      return (
        <div className="loading-container">
          <div className="spinner">📚</div>
          <p>Loading Library System...</p>
        </div>
      );
    }

    switch (currentView) {
      case 'login':
        return <Login onLogin={handleLogin} onCancel={() => setCurrentView('books')} />;
      case 'books':
        return <BookList currentUser={currentUser} />;
      case 'search':
        return <BookSearch currentUser={currentUser} />;
      case 'dashboard':
        return currentUser ? <UserDashboard user={currentUser} /> : <Login onLogin={handleLogin} onCancel={() => setCurrentView('books')} />;
      case 'transactions':
        return currentUser ? <TransactionHistory user={currentUser} /> : <Login onLogin={handleLogin} onCancel={() => setCurrentView('books')} />;
      case 'management':
        return currentUser && currentUser.role === 'ADMIN' ? 
          <BookManagement currentUser={currentUser} /> : 
          <Login onLogin={handleLogin} onCancel={() => setCurrentView('books')} />;
      case 'librarian': // Add this case for librarian dashboard
        return currentUser && currentUser.role === 'LIBRARIAN' ? 
          <LibrarianDashboard currentUser={currentUser} /> : 
          <Login onLogin={handleLogin} onCancel={() => setCurrentView('books')} />;
      default:
        return <BookList currentUser={currentUser} />;
    }
  };

  return (
    <div className="App">
      <Navigation 
        currentView={currentView} 
        setCurrentView={setCurrentView}
        currentUser={currentUser}
        onLogout={handleLogout}
      />
      <main className="main-content">
        {renderCurrentView()}
      </main>
      
      <footer className="app-footer">
        <p>🏛️ Smart Campus Library System • Connected to Spring Boot Backend</p>
      </footer>
    </div>
  );
}

export default App;