package com.demo.springapp.service;


import com.demo.springapp.model.poll;
import com.demo.springapp.repository.pollRepository;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Optional;

@Service
public class pollService {
    
    private final pollRepository repo;

    public pollService(pollRepository repo) {
        this.repo = repo;
    }

    public List<poll> getAllCustomers() {
        return repo.findAll();
    }

    public Optional<poll> getCustomerById(Long id) {
        return repo.findById(id);
    }

    public poll createCustomer(poll user1) {
        return repo.save(user1);
    }

    public poll updateCustomer(poll user1) {
        return repo.save(user1);
    }

    public void deleteCustomer(Long id) {
        repo.deleteById(id);
    }
}


