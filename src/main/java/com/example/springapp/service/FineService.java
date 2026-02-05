package com.example.springapp.service;

import org.springframework.stereotype.Service;
import java.util.List;
import com.example.springapp.model.Fine;
import com.example.springapp.repository.FineRepository;

@Service
public class FineService {

    private final FineRepository repo;

    public FineService(FineRepository repo) {
        this.repo = repo;
    }

    public Fine save(Fine fine) {
        return repo.save(fine);
    }

    public List<Fine> getAll() {
        return repo.findAll();
    }

    public Fine getById(Long id) {
        return repo.findById(id).orElse(null);
    }

    public void delete(Long id) {
        repo.deleteById(id);
    }
}
