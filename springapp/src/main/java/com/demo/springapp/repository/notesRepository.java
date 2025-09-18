package com.demo.springapp.repository;



import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import com.demo.springapp.model.notes;

@Repository
public interface notesRepository extends JpaRepository<notes, Long> {
}
