package com.example.springapp.repository;

import org.springframework.data.jpa.repository.JpaRepository;
import com.example.springapp.model.Member;

public interface MemberRepository extends JpaRepository<Member, Long> {}
