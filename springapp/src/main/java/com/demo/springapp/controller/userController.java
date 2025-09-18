package com.demo.springapp.controller;

import com.demo.springapp.model.user;
import com.demo.springapp.service.UserService;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import java.util.List;

@RestController
@RequestMapping("/api/users")
public class userController {
    private final UserService service;

    public userController(UserService service) {
        this.service = service;
    }

    @GetMapping
    public List<user> getAllCustomers() {
        return service.getAllCustomers();
    }

    @GetMapping("/{id}")
    public ResponseEntity<user> getCustomerById(@PathVariable Long id) {
        return service.getCustomerById(id)
            .map(ResponseEntity::ok)
            .orElse(ResponseEntity.notFound().build());
    }

    @PostMapping
    public user createCustomer(@RequestBody user user1) {
        return service.createCustomer(user1);
    }

    @PutMapping("/{id}")
    public ResponseEntity<user> updateCustomer(@PathVariable Long id, @RequestBody user user1) {
        user1.setUserId(id);
        return ResponseEntity.ok(service.updateCustomer(user1));
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteCustomer(@PathVariable Long id) {
        service.deleteCustomer(id);
        return ResponseEntity.noContent().build();
    }
}
