package com.example.springapp.controller;

import org.springframework.web.bind.annotation.*;
import java.util.List;
import com.example.springapp.model.BookCategory;
import com.example.springapp.service.BookCategoryService;

@RestController
@RequestMapping("/api/categories")
public class BookCategoryController {

    private final BookCategoryService service;

    public BookCategoryController(BookCategoryService service) {
        this.service = service;
    }

    @PostMapping
    public BookCategory create(@RequestBody BookCategory category) {
        return service.save(category);
    }

    @GetMapping
    public List<BookCategory> getAll() {
        return service.getAll();
    }

    @GetMapping("/{id}")
    public BookCategory getById(@PathVariable Long id) {
        return service.getById(id);
    }

    @PutMapping("/{id}")
    public BookCategory update(@PathVariable Long id, @RequestBody BookCategory category) {
        category.setId(id);
        return service.save(category);
    }

    @DeleteMapping("/{id}")
    public void delete(@PathVariable Long id) {
        service.delete(id);
    }
}
