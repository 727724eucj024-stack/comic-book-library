package com.example.springapp.controller;

import org.springframework.web.bind.annotation.*;
import java.util.List;
import com.example.springapp.model.Borrow;
import com.example.springapp.service.BorrowService;

@RestController
@RequestMapping("/api/borrows")
public class BorrowController {

    private final BorrowService service;

    public BorrowController(BorrowService service) {
        this.service = service;
    }

    @PostMapping
    public Borrow create(@RequestBody Borrow borrow) {
        return service.save(borrow);
    }

    @GetMapping
    public List<Borrow> getAll() {
        return service.getAll();
    }

    @GetMapping("/{id}")
    public Borrow getById(@PathVariable Long id) {
        return service.getById(id);
    }

    @PutMapping("/{id}")
    public Borrow update(@PathVariable Long id, @RequestBody Borrow borrow) {
        borrow.setId(id);
        return service.save(borrow);
    }

    @DeleteMapping("/{id}")
    public void delete(@PathVariable Long id) {
        service.delete(id);
    }
}
