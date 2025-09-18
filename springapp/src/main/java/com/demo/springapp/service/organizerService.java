package com.demo.springapp.service;


import com.demo.springapp.model.OrganizerProfile;
import com.demo.springapp.repository.OrganizerRepository;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Optional;

@Service
public class organizerService {
    
    private final OrganizerRepository repo;

    public organizerService(OrganizerRepository repo) {
        this.repo = repo;
    }

    public List<OrganizerProfile> getAllCustomers() {
        return repo.findAll();
    }

    public Optional<OrganizerProfile> getCustomerById(Long id) {
        return repo.findById(id);
    }

    public OrganizerProfile createCustomer(OrganizerProfile user1) {
        return repo.save(user1);
    }

    public OrganizerProfile updateCustomer(OrganizerProfile user1) {
        return repo.save(user1);
    }

    public void deleteCustomer(Long id) {
        repo.deleteById(id);
    }
}


