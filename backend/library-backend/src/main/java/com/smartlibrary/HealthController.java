package com.smartlibrary;

import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RestController;
import java.util.HashMap;
import java.util.Map;

@RestController
public class HealthController {

    @GetMapping("/health")
    public Map<String, String> healthCheck() {
        Map<String, String> status = new HashMap<>();
        status.put("status", "UP");
        status.put("service", "Library Backend");
        return status;
    }

    @GetMapping("/api/books/health")
    public Map<String, String> apiHealth() {
        Map<String, String> status = new HashMap<>();
        status.put("status", "API is healthy");
        return status;
    }
}