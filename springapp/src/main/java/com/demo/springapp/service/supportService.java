package com.demo.springapp.service;


import com.demo.springapp.model.SupportTicket;
import com.demo.springapp.repository.SupportRepository;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Optional;

@Service
public class supportService {
    
    private final SupportRepository repo;

    public supportService(SupportRepository repo) {
        this.repo = repo;
    }

    public List<SupportTicket> getAllCustomers() {
        return repo.findAll();
    }

    public Optional<SupportTicket> getCustomerById(Long id) {
        return repo.findById(id);
    }

    public SupportTicket createCustomer(SupportTicket user1) {
        return repo.save(user1);
    }

    public SupportTicket updateCustomer(SupportTicket user1) {
        return repo.save(user1);
    }

    public void deleteCustomer(Long id) {
        repo.deleteById(id);
    }
}


