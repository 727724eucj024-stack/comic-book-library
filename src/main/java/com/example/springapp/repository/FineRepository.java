package com.example.springapp.repository;

import org.springframework.data.jpa.repository.JpaRepository;
import com.example.springapp.model.Fine;

public interface FineRepository extends JpaRepository<Fine, Long> {}
