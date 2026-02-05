package com.example.springapp.controller;

import org.springframework.web.bind.annotation.*;
import java.util.List;
import com.example.springapp.model.Fine;
import com.example.springapp.service.FineService;

@RestController
@RequestMapping("/api/fines")
public class FineController {

    private final FineService service;

    public FineController(FineService service) {
        this.service = service;
    }

    @PostMapping
    public Fine create(@RequestBody Fine fine) {
        return service.save(fine);
    }

    @GetMapping
    public List<Fine> getAll() {
        return service.getAll();
    }

    @GetMapping("/{id}")
    public Fine getById(@PathVariable Long id) {
        return service.getById(id);
    }

    @PutMapping("/{id}")
    public Fine update(@PathVariable Long id, @RequestBody Fine fine) {
        fine.setId(id);
        return service.save(fine);
    }

    @DeleteMapping("/{id}")
    public void delete(@PathVariable Long id) {
        service.delete(id);
    }
}
