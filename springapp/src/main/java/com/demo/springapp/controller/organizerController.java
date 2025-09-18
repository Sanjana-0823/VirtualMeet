

package com.demo.springapp.controller;



import com.demo.springapp.model.OrganizerProfile;
import com.demo.springapp.service.organizerService;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import java.util.List;

@RestController
@RequestMapping("/api/organizer")
public class organizerController {
    private final organizerService service;

    public organizerController(organizerService service) {
        this.service = service;
    }

    @GetMapping
    public List<OrganizerProfile> getAllCustomers() {
        return service.getAllCustomers();
    }

    @GetMapping("/{id}")
    public ResponseEntity<OrganizerProfile> getCustomerById(@PathVariable Long id) {
        return service.getCustomerById(id)
            .map(ResponseEntity::ok)
            .orElse(ResponseEntity.notFound().build());
    }

    @PostMapping
    public OrganizerProfile createCustomer(@RequestBody OrganizerProfile user1) {
        return service.createCustomer(user1);
    }

    @PutMapping("/{id}")
    public ResponseEntity<OrganizerProfile> updateCustomer(@PathVariable Long id, @RequestBody OrganizerProfile user1) {
        user1.setOrganizerId(id);
        return ResponseEntity.ok(service.updateCustomer(user1));
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteCustomer(@PathVariable Long id) {
        service.deleteCustomer(id);
        return ResponseEntity.noContent().build();
    }
}

