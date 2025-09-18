package com.demo.springapp.repository;


import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import com.demo.springapp.model.SupportTicket;

@Repository
public interface SupportRepository extends JpaRepository<SupportTicket, Long> {
}

