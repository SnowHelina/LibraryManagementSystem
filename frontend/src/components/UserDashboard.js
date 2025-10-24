import React, { useState, useEffect } from 'react';
import { apiService } from '../services/api';

const UserDashboard = ({ user }) => {
  const [userTransactions, setUserTransactions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    loadUserTransactions();
  }, [user]);

  const loadUserTransactions = async () => {
    try {
      setLoading(true);
      const transactions = await apiService.getUserTransactions(user.userId);
      setUserTransactions(transactions);
      setError('');
    } catch (err) {
      setError('Failed to load your transactions.');
      console.error('Error:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleReturn = async (transactionId, bookTitle) => {
    if (!window.confirm(`Return "${bookTitle}"?`)) return;

    try {
      await apiService.returnBook(transactionId);
      alert(`Successfully returned "${bookTitle}"!`);
      loadUserTransactions(); // Refresh the list
    } catch (err) {
      alert('Failed to return book: ' + err.message);
    }
  };

  const getDaysUntilDue = (dueDate) => {
    const due = new Date(dueDate);
    const today = new Date();
    const diffTime = due - today;
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    return diffDays;
  };

  const currentBorrows = userTransactions.filter(t => t.status === 'BORROWED');
  const pastBorrows = userTransactions.filter(t => t.status === 'RETURNED');

  if (loading) return (
    <div className="loading-container">
      <div className="spinner">👤</div>
      <p>Loading your dashboard...</p>
    </div>
  );

  return (
    <div className="user-dashboard">
      <div className="page-header">
        <h2>👤 Your Library Dashboard</h2>
        <p className="subtitle">Welcome back, {user.firstName}!</p>
      </div>

      <div className="dashboard-stats glass-effect">
        <div className="stat-card">
          <h3>📚 Current Borrows</h3>
          <p className="stat-number">{currentBorrows.length}</p>
        </div>
        <div className="stat-card">
          <h3>📖 Total Books Borrowed</h3>
          <p className="stat-number">{userTransactions.length}</p>
        </div>
        <div className="stat-card">
          <h3>🎯 Your Role</h3>
          <p className="stat-number">{user.role}</p>
        </div>
      </div>

      {error && (
        <div className="error-container">
          <p>{error}</p>
          <button onClick={loadUserTransactions} className="retry-btn">Retry</button>
        </div>
      )}

      <div className="dashboard-section">
        <h3>📚 Currently Borrowed Books</h3>
        {currentBorrows.length > 0 ? (
          <div className="transactions-grid">
            {currentBorrows.map(transaction => {
              const daysUntilDue = getDaysUntilDue(transaction.dueDate);
              const isOverdue = daysUntilDue < 0;
              
              return (
                <div key={transaction.transactionId} className="transaction-card glass-effect">
                  <div className="transaction-header">
                    <h4>{transaction.book.title}</h4>
                    <span className={`due-badge ${isOverdue ? 'overdue' : 'due-soon'}`}>
                      {isOverdue ? `Overdue by ${Math.abs(daysUntilDue)} days` : `Due in ${daysUntilDue} days`}
                    </span>
                  </div>
                  <p className="author">by {transaction.book.author}</p>
                  <div className="transaction-details">
                    <p><strong>Borrowed:</strong> {new Date(transaction.borrowDate).toLocaleDateString()}</p>
                    <p><strong>Due Date:</strong> {new Date(transaction.dueDate).toLocaleDateString()}</p>
                    <p><strong>Fine:</strong> ${transaction.fineAmount.toFixed(2)}</p>
                  </div>
                  <button 
                    className="return-btn"
                    onClick={() => handleReturn(transaction.transactionId, transaction.book.title)}
                  >
                    📗 Return Book
                  </button>
                </div>
              );
            })}
          </div>
        ) : (
          <div className="no-transactions glass-effect">
            <p>You don't have any currently borrowed books.</p>
          </div>
        )}
      </div>

      <div className="dashboard-section">
        <h3>📋 Borrowing History</h3>
        {pastBorrows.length > 0 ? (
          <div className="transactions-grid">
            {pastBorrows.map(transaction => (
              <div key={transaction.transactionId} className="transaction-card glass-effect history">
                <h4>{transaction.book.title}</h4>
                <p className="author">by {transaction.book.author}</p>
                <div className="transaction-details">
                  <p><strong>Borrowed:</strong> {new Date(transaction.borrowDate).toLocaleDateString()}</p>
                  <p><strong>Returned:</strong> {transaction.returnDate ? new Date(transaction.returnDate).toLocaleDateString() : 'Not returned'}</p>
                  <p><strong>Status:</strong> {transaction.status}</p>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="no-transactions glass-effect">
            <p>No past transactions found.</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default UserDashboard;