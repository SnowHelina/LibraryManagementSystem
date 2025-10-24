const API_BASE_URL = 'http://localhost:8080/api';

// Mock data for demonstration
const mockBooks = [
  {
    "bookId": 1,
    "title": "Effective Java",
    "author": "Joshua Bloch",
    "isbn": "9780134685991",
    "publisher": "Addison-Wesley",
    "publicationYear": 2018,
    "genre": "Programming",
    "totalCopies": 5,
    "availableCopies": 4,
    "shelfLocation": "A1"
  },
  {
    "bookId": 2,
    "title": "The Pragmatic Programmer",
    "author": "David Thomas, Andrew Hunt",
    "isbn": "9780135957059",
    "publisher": "Addison-Wesley",
    "publicationYear": 2019,
    "genre": "Programming",
    "totalCopies": 3,
    "availableCopies": 3,
    "shelfLocation": "A2"
  },
  {
    "bookId": 3,
    "title": "Building Microservices",
    "author": "Sam Newman",
    "isbn": "9781491950357",
    "publisher": "O'Reilly",
    "publicationYear": 2021,
    "genre": "Software Architecture",
    "totalCopies": 4,
    "availableCopies": 4,
    "shelfLocation": "B1"
  },
  {
    "bookId": 4,
    "title": "Clean Code",
    "author": "Robert C. Martin",
    "isbn": "9780132350884",
    "publisher": "Prentice Hall",
    "publicationYear": 2008,
    "genre": "Programming",
    "totalCopies": 6,
    "availableCopies": 2,
    "shelfLocation": "A3"
  },
  {
    "bookId": 5,
    "title": "Design Patterns",
    "author": "Erich Gamma, Richard Helm, Ralph Johnson, John Vlissides",
    "isbn": "9780201633610",
    "publisher": "Addison-Wesley",
    "publicationYear": 1994,
    "genre": "Software Engineering",
    "totalCopies": 4,
    "availableCopies": 1,
    "shelfLocation": "B2"
  }
];

const mockUsers = {
  1: { 
    userId: 1, 
    username: "admin", 
    email: "admin@library.com",
    firstName: "System", 
    lastName: "Administrator", 
    role: "ADMIN",
    libraryCardId: "ADM001"
  },
  2: { 
    userId: 2, 
    username: "librarian1", 
    email: "librarian@library.com",
    firstName: "Sarah", 
    lastName: "Wilson", 
    role: "LIBRARIAN",
    libraryCardId: "LIB001"
  },
  3: { 
    userId: 3, 
    username: "student1", 
    email: "student1@university.com",
    firstName: "Alice", 
    lastName: "Johnson", 
    role: "STUDENT",
    libraryCardId: "STU001"
  },
  4: { 
    userId: 4, 
    username: "faculty1", 
    email: "professor@university.com",
    firstName: "Dr. Michael", 
    lastName: "Brown", 
    role: "FACULTY",
    libraryCardId: "FAC001"
  },
  5: { 
    userId: 5, 
    username: "student2", 
    email: "student2@university.com",
    firstName: "Bob", 
    lastName: "Wilson", 
    role: "STUDENT",
    libraryCardId: "STU002"
  }
};

// Mock transactions data
const mockTransactions = [
  {
    "transactionId": 1,
    "user": mockUsers[3],
    "book": mockBooks[0],
    "borrowDate": "2025-01-15T10:00:00.000Z",
    "dueDate": "2025-01-29T10:00:00.000Z",
    "returnDate": null,
    "status": "BORROWED",
    "fineAmount": 0.0
  },
  {
    "transactionId": 2,
    "user": mockUsers[4],
    "book": mockBooks[1],
    "borrowDate": "2025-01-10T10:00:00.000Z",
    "dueDate": "2025-02-10T10:00:00.000Z",
    "returnDate": null,
    "status": "BORROWED",
    "fineAmount": 0.0
  },
  {
    "transactionId": 3,
    "user": mockUsers[5],
    "book": mockBooks[3],
    "borrowDate": "2025-01-05T10:00:00.000Z",
    "dueDate": "2025-01-19T10:00:00.000Z",
    "returnDate": "2025-01-18T10:00:00.000Z",
    "status": "RETURNED",
    "fineAmount": 0.0
  }
];

// API service to communicate with Spring Boot backend with fallback to mock data
export const apiService = {
  // Authentication endpoints
  async login(username, password) {
    try {
      const response = await fetch(`${API_BASE_URL}/auth/login`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ username, password }),
      });
      
      if (!response.ok) throw new Error('Login failed');
      const userData = await response.json();
      return userData;
    } catch (error) {
      console.error('Login error:', error);
      // Fallback to mock login for demo
      let userId;
      if (username === 'admin') userId = 1;
      else if (username === 'librarian1') userId = 2;
      else if (username === 'student1') userId = 3;
      else if (username === 'faculty1') userId = 4;
      else if (username === 'student2') userId = 5;
      else userId = 3; // Default to student1
      
      return mockUsers[userId] || mockUsers[3];
    }
  },

  async register(userData) {
    try {
      const response = await fetch(`${API_BASE_URL}/auth/register`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(userData),
      });
      
      if (!response.ok) throw new Error('Registration failed');
      return await response.json();
    } catch (error) {
      console.error('Registration error:', error);
      throw error;
    }
  },

  // Books endpoints
  async getAllBooks() {
    try {
      const response = await fetch(`${API_BASE_URL}/books`);
      if (!response.ok) throw new Error('Failed to fetch books');
      return await response.json();
    } catch (error) {
      console.warn('Using mock data for books');
      return mockBooks;
    }
  },

  async getBookById(bookId) {
    try {
      const response = await fetch(`${API_BASE_URL}/books/${bookId}`);
      if (!response.ok) throw new Error('Failed to fetch book');
      return await response.json();
    } catch (error) {
      console.warn('Using mock data for book');
      return mockBooks.find(book => book.bookId === bookId) || mockBooks[0];
    }
  },

  async searchBooks(query) {
    try {
      const response = await fetch(`${API_BASE_URL}/books/search?query=${encodeURIComponent(query)}`);
      if (!response.ok) throw new Error('Search failed');
      return await response.json();
    } catch (error) {
      console.warn('Using mock data for search');
      const lowerQuery = query.toLowerCase();
      return mockBooks.filter(book => 
        book.title.toLowerCase().includes(lowerQuery) ||
        book.author.toLowerCase().includes(lowerQuery) ||
        book.genre.toLowerCase().includes(lowerQuery)
      );
    }
  },

  async addBook(bookData) {
    try {
      const response = await fetch(`${API_BASE_URL}/books`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(bookData),
      });
      if (!response.ok) throw new Error('Add book failed');
      return await response.json();
    } catch (error) {
      console.warn('Mocking add book operation');
      const newBook = {
        bookId: Math.max(...mockBooks.map(b => b.bookId)) + 1,
        ...bookData,
        availableCopies: bookData.totalCopies,
        createdDate: new Date().toISOString(),
        updatedDate: new Date().toISOString()
      };
      mockBooks.push(newBook);
      return newBook;
    }
  },

  async updateBook(bookId, bookData) {
    try {
      const response = await fetch(`${API_BASE_URL}/books/${bookId}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(bookData),
      });
      if (!response.ok) throw new Error('Update book failed');
      return await response.json();
    } catch (error) {
      console.warn('Mocking update book operation');
      const bookIndex = mockBooks.findIndex(b => b.bookId === bookId);
      if (bookIndex !== -1) {
        mockBooks[bookIndex] = { ...mockBooks[bookIndex], ...bookData };
        return mockBooks[bookIndex];
      }
      throw new Error('Book not found');
    }
  },

  async deleteBook(bookId) {
    try {
      const response = await fetch(`${API_BASE_URL}/books/${bookId}`, {
        method: 'DELETE',
      });
      if (!response.ok) throw new Error('Delete book failed');
      return await response.json();
    } catch (error) {
      console.warn('Mocking delete book operation');
      const bookIndex = mockBooks.findIndex(b => b.bookId === bookId);
      if (bookIndex !== -1) {
        const deletedBook = mockBooks.splice(bookIndex, 1)[0];
        return { message: `Book "${deletedBook.title}" deleted successfully` };
      }
      throw new Error('Book not found');
    }
  },

  // Users endpoints
  async getAllUsers() {
    try {
      const response = await fetch(`${API_BASE_URL}/users`);
      if (!response.ok) throw new Error('Failed to fetch users');
      return await response.json();
    } catch (error) {
      console.warn('Using mock data for users');
      return Object.values(mockUsers);
    }
  },

  async getUserById(userId) {
    try {
      const response = await fetch(`${API_BASE_URL}/users/${userId}`);
      if (!response.ok) throw new Error('Failed to fetch user');
      return await response.json();
    } catch (error) {
      console.warn('Using mock data for user');
      return mockUsers[userId] || mockUsers[3]; // Default to student1
    }
  },

  async addUser(userData) {
    try {
      const response = await fetch(`${API_BASE_URL}/users`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(userData),
      });
      if (!response.ok) throw new Error('Add user failed');
      return await response.json();
    } catch (error) {
      console.warn('Mocking add user operation');
      const newUserId = Math.max(...Object.keys(mockUsers).map(Number)) + 1;
      const newUser = {
        userId: newUserId,
        ...userData,
        createdDate: new Date().toISOString(),
        updatedDate: new Date().toISOString()
      };
      mockUsers[newUserId] = newUser;
      return newUser;
    }
  },

  async updateUser(userId, userData) {
    try {
      const response = await fetch(`${API_BASE_URL}/users/${userId}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(userData),
      });
      if (!response.ok) throw new Error('Update user failed');
      return await response.json();
    } catch (error) {
      console.warn('Mocking update user operation');
      if (mockUsers[userId]) {
        mockUsers[userId] = { ...mockUsers[userId], ...userData };
        return mockUsers[userId];
      }
      throw new Error('User not found');
    }
  },

  async deleteUser(userId) {
    try {
      const response = await fetch(`${API_BASE_URL}/users/${userId}`, {
        method: 'DELETE',
      });
      if (!response.ok) throw new Error('Delete user failed');
      return await response.json();
    } catch (error) {
      console.warn('Mocking delete user operation');
      if (mockUsers[userId]) {
        const deletedUser = mockUsers[userId];
        delete mockUsers[userId];
        return { message: `User "${deletedUser.username}" deleted successfully` };
      }
      throw new Error('User not found');
    }
  },

  // Transactions endpoints
  async getAllTransactions() {
    try {
      const response = await fetch(`${API_BASE_URL}/transactions`);
      if (!response.ok) throw new Error('Failed to fetch transactions');
      return await response.json();
    } catch (error) {
      console.warn('Using mock data for transactions');
      return mockTransactions;
    }
  },

  async borrowBook(userId, bookId) {
    try {
      const response = await fetch(`${API_BASE_URL}/transactions/borrow?userId=${userId}&bookId=${bookId}`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
      });
      if (!response.ok) throw new Error('Borrow failed');
      return await response.json();
    } catch (error) {
      console.warn('Mocking borrow operation');
      // Update mock data
      const book = mockBooks.find(b => b.bookId === bookId);
      const user = mockUsers[userId];
      
      if (!book) throw new Error('Book not found');
      if (!user) throw new Error('User not found');
      if (book.availableCopies <= 0) throw new Error('No copies available');
      
      // Create new transaction
      const newTransactionId = Math.max(...mockTransactions.map(t => t.transactionId)) + 1;
      const newTransaction = {
        transactionId: newTransactionId,
        user: user,
        book: book,
        borrowDate: new Date().toISOString(),
        dueDate: new Date(Date.now() + 14 * 24 * 60 * 60 * 1000).toISOString(), // 14 days from now
        returnDate: null,
        status: 'BORROWED',
        fineAmount: 0.0
      };
      
      mockTransactions.push(newTransaction);
      book.availableCopies--;
      
      return { 
        message: `Successfully borrowed "${book.title}" for ${user.firstName} ${user.lastName}`,
        transaction: newTransaction
      };
    }
  },

  async returnBook(transactionId) {
    try {
      const response = await fetch(`${API_BASE_URL}/transactions/return?transactionId=${transactionId}`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
      });
      if (!response.ok) throw new Error('Return failed');
      return await response.json();
    } catch (error) {
      console.warn('Mocking return operation');
      const transaction = mockTransactions.find(t => t.transactionId === transactionId);
      
      if (!transaction) throw new Error('Transaction not found');
      
      // Update transaction
      transaction.returnDate = new Date().toISOString();
      transaction.status = 'RETURNED';
      
      // Update book availability
      const book = mockBooks.find(b => b.bookId === transaction.book.bookId);
      if (book) {
        book.availableCopies++;
      }
      
      return { 
        message: `Successfully returned "${transaction.book.title}"`,
        transaction: transaction
      };
    }
  },

  async getUserTransactions(userId) {
    try {
      const response = await fetch(`${API_BASE_URL}/transactions/user/${userId}`);
      if (!response.ok) throw new Error('Failed to fetch user transactions');
      return await response.json();
    } catch (error) {
      console.warn('Using mock data for user transactions');
      return mockTransactions.filter(transaction => transaction.user.userId === userId);
    }
  },

  async getLibrarians() {
    try {
      const response = await fetch(`${API_BASE_URL}/users/role/LIBRARIAN`);
      if (!response.ok) throw new Error('Failed to fetch librarians');
      return await response.json();
    } catch (error) {
      console.warn('Using mock data for librarians');
      return Object.values(mockUsers).filter(user => user.role === 'LIBRARIAN');
    }
  },

  // Analytics and Reports
  async getLibraryStats() {
    try {
      const response = await fetch(`${API_BASE_URL}/analytics/stats`);
      if (!response.ok) throw new Error('Failed to fetch library stats');
      return await response.json();
    } catch (error) {
      console.warn('Using mock data for library stats');
      const totalBooks = mockBooks.length;
      const availableBooks = mockBooks.filter(b => b.availableCopies > 0).length;
      const activeTransactions = mockTransactions.filter(t => t.status === 'BORROWED').length;
      const totalUsers = Object.values(mockUsers).length;
      
      return {
        totalBooks,
        availableBooks,
        borrowedBooks: activeTransactions,
        totalUsers,
        popularGenres: this.getPopularGenres(),
        recentActivity: mockTransactions.slice(-5).reverse()
      };
    }
  },

  getPopularGenres() {
    const genreCount = {};
    mockBooks.forEach(book => {
      genreCount[book.genre] = (genreCount[book.genre] || 0) + 1;
    });
    return Object.entries(genreCount)
      .sort(([,a], [,b]) => b - a)
      .slice(0, 5)
      .map(([genre, count]) => ({ genre, count }));
  }
};