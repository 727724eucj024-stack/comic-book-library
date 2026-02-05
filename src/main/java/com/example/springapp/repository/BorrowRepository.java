package com.example.springapp.repository;

import org.springframework.data.jpa.repository.JpaRepository;
import com.example.springapp.model.Borrow;

public interface BorrowRepository extends JpaRepository<Borrow, Long> {}
