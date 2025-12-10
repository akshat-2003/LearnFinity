package com.LearnFinity.LearnFinity.services;

import com.LearnFinity.LearnFinity.models.Course;
import com.LearnFinity.LearnFinity.models.Instructor;
import com.LearnFinity.LearnFinity.models.Student;
import com.LearnFinity.LearnFinity.models.User;
import com.LearnFinity.LearnFinity.repositories.CourseRepo;
import com.LearnFinity.LearnFinity.repositories.StudentRepo;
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

@Component
@Configuration
@Service
public class StudentService {

    @Autowired
    private StudentRepo studentRepo;

    @Autowired
    private JWTService jwtService;

    @Autowired
    private AuthenticationManager authenticationManager;

    @Autowired
    private CourseRepo courseRepo;

    @Autowired
    private GridFsTemplate imageGridFsTemplate;

    private BCryptPasswordEncoder passwordEncoder = new BCryptPasswordEncoder(12);
    public boolean isUserRegistered(String username) {
        return studentRepo.findByUsername(username).isPresent();
    }
    public void handleRegister(Student newStudent){
        newStudent.setPassword(passwordEncoder.encode(newStudent.getPassword()));
        LocalDateTime now = LocalDateTime.now();
        newStudent.setRegistered(now);
        studentRepo.save(newStudent);
    }

    public ResponseEntity<?> handleLogin(Student student){
        return verify(student);
    }

    public List<Student> handleGetAll(){
        return studentRepo.findAll();
    }

    public ResponseEntity<?> verify(Student student){
        try {
            Authentication authentication = authenticationManager.authenticate(
                    new UsernamePasswordAuthenticationToken(student.getUsername(), student.getPassword()));

            if (authentication.isAuthenticated()) {
                String token = jwtService.generateToken(student.getUsername());
                return ResponseEntity.ok(token);
            }
        } catch (AuthenticationException e) {
            return ResponseEntity.status(HttpStatus.UNAUTHORIZED).body("Incorrect Credentials"); // 401 Unauthorized with message "Fail"
        }
        return ResponseEntity.status(HttpStatus.BAD_REQUEST).body("Something went wrong"); // Fallback response
    }

    public ResponseEntity<?> getFeaturedCourse(String username){
        List<Course> courses = courseRepo.findAll();
        Student student = studentRepo.findByUsername(username).orElse(null);
        if(student == null) {
            return ResponseEntity.status(400).body("User Not Found");
        }
        List<Course> remainingCourses = new ArrayList<>();
        for(Course course : courses){
            if(!student.getUserCourses().contains(course) && !student.getUserCart().contains(course)){
                remainingCourses.add(course);
            }
        }
        return ResponseEntity.ok().body(remainingCourses);
    }

    public Student findByEmail(String userEmail){
        return studentRepo.findByEmail(userEmail).orElse(null);
    }
    public Student findByUsername(String username)
    {
        return studentRepo.findByUsername(username).orElse(null);
    }
}
