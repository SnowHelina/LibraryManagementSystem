import React, { useState, useEffect } from 'react';
import { apiService } from '../services/api';

const LibrarianDashboard = ({ currentUser }) => {
  const [activeTab, setActiveTab] = useState('issue');
  const [books, setBooks] = useState([]);
  const [users, setUsers] = useState([]);
  const [transactions, setTransactions] = useState([]);
  const [issueForm, setIssueForm] = useState({ userId: '', bookId: '' });

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    try {
      const [booksData, usersData, transactionsData] = await Promise.all([
        apiService.getAllBooks(),
        apiService.getAllUsers(),
        apiService.getAllTransactions()
      ]);
      setBooks(booksData);
      setUsers(usersData);
      setTransactions(transactionsData);
    } catch (error) {
      console.error('Error loading data:', error);
    }
  };

  const handleIssueBook = async (e) => {
    e.preventDefault();
    if (!issueForm.userId || !issueForm.bookId) {
      alert('Please select both user and book');
      return;
    }

    try {
      await apiService.borrowBook(issueForm.userId, issueForm.bookId);
      alert('Book issued successfully!');
      setIssueForm({ userId: '', bookId: '' });
      loadData();
    } catch (error) {
      alert('Error issuing book: ' + error.message);
    }
  };

  const handleReturnBook = async (transactionId, bookTitle) => {
    if (!window.confirm(`Mark "${bookTitle}" as returned?`)) return;

    try {
      await apiService.returnBook(transactionId);
      alert('Book returned successfully!');
      loadData();
    } catch (error) {
      alert('Error returning book: ' + error.message);
    }
  };

  const activeTransactions = transactions.filter(t => t.status === 'BORROWED');

  return (
    <div className="librarian-dashboard">
      <div className="page-header">
        <h2>📋 Librarian Dashboard</h2>
        <p className="subtitle">Manage book issuing and returns</p>
      </div>

      <div className="librarian-tabs">
        <button 
          className={`tab-btn ${activeTab === 'issue' ? 'active' : ''}`}
          onClick={() => setActiveTab('issue')}
        >
          📖 Issue Book
        </button>
        <button 
          className={`tab-btn ${activeTab === 'returns' ? 'active' : ''}`}
          onClick={() => setActiveTab('returns')}
        >
          📗 Manage Returns
        </button>
        <button 
          className={`tab-btn ${activeTab === 'inventory' ? 'active' : ''}`}
          onClick={() => setActiveTab('inventory')}
        >
          📚 View Inventory
        </button>
      </div>

      {activeTab === 'issue' && (
        <div className="issue-section glass-effect">
          <h3>Issue Book to User</h3>
          <form onSubmit={handleIssueBook} className="issue-form">
            <div className="form-row">
              <div className="form-group">
                <label>Select User</label>
                <select
                  value={issueForm.userId}
                  onChange={(e) => setIssueForm({...issueForm, userId: e.target.value})}
                  required
                >
                  <option value="">Choose a user...</option>
                  {users.map(user => (
                    <option key={user.userId} value={user.userId}>
                      {user.firstName} {user.lastName} ({user.username}) - {user.role}
                    </option>
                  ))}
                </select>
              </div>
              <div className="form-group">
                <label>Select Book</label>
                <select
                  value={issueForm.bookId}
                  onChange={(e) => setIssueForm({...issueForm, bookId: e.target.value})}
                  required
                >
                  <option value="">Choose a book...</option>
                  {books.filter(book => book.availableCopies > 0).map(book => (
                    <option key={book.bookId} value={book.bookId}>
                      {book.title} by {book.author} ({book.availableCopies} available)
                    </option>
                  ))}
                </select>
              </div>
            </div>
            <button type="submit" className="issue-btn">
              📖 Issue Book
            </button>
          </form>
        </div>
      )}

      {activeTab === 'returns' && (
        <div className="returns-section">
          <h3>Manage Book Returns</h3>
          {activeTransactions.length > 0 ? (
            <div className="transactions-list">
              {activeTransactions.map(transaction => (
                <div key={transaction.transactionId} className="transaction-item glass-effect">
                  <div className="transaction-info">
                    <h4>{transaction.book.title}</h4>
                    <p>Issued to: {transaction.user.firstName} {transaction.user.lastName}</p>
                    <p>Due: {new Date(transaction.dueDate).toLocaleDateString()}</p>
                    <p>Borrowed: {new Date(transaction.borrowDate).toLocaleDateString()}</p>
                  </div>
                  <button 
                    className="return-btn"
                    onClick={() => handleReturnBook(transaction.transactionId, transaction.book.title)}
                  >
                    Mark Returned
                  </button>
                </div>
              ))}
            </div>
          ) : (
            <div className="no-transactions glass-effect">
              <p>No active book issues to manage.</p>
            </div>
          )}
        </div>
      )}

      {activeTab === 'inventory' && (
        <div className="inventory-section">
          <h3>Library Inventory</h3>
          <div className="inventory-stats glass-effect">
            <div className="stat">
              <span className="stat-label">Total Books:</span>
              <span className="stat-value">{books.length}</span>
            </div>
            <div className="stat">
              <span className="stat-label">Available Books:</span>
              <span className="stat-value">
                {books.filter(b => b.availableCopies > 0).length}
              </span>
            </div>
            <div className="stat">
              <span className="stat-label">Issued Books:</span>
              <span className="stat-value">{activeTransactions.length}</span>
            </div>
          </div>
          
          <div className="books-grid">
            {books.map(book => (
              <div key={book.bookId} className="book-card glass-effect">
                <h4>{book.title}</h4>
                <p className="author">by {book.author}</p>
                <div className="book-details">
                  <p><strong>Available:</strong> {book.availableCopies}/{book.totalCopies}</p>
                  <p><strong>Location:</strong> {book.shelfLocation}</p>
                  <p><strong>Genre:</strong> {book.genre}</p>
                </div>
                <div className={`availability ${book.availableCopies > 0 ? 'available' : 'unavailable'}`}>
                  {book.availableCopies > 0 ? 'Available' : 'Out of Stock'}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default LibrarianDashboard;