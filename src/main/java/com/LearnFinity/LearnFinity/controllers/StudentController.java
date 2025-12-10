package com.LearnFinity.LearnFinity.controllers;

import com.LearnFinity.LearnFinity.models.Instructor;
import com.LearnFinity.LearnFinity.models.Student;
import com.LearnFinity.LearnFinity.services.FileService;
import com.LearnFinity.LearnFinity.services.StudentService;
import org.bson.types.ObjectId;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;

import java.io.IOException;
import java.util.List;

@RestController
@RequestMapping("/student")
public class StudentController {
    @Autowired
    private StudentService studentService;

    @Autowired
    private FileService fileService;

    @PostMapping("/login")
    public ResponseEntity<?> loginUser(@RequestBody Student student){

        if (!studentService.isUserRegistered(student.getUsername())) {
            System.out.println(student);
            return ResponseEntity.status(401) // 401 Unauthorized
                    .body("{\"message\": \"User not registered. Please register first.\", \"redirect\": \"/user/register\"}");
        }
        return ResponseEntity.ok(studentService.handleLogin(student));
    }

    @GetMapping("/getAllUser")
    public List<Student> getUser(){
        return studentService.handleGetAll();
    }

    @PostMapping("/imageUploadStudent")
    public ResponseEntity<?> uploadImage(@RequestBody String imageUrl, @RequestParam String username){
        return fileService.uploadImageStudent(imageUrl, username);
    }

    @GetMapping("/imageDownloadStudent")
    public ResponseEntity<?> getImage(@RequestParam String username) throws IOException {
        return fileService.getImageStudent(username);
    }

    @GetMapping("/getLectures")
    public ResponseEntity<?> getVideo(@RequestParam String courseId) throws IOException {
        return fileService.getLectures(courseId);
    }

    @GetMapping("/getFeaturedCourse")
    public ResponseEntity<?> getFeaturedCourse(@RequestParam String username){
        return studentService.getFeaturedCourse(username);
    }
    @GetMapping("/getUserDetails")
    public ResponseEntity<?> getUserDetails(@RequestParam String username) {
        System.out.println("Hello This  is UserStudent details"+username);
        Student student = studentService.findByUsername(username);
        if (student == null) {
            return ResponseEntity.status(404).body("{\"message\": \"User not found.\"}");
        }
        return ResponseEntity.ok(student);
    }
}
