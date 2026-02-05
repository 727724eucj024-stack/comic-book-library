package com.example.springapp.service;

import org.springframework.stereotype.Service;
import java.util.List;
import com.example.springapp.model.Borrow;
import com.example.springapp.repository.BorrowRepository;

@Service
public class BorrowService {

    private final BorrowRepository repo;

    public BorrowService(BorrowRepository repo) {
        this.repo = repo;
    }

    public Borrow save(Borrow borrow) {
        return repo.save(borrow);
    }

    public List<Borrow> getAll() {
        return repo.findAll();
    }

    public Borrow getById(Long id) {
        return repo.findById(id).orElse(null);
    }

    public void delete(Long id) {
        repo.deleteById(id);
    }
}
