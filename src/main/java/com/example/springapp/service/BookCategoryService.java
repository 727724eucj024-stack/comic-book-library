package com.example.springapp.service;

import org.springframework.stereotype.Service;
import java.util.List;
import com.example.springapp.model.BookCategory;
import com.example.springapp.repository.BookCategoryRepository;

@Service
public class BookCategoryService {

    private final BookCategoryRepository repo;

    public BookCategoryService(BookCategoryRepository repo) {
        this.repo = repo;
    }

    public BookCategory save(BookCategory category) {
        return repo.save(category);
    }

    public List<BookCategory> getAll() {
        return repo.findAll();
    }

    public BookCategory getById(Long id) {
        return repo.findById(id).orElse(null);
    }

    public void delete(Long id) {
        repo.deleteById(id);
    }
}
