package com.demo.springapp.controller;


import com.demo.springapp.model.poll;
import com.demo.springapp.service.pollService;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import java.util.List;

@RestController
@RequestMapping("/api/poll")
public class pollController {
    private final pollService service;

    public pollController(pollService service) {
        this.service = service;
    }

    @GetMapping
    public List<poll> getAllCustomers() {
        return service.getAllCustomers();
    }

    @GetMapping("/{id}")
    public ResponseEntity<poll> getCustomerById(@PathVariable Long id) {
        return service.getCustomerById(id)
            .map(ResponseEntity::ok)
            .orElse(ResponseEntity.notFound().build());
    }

    @PostMapping
    public poll createCustomer(@RequestBody poll user1) {
        return service.createCustomer(user1);
    }

    @PutMapping("/{id}")
    public ResponseEntity<poll> updateCustomer(@PathVariable Long id, @RequestBody poll user1) {
        user1.setPollId(id);
        return ResponseEntity.ok(service.updateCustomer(user1));
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteCustomer(@PathVariable Long id) {
        service.deleteCustomer(id);
        return ResponseEntity.noContent().build();
    }
}

