package com.smartlibrary.service;

import com.smartlibrary.model.Transaction;
import com.smartlibrary.model.Book;
import com.smartlibrary.model.User;
import com.smartlibrary.repository.TransactionRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import java.time.LocalDateTime;
import java.util.List;
import java.util.Optional;

@Service
public class TransactionService {

    @Autowired
    private TransactionRepository transactionRepository;

    @Autowired
    private BookService bookService;

    @Autowired
    private UserService userService;

    public Transaction borrowBook(Long userId, Long bookId) {
        Optional<User> user = userService.getUserById(userId);
        Optional<Book> book = bookService.getBookById(bookId);

        if (user.isPresent() && book.isPresent()) {
            Transaction transaction = new Transaction();
            transaction.setUser(user.get());
            transaction.setBook(book.get());
            transaction.setBorrowDate(LocalDateTime.now());
            transaction.setDueDate(LocalDateTime.now().plusDays(14));
            transaction.setStatus("BORROWED");

            // Update book availability
            Book bookEntity = book.get();
            if (bookEntity.getAvailableCopies() > 0) {
                bookEntity.setAvailableCopies(bookEntity.getAvailableCopies() - 1);
                bookService.saveBook(bookEntity);
            }

            return transactionRepository.save(transaction);
        }
        return null;
    }

    public Transaction returnBook(Long transactionId) {
        Optional<Transaction> transaction = transactionRepository.findById(transactionId);
        if (transaction.isPresent()) {
            Transaction t = transaction.get();
            t.setReturnDate(LocalDateTime.now());
            t.setStatus("RETURNED");

            // Update book availability
            Book book = t.getBook();
            book.setAvailableCopies(book.getAvailableCopies() + 1);
            bookService.saveBook(book);

            return transactionRepository.save(t);
        }
        return null;
    }

    public List<Transaction> getAllTransactions() {
        return transactionRepository.findAll();
    }

    public Optional<Transaction> getTransactionById(Long id) {
        return transactionRepository.findById(id);
    }
}