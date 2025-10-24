import React, { useState } from 'react';
import { apiService } from '../services/api';

const BookSearch = ({ currentUser }) => {
  const [query, setQuery] = useState('');
  const [searchResults, setSearchResults] = useState([]);
  const [searching, setSearching] = useState(false);
  const [hasSearched, setHasSearched] = useState(false);

  const handleSearch = async (e) => {
    e.preventDefault();
    if (!query.trim()) return;

    setSearching(true);
    setHasSearched(true);
    try {
      const results = await apiService.searchBooks(query);
      setSearchResults(results);
    } catch (error) {
      console.error('Search error:', error);
      setSearchResults([]);
    }
    setSearching(false);
  };

  const clearSearch = () => {
    setQuery('');
    setSearchResults([]);
    setHasSearched(false);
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
      // Refresh search results to update availability
      if (query.trim()) {
        handleSearch({ preventDefault: () => {} });
      }
    } catch (err) {
      alert('Failed to borrow book: ' + err.message);
    }
  };

  return (
    <div className="book-search">
      <div className="page-header">
        <h2>🔍 Search Library</h2>
        <p className="subtitle">Find your next great read</p>
      </div>
      
      <form onSubmit={handleSearch} className="search-form glass-effect">
        <div className="search-container">
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search by title, author, genre, or publisher..."
            className="search-input"
          />
          {query && (
            <button type="button" onClick={clearSearch} className="clear-btn">
              ✕
            </button>
          )}
        </div>
        <button 
          type="submit" 
          disabled={searching || !query.trim()} 
          className="search-btn"
        >
          {searching ? '🔍 Searching...' : 'Search'}
        </button>
      </form>

      {hasSearched && (
        <div className="search-results">
          <div className="results-header glass-effect">
            <h3>
              Search Results 
              {searchResults.length > 0 && ` (${searchResults.length} found)`}
            </h3>
          </div>
          
          {searching ? (
            <div className="searching glass-effect">Searching...</div>
          ) : searchResults.length > 0 ? (
            <div className="results-grid">
              {searchResults.map(book => (
                <div key={book.bookId} className="book-card glass-effect">
                  <div className="book-header">
                    <h4>{book.title}</h4>
                    <span className={`status-badge ${book.availableCopies > 0 ? 'available' : 'unavailable'}`}>
                      {book.availableCopies > 0 ? 'Available' : 'Out of Stock'}
                    </span>
                  </div>
                  <p className="author">by {book.author}</p>
                  <div className="book-details">
                    <p><strong>Genre:</strong> {book.genre}</p>
                    <p><strong>Publisher:</strong> {book.publisher}</p>
                    <p><strong>Available:</strong> {book.availableCopies}/{book.totalCopies}</p>
                  </div>
                  <button 
                    className={`borrow-btn ${book.availableCopies === 0 ? 'disabled' : ''} ${!currentUser ? 'login-required' : ''}`}
                    onClick={() => handleBorrow(book.bookId, book.title)}
                    disabled={book.availableCopies === 0 || !currentUser}
                  >
                    {!currentUser ? '🔑 Login to Borrow' : 
                     book.availableCopies > 0 ? '📖 Borrow Book' : '❌ Out of Stock'}
                  </button>
                </div>
              ))}
            </div>
          ) : (
            <div className="no-results glass-effect">
              <h4>📭 No books found</h4>
              <p>No results found for "<strong>{query}</strong>"</p>
              <p>Try different keywords or check the spelling.</p>
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export default BookSearch;