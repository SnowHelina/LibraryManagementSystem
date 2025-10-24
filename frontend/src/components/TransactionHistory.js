import React, { useState, useEffect } from 'react';
import { apiService } from '../services/api';

const TransactionHistory = ({ user }) => {
  const [allTransactions, setAllTransactions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    loadAllTransactions();
  }, []);

  const loadAllTransactions = async () => {
    try {
      setLoading(true);
      const transactions = await apiService.getAllTransactions();
      setAllTransactions(transactions);
      setError('');
    } catch (err) {
      setError('Failed to load transactions. Make sure backend is running.');
      console.error('Error:', err);
    } finally {
      setLoading(false);
    }
  };

  const getStatusBadge = (status) => {
    switch (status) {
      case 'BORROWED':
        return <span className="status-badge borrowed">📖 Borrowed</span>;
      case 'RETURNED':
        return <span className="status-badge returned">✅ Returned</span>;
      case 'OVERDUE':
        return <span className="status-badge overdue">⚠️ Overdue</span>;
      default:
        return <span className="status-badge">{status}</span>;
    }
  };

  if (loading) return (
    <div className="loading-container">
      <div className="spinner">📋</div>
      <p>Loading transaction history...</p>
    </div>
  );

  if (error) return (
    <div className="error-container">
      <h3>⚠️ Error</h3>
      <p>{error}</p>
      <button onClick={loadAllTransactions} className="retry-btn">Retry</button>
    </div>
  );

  return (
    <div className="transaction-history">
      <div className="page-header">
        <h2>📋 All Library Transactions</h2>
        <p className="subtitle">Complete history of library activities</p>
      </div>

      <div className="transactions-summary glass-effect">
        <h3>📊 Transaction Summary</h3>
        <div className="summary-stats">
          <div className="summary-stat">
            <span className="stat-label">Total Transactions:</span>
            <span className="stat-value">{allTransactions.length}</span>
          </div>
          <div className="summary-stat">
            <span className="stat-label">Active Borrows:</span>
            <span className="stat-value">
              {allTransactions.filter(t => t.status === 'BORROWED').length}
            </span>
          </div>
          <div className="summary-stat">
            <span className="stat-label">Completed Returns:</span>
            <span className="stat-value">
              {allTransactions.filter(t => t.status === 'RETURNED').length}
            </span>
          </div>
        </div>
      </div>

      <div className="transactions-list">
        <h3>📜 All Transactions</h3>
        {allTransactions.length > 0 ? (
          <div className="transactions-table">
            {allTransactions.map(transaction => (
              <div key={transaction.transactionId} className="transaction-item glass-effect">
                <div className="transaction-main">
                  <div className="transaction-book">
                    <h4>{transaction.book.title}</h4>
                    <p className="author">by {transaction.book.author}</p>
                  </div>
                  <div className="transaction-user">
                    <p><strong>User:</strong> {transaction.user.firstName} {transaction.user.lastName}</p>
                    <p><strong>Role:</strong> {transaction.user.role}</p>
                  </div>
                  <div className="transaction-status">
                    {getStatusBadge(transaction.status)}
                  </div>
                </div>
                <div className="transaction-dates">
                  <div className="date-info">
                    <span className="date-label">Borrowed:</span>
                    <span className="date-value">
                      {new Date(transaction.borrowDate).toLocaleDateString()}
                    </span>
                  </div>
                  <div className="date-info">
                    <span className="date-label">Due:</span>
                    <span className="date-value">
                      {new Date(transaction.dueDate).toLocaleDateString()}
                    </span>
                  </div>
                  {transaction.returnDate && (
                    <div className="date-info">
                      <span className="date-label">Returned:</span>
                      <span className="date-value">
                        {new Date(transaction.returnDate).toLocaleDateString()}
                      </span>
                    </div>
                  )}
                  <div className="date-info">
                    <span className="date-label">Fine:</span>
                    <span className="date-value">${transaction.fineAmount.toFixed(2)}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="no-transactions glass-effect">
            <p>No transactions found in the system.</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default TransactionHistory;