package com.demo.springapp.repository;



import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import com.demo.springapp.model.event;

@Repository
public interface eventRepository extends JpaRepository<event, Long> {
}

