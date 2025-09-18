package com.demo.springapp.service;


import com.demo.springapp.model.notes;
import com.demo.springapp.repository.notesRepository;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Optional;

@Service
public class notesService {
    
    private final notesRepository repo;

    public notesService(notesRepository repo) {
        this.repo = repo;
    }

    public List<notes> getAllCustomers() {
        return repo.findAll();
    }

    public Optional<notes> getCustomerById(Long id) {
        return repo.findById(id);
    }

    public notes createCustomer(notes user1) {
        return repo.save(user1);
    }

    public notes updateCustomer(notes user1) {
        return repo.save(user1);
    }

    public void deleteCustomer(Long id) {
        repo.deleteById(id);
    }
}


