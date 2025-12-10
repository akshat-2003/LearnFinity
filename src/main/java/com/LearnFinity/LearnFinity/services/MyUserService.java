package com.LearnFinity.LearnFinity.services;

import com.LearnFinity.LearnFinity.models.Instructor;
import com.LearnFinity.LearnFinity.models.InstructorPrincipal;
import com.LearnFinity.LearnFinity.models.Student;
import com.LearnFinity.LearnFinity.models.StudentPrincipal;
import com.LearnFinity.LearnFinity.repositories.InstructorRepo;
import com.LearnFinity.LearnFinity.repositories.StudentRepo;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.security.core.userdetails.UserDetailsService;
import org.springframework.security.core.userdetails.UsernameNotFoundException;
import org.springframework.stereotype.Service;

import java.util.Optional;

@Service
public class MyUserService implements UserDetailsService {
    @Autowired
    private StudentRepo studentRepo;
    @Autowired
    private InstructorRepo instructorRepo;


    @Override
    public UserDetails loadUserByUsername(String username) throws UsernameNotFoundException {
        Optional<Student> studentOpt = studentRepo.findByUsername(username);
        if (studentOpt.isPresent()) {
            return new StudentPrincipal(studentOpt.get());
        }

        Optional<Instructor> instructorOpt = instructorRepo.findByUsername(username);
        if (instructorOpt.isPresent()) {
            return new InstructorPrincipal(instructorOpt.get());
        }

        throw new UsernameNotFoundException("User not found with username: " + username);

    }
}
