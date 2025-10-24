package com.smartlibrary;

import com.smartlibrary.model.Book;
import com.smartlibrary.service.BookService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;
import java.util.List;

@RestController
@RequestMapping("/api")
public class BookController {

    @Autowired
    private BookService bookService;

    @GetMapping("/test")
    public String test() {
        return "✅ BookController is working with Database!";
    }

    @GetMapping("/books")
    public List<Book> getAllBooks() {
        System.out.println("📚 Fetching all books from database...");
        List<Book> books = bookService.getAllBooks();
        System.out.println("✅ Found " + books.size() + " books");
        return books;
    }

    @GetMapping("/books/search")
    public List<Book> searchBooks(@RequestParam String query) {
        System.out.println("🔍 Searching for: " + query);
        return bookService.searchBooks(query);
    }

// Add to existing BookController class

    @PostMapping("/books")
    public Book createBook(@RequestBody Book book) {
        System.out.println("➕ Creating new book: " + book.getTitle());
        return bookService.saveBook(book);
    }

    @GetMapping("/books/{id}")
    public Book getBookById(@PathVariable Long id) {
        System.out.println("🔍 Getting book by ID: " + id);
        return bookService.getBookById(id).orElse(null);
    }

    @PutMapping("/books/{id}")
    public Book updateBook(@PathVariable Long id, @RequestBody Book bookDetails) {
        System.out.println("✏️ Updating book ID: " + id);
        return bookService.updateBook(id, bookDetails);
    }

    @DeleteMapping("/books/{id}")
    public String deleteBook(@PathVariable Long id) {
        System.out.println("🗑️ Deleting book ID: " + id);
        bookService.deleteBook(id);
        return "Book deleted successfully";
    }
}