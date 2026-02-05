package com.example.springapp.repository;

import org.springframework.data.jpa.repository.JpaRepository;
import com.example.springapp.model.BookCategory;

public interface BookCategoryRepository extends JpaRepository<BookCategory, Long> {}
