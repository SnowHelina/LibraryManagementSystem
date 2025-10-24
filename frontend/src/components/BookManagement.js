import React, { useState, useEffect } from 'react';
import { apiService } from '../services/api';

const BookManagement = ({ currentUser }) => {
  const [books, setBooks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showAddForm, setShowAddForm] = useState(false);
  const [editingBook, setEditingBook] = useState(null);

  const [bookForm, setBookForm] = useState({
    title: '',
    author: '',
    isbn: '',
    publisher: '',
    publicationYear: new Date().getFullYear(),
    genre: '',
    totalCopies: 1,
    shelfLocation: ''
  });

  useEffect(() => {
    loadBooks();
  }, []);

  const loadBooks = async () => {
    try {
      const booksData = await apiService.getAllBooks();
      setBooks(booksData);
    } catch (error) {
      console.error('Error loading books:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (editingBook) {
        // Update existing book
        await apiService.updateBook(editingBook.bookId, bookForm);
        alert('Book updated successfully!');
      } else {
        // Add new book
        await apiService.addBook(bookForm);
        alert('Book added successfully!');
      }
      setShowAddForm(false);
      setEditingBook(null);
      setBookForm({
        title: '', author: '', isbn: '', publisher: '',
        publicationYear: new Date().getFullYear(), genre: '',
        totalCopies: 1, shelfLocation: ''
      });
      loadBooks();
    } catch (error) {
      alert('Error saving book: ' + error.message);
    }
  };

  const handleEdit = (book) => {
    setEditingBook(book);
    setBookForm({
      title: book.title,
      author: book.author,
      isbn: book.isbn,
      publisher: book.publisher,
      publicationYear: book.publicationYear,
      genre: book.genre,
      totalCopies: book.totalCopies,
      shelfLocation: book.shelfLocation
    });
    setShowAddForm(true);
  };

  const handleDelete = async (bookId, bookTitle) => {
    if (!window.confirm(`Are you sure you want to delete "${bookTitle}"?`)) return;
    
    try {
      await apiService.deleteBook(bookId);
      alert('Book deleted successfully!');
      loadBooks();
    } catch (error) {
      alert('Error deleting book: ' + error.message);
    }
  };

  if (!currentUser || currentUser.role !== 'ADMIN') {
    return (
      <div className="error-container">
        <h3>🔒 Access Denied</h3>
        <p>You need administrator privileges to access this page.</p>
      </div>
    );
  }

  return (
    <div className="book-management">
      <div className="page-header">
        <h2>📚 Book Management</h2>
        <p className="subtitle">Manage library collection</p>
      </div>

      <div className="management-actions">
        <button 
          className="add-book-btn"
          onClick={() => {
            setShowAddForm(true);
            setEditingBook(null);
            setBookForm({
              title: '', author: '', isbn: '', publisher: '',
              publicationYear: new Date().getFullYear(), genre: '',
              totalCopies: 1, shelfLocation: ''
            });
          }}
        >
          ➕ Add New Book
        </button>
      </div>

      {showAddForm && (
        <div className="book-form-modal">
          <div className="book-form glass-effect">
            <h3>{editingBook ? 'Edit Book' : 'Add New Book'}</h3>
            <form onSubmit={handleSubmit}>
              <div className="form-row">
                <div className="form-group">
                  <label>Title *</label>
                  <input
                    type="text"
                    value={bookForm.title}
                    onChange={(e) => setBookForm({...bookForm, title: e.target.value})}
                    required
                  />
                </div>
                <div className="form-group">
                  <label>Author *</label>
                  <input
                    type="text"
                    value={bookForm.author}
                    onChange={(e) => setBookForm({...bookForm, author: e.target.value})}
                    required
                  />
                </div>
              </div>

              <div className="form-row">
                <div className="form-group">
                  <label>ISBN *</label>
                  <input
                    type="text"
                    value={bookForm.isbn}
                    onChange={(e) => setBookForm({...bookForm, isbn: e.target.value})}
                    required
                  />
                </div>
                <div className="form-group">
                  <label>Genre *</label>
                  <input
                    type="text"
                    value={bookForm.genre}
                    onChange={(e) => setBookForm({...bookForm, genre: e.target.value})}
                    required
                  />
                </div>
              </div>

              <div className="form-row">
                <div className="form-group">
                  <label>Publisher</label>
                  <input
                    type="text"
                    value={bookForm.publisher}
                    onChange={(e) => setBookForm({...bookForm, publisher: e.target.value})}
                  />
                </div>
                <div className="form-group">
                  <label>Publication Year</label>
                  <input
                    type="number"
                    value={bookForm.publicationYear}
                    onChange={(e) => setBookForm({...bookForm, publicationYear: e.target.value})}
                    min="1900"
                    max={new Date().getFullYear()}
                  />
                </div>
              </div>

              <div className="form-row">
                <div className="form-group">
                  <label>Total Copies</label>
                  <input
                    type="number"
                    value={bookForm.totalCopies}
                    onChange={(e) => setBookForm({...bookForm, totalCopies: e.target.value})}
                    min="1"
                  />
                </div>
                <div className="form-group">
                  <label>Shelf Location</label>
                  <input
                    type="text"
                    value={bookForm.shelfLocation}
                    onChange={(e) => setBookForm({...bookForm, shelfLocation: e.target.value})}
                    placeholder="e.g., A1, B2"
                  />
                </div>
              </div>

              <div className="form-actions">
                <button type="submit" className="save-btn">
                  {editingBook ? 'Update Book' : 'Add Book'}
                </button>
                <button 
                  type="button" 
                  className="cancel-btn"
                  onClick={() => setShowAddForm(false)}
                >
                  Cancel
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Book list with edit/delete options */}
      <div className="books-grid">
        {books.map(book => (
          <div key={book.bookId} className="book-card glass-effect admin-card">
            <div className="book-header">
              <h3>{book.title}</h3>
              <div className="admin-actions">
                <button 
                  className="edit-btn"
                  onClick={() => handleEdit(book)}
                  title="Edit book"
                >
                  ✏️
                </button>
                <button 
                  className="delete-btn"
                  onClick={() => handleDelete(book.bookId, book.title)}
                  title="Delete book"
                >
                  🗑️
                </button>
              </div>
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
                <span className="label">Copies:</span>
                <span className="value">{book.availableCopies}/{book.totalCopies} available</span>
              </div>
              <div className="detail-item">
                <span className="label">Location:</span>
                <span className="value">{book.shelfLocation}</span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default BookManagement;