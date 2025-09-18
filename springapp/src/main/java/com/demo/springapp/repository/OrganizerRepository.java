package com.demo.springapp.repository;



import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import com.demo.springapp.model.OrganizerProfile;

@Repository
public interface OrganizerRepository extends JpaRepository<OrganizerProfile, Long> {
}
