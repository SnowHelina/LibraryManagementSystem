package com.smartlibrary;  // Make sure it's in main package

import com.smartlibrary.model.Transaction;
import com.smartlibrary.service.TransactionService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;
import java.util.List;

@RestController
@RequestMapping("/api/transactions")
public class TransactionController {

    @Autowired
    private TransactionService transactionService;

    @PostMapping("/borrow")
    public String borrowBook(@RequestParam Long userId, @RequestParam Long bookId) {
        System.out.println("📖 Borrowing book " + bookId + " for user " + userId);
        Transaction transaction = transactionService.borrowBook(userId, bookId);
        if (transaction != null) {
            return "Book borrowed successfully! Transaction ID: " + transaction.getTransactionId();
        } else {
            return "Failed to borrow book. User or book not found.";
        }
    }

    @PostMapping("/return")
    public String returnBook(@RequestParam Long transactionId) {
        System.out.println("📗 Returning transaction: " + transactionId);
        Transaction transaction = transactionService.returnBook(transactionId);
        if (transaction != null) {
            return "Book returned successfully!";
        } else {
            return "Transaction not found.";
        }
    }

    @GetMapping
    public List<Transaction> getAllTransactions() {
        System.out.println("📋 Getting all transactions...");
        return transactionService.getAllTransactions();
    }
}