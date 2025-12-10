package com.LearnFinity.LearnFinity.services;

import com.LearnFinity.LearnFinity.models.Course;
import com.LearnFinity.LearnFinity.models.Instructor;
import com.LearnFinity.LearnFinity.repositories.InstructorRepo;
import com.mongodb.client.gridfs.model.GridFSFile;
import org.apache.commons.io.IOUtils;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.annotation.Configuration;
import org.springframework.data.mongodb.core.query.Criteria;
import org.springframework.data.mongodb.core.query.Query;
import org.springframework.data.mongodb.gridfs.GridFsResource;
import org.springframework.data.mongodb.gridfs.GridFsTemplate;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.AuthenticationException;
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;
import org.springframework.stereotype.Component;
import org.springframework.stereotype.Service;

import java.io.IOException;
import java.time.LocalDateTime;
import java.util.*;

@Service
@Component
@Configuration
public class InstructorService {
    @Autowired
    private InstructorRepo instructorRepo;

    @Autowired
    private JWTService jwtService;

    @Autowired
    private AuthenticationManager authenticationManager;

    @Autowired
    private GridFsTemplate imageGridFsTemplate;

    private BCryptPasswordEncoder passwordEncoder = new BCryptPasswordEncoder(12);
    public boolean isUserRegistered(String username) {
        return instructorRepo.findByUsername(username).isPresent();
    }
    public void handleRegister(Instructor newInstructor){
        newInstructor.setPassword(passwordEncoder.encode(newInstructor.getPassword()));
        LocalDateTime now = LocalDateTime.now();
        newInstructor.setRegistered(now);
        instructorRepo.save(newInstructor);
    }

    public ResponseEntity<?> handleLogin(Instructor instructor){
        return verify(instructor);
    }

    public List<Instructor> handleGetAll(){
        return instructorRepo.findAll();
    }

    public ResponseEntity<?> verify(Instructor instructor){
        System.out.println(instructor);
        try {
            Authentication authentication = authenticationManager.authenticate(
                    new UsernamePasswordAuthenticationToken(instructor.getUsername(), instructor.getPassword()));

            if (authentication.isAuthenticated()) {
                String token = jwtService.generateToken(instructor.getUsername());
                return ResponseEntity.ok(token);
            }
        } catch (AuthenticationException e) {
            return ResponseEntity.status(HttpStatus.UNAUTHORIZED).body("Incorrect Credentials"); 
        }
        return ResponseEntity.status(HttpStatus.BAD_REQUEST).body("Something went wrong");
    }

    public ResponseEntity<?> getAllCourses(String username){
        Instructor instructor = instructorRepo.findByUsername(username).orElse(null);
        if(instructor == null){
            return ResponseEntity.status(400).body(Map.of("Message", "User not found"));
        }
        List<Course> courses = instructor.getInstructorCourses();
        return ResponseEntity.ok().body(courses);
    }

    public Instructor findByEmail(String userEmail){
        return instructorRepo.findByEmail(userEmail).orElse(null);
    }
    public Instructor findByUsername(String username)
    {
        return instructorRepo.findByUsername(username).orElse(null);
    }
}
