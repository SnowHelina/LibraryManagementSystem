import React, { useState, useEffect } from 'react';
import { apiService } from '../services/api';

const BookList = ({ currentUser }) => {
  const [books, setBooks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    loadBooks();
  }, []);

  const loadBooks = async () => {
    try {
      setLoading(true);
      const booksData = await apiService.getAllBooks();
      setBooks(booksData);
      setError('');
    } catch (err) {
      setError('Failed to load books. Make sure backend is running on port 8080.');
      console.error('Error:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleBorrow = async (bookId, bookTitle) => {
    if (!currentUser) {
      alert('Please login first to borrow books.');
      return;
    }

    if (!window.confirm(`Borrow "${bookTitle}"?`)) return;

    try {
      await apiService.borrowBook(currentUser.userId, bookId);
      alert(`Successfully borrowed "${bookTitle}"!`);
      loadBooks(); // Refresh the list
    } catch (err) {
      alert('Failed to borrow book: ' + err.message);
    }
  };

  if (loading) return (
    <div className="loading-container">
      <div className="spinner">📚</div>
      <p>Loading books from library...</p>
    </div>
  );

  if (error) return (
    <div className="error-container">
      <h3>⚠️ Connection Error</h3>
      <p>{error}</p>
      <button onClick={loadBooks} className="retry-btn">Retry</button>
    </div>
  );

  return (
    <div className="book-list">
      <div className="page-header">
        <h2>📚 Library Collection</h2>
        <p className="subtitle">{books.length} books available</p>
      </div>
      
      <div className="books-grid">
        {books.map(book => (
          <div key={book.bookId} className="book-card glass-effect">
            <div className="book-header">
              <h3>{book.title}</h3>
              <span className={`status-badge ${book.availableCopies > 0 ? 'available' : 'unavailable'}`}>
                {book.availableCopies > 0 ? 'Available' : 'Out of Stock'}
              </span>
            </div>
            
            <p className="author">by {book.author}</p>
            
            <div className="book-details">
              <div className="detail-item">
                <span className="label">Genre:</span>
                <span className="value">{book.genre}</span>
              </div>
              <div className="detail-item">
                <span className="label">Publisher:</span>
                <span className="value">{book.publisher}</span>
              </div>
              <div className="detail-item">
                <span className="label">Year:</span>
                <span className="value">{book.publicationYear}</span>
              </div>
              <div className="detail-item">
                <span className="label">ISBN:</span>
                <span className="value">{book.isbn}</span>
              </div>
              <div className="detail-item">
                <span className="label">Location:</span>
                <span className="value">{book.shelfLocation}</span>
              </div>
              <div className="detail-item">
                <span className="label">Copies:</span>
                <span className="value">{book.availableCopies}/{book.totalCopies} available</span>
              </div>
            </div>
            
            <button 
              className={`borrow-btn ${book.availableCopies === 0 ? 'disabled' : ''} ${!currentUser ? 'login-required' : ''}`}
              onClick={() => handleBorrow(book.bookId, book.title)}
              disabled={book.availableCopies === 0 || !currentUser}
              title={!currentUser ? 'Please login to borrow' : book.availableCopies === 0 ? 'No copies available' : 'Borrow this book'}
            >
              {!currentUser ? '🔑 Login to Borrow' : 
               book.availableCopies > 0 ? '📖 Borrow Book' : '❌ Out of Stock'}
            </button>
          </div>
        ))}
      </div>

      {books.length === 0 && !loading && (
        <div className="no-books glass-effect">
          <p>No books found in the library.</p>
        </div>
      )}
    </div>
  );
};

export default BookList;