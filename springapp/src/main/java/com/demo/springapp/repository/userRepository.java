package com.demo.springapp.repository;
import com.demo.springapp.model.user;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;



@Repository
public interface userRepository extends JpaRepository<user, Long> {
  
}
