package com.example.springapp.service;

import org.springframework.stereotype.Service;
import java.util.List;
import com.example.springapp.model.Member;
import com.example.springapp.repository.MemberRepository;

@Service
public class MemberService {

    private final MemberRepository repo;

    public MemberService(MemberRepository repo) {
        this.repo = repo;
    }

    public Member save(Member member) {
        return repo.save(member);
    }

    public List<Member> getAll() {
        return repo.findAll();
    }

    public Member getById(Long id) {
        return repo.findById(id).orElse(null);
    }

    public void delete(Long id) {
        repo.deleteById(id);
    }
}
