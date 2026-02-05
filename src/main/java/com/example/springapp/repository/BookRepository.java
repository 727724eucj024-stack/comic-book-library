package com.example.springapp.repository;

import org.springframework.data.jpa.repository.JpaRepository;
import com.example.springapp.model.Book;

public interface BookRepository extends JpaRepository<Book, Long> {}
