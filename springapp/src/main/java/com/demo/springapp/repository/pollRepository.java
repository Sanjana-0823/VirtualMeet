package com.demo.springapp.repository;



import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import com.demo.springapp.model.poll;

@Repository
public interface pollRepository extends JpaRepository<poll, Long> {
}

