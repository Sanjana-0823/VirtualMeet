package com.demo.springapp.controller;



import com.demo.springapp.model.notes;
import com.demo.springapp.service.notesService;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import java.util.List;

@RestController
@RequestMapping("/api/notes")
public class notesController {
    private final notesService service;

    public notesController(notesService service) {
        this.service = service;
    }

    @GetMapping
    public List<notes> getAllCustomers() {
        return service.getAllCustomers();
    }

    @GetMapping("/{id}")
    public ResponseEntity<notes> getCustomerById(@PathVariable Long id) {
        return service.getCustomerById(id)
            .map(ResponseEntity::ok)
            .orElse(ResponseEntity.notFound().build());
    }

    @PostMapping
    public notes createCustomer(@RequestBody notes user1) {
        return service.createCustomer(user1);
    }

    @PutMapping("/{id}")
    public ResponseEntity<notes> updateCustomer(@PathVariable Long id, @RequestBody notes user1) {
        user1.setNoteId(id);
        return ResponseEntity.ok(service.updateCustomer(user1));
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteCustomer(@PathVariable Long id) {
        service.deleteCustomer(id);
        return ResponseEntity.noContent().build();
    }
}

