package com.demo.springapp.controller;


import com.demo.springapp.model.SupportTicket;
import com.demo.springapp.service.supportService;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import java.util.List;

@RestController
@RequestMapping("/api/support")
public class supportController {
    private final supportService service;

    public supportController(supportService service) {
        this.service = service;
    }

    @GetMapping
    public List<SupportTicket> getAllCustomers() {
        return service.getAllCustomers();
    }

    @GetMapping("/{id}")
    public ResponseEntity<SupportTicket> getCustomerById(@PathVariable Long id) {
        return service.getCustomerById(id)
            .map(ResponseEntity::ok)
            .orElse(ResponseEntity.notFound().build());
    }

    @PostMapping
    public SupportTicket createCustomer(@RequestBody SupportTicket user1) {
        return service.createCustomer(user1);
    }

    @PutMapping("/{id}")
    public ResponseEntity<SupportTicket> updateCustomer(@PathVariable Long id, @RequestBody SupportTicket user1) {
        user1.setSupportId(id);
        return ResponseEntity.ok(service.updateCustomer(user1));
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteCustomer(@PathVariable Long id) {
        service.deleteCustomer(id);
        return ResponseEntity.noContent().build();
    }
}

