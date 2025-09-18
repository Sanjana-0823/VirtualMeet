package com.demo.springapp.service;


import com.demo.springapp.model.event;
import com.demo.springapp.repository.eventRepository;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Optional;

@Service
public class eventService {
    
    private final eventRepository repo;

    public eventService(eventRepository repo) {
        this.repo = repo;
    }

    public List<event> getAllCustomers() {
        return repo.findAll();
    }

    public Optional<event> getCustomerById(Long id) {
        return repo.findById(id);
    }

    public event createCustomer(event user1) {
        return repo.save(user1);
    }

    public event updateCustomer(event user1) {
        return repo.save(user1);
    }

    public void deleteCustomer(Long id) {
        repo.deleteById(id);
    }
}

