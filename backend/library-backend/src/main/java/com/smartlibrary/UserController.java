package com.smartlibrary;

import com.smartlibrary.model.User;
import com.smartlibrary.service.UserService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;
import java.util.List;

@RestController
@RequestMapping("/api/users")
public class UserController {

    @Autowired
    private UserService userService;

    // GET all users
    @GetMapping
    public List<User> getAllUsers() {
        System.out.println("👥 Getting all users...");
        return userService.getAllUsers();
    }

    // POST with form data
    @PostMapping
    public User createUser(@RequestParam String username,
                           @RequestParam String email,
                           @RequestParam String password,
                           @RequestParam String firstName,
                           @RequestParam String lastName,
                           @RequestParam(required = false, defaultValue = "STUDENT") String role,
                           @RequestParam(required = false) String libraryCardId) {
        System.out.println("➕ Creating user: " + username);

        User user = new User();
        user.setUsername(username);
        user.setEmail(email);
        user.setPassword(password);
        user.setFirstName(firstName);
        user.setLastName(lastName);
        user.setRole(role);
        user.setLibraryCardId(libraryCardId);

        return userService.saveUser(user);
    }

    // GET user by ID
    @GetMapping("/{id}")
    public User getUserById(@PathVariable Long id) {
        System.out.println("🔍 Getting user by ID: " + id);
        return userService.getUserById(id).orElse(null);
    }

    // SIMPLE test endpoint (no parameters needed)
    @PostMapping("/simple")
    public String createSimpleUser() {
        System.out.println("🎯 Creating simple test user...");

        User user = new User();
        user.setUsername("simpleuser");
        user.setEmail("simple@test.com");
        user.setPassword("simplepass");
        user.setFirstName("Simple");
        user.setLastName("User");
        user.setRole("STUDENT");
        user.setLibraryCardId("SIMPLE001");

        User savedUser = userService.saveUser(user);
        return "User created with ID: " + savedUser.getUserId();
    }
}