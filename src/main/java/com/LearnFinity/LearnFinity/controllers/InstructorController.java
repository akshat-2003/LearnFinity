package com.LearnFinity.LearnFinity.controllers;

import com.LearnFinity.LearnFinity.models.Instructor;
import com.LearnFinity.LearnFinity.services.FileService;
import com.LearnFinity.LearnFinity.services.InstructorService;
import org.bson.types.ObjectId;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;

import java.io.IOException;
import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/instructor")
public class InstructorController {
    @Autowired
    private InstructorService instructorService;

    @Autowired
    private FileService fileService;

    @PostMapping("/login")
    public ResponseEntity<?> loginUser(@RequestBody Instructor instructor){
        System.out.println(instructor.getUsername());
        if (!instructorService.isUserRegistered(instructor.getUsername())) {
            System.out.println(instructor);
            return ResponseEntity.status(401) // 401 Unauthorized
                    .body("{\"message\": \"User not registered. Please register first.\", \"redirect\": \"/instructor/register\"}");
        }
        return ResponseEntity.ok(instructorService.handleLogin(instructor));
    }

    @GetMapping("/getAllInstructor")
    public List<Instructor> getUser(){
        return instructorService.handleGetAll();
    }

    @PostMapping("/imageUploadInstructor")
    public ResponseEntity<?> uploadImageInstructor(@RequestBody String imageUrl ,@RequestParam String username) throws IOException {
        return fileService.uploadImageInstructor(imageUrl, username);
    }

    @PostMapping("/videoUploadInstructor")
    public ResponseEntity<?> uploadVideo(@RequestBody String videoUrl, @RequestParam String courseId){
        return fileService.uploadVideoInstructor(videoUrl, courseId);
    }

    @GetMapping("/imageDownloadInstructor")
    public ResponseEntity<?> getImage(@RequestParam String username) throws IOException {
        return fileService.getImageInstructor(username);
    }

    @GetMapping("/getLectures")
    public ResponseEntity<?> getVideo(@RequestParam String courseId) throws IOException {
        return fileService.getLectures(courseId);
    }

    @GetMapping("/getCourses")
    public ResponseEntity<?> getCourses(@RequestParam String username) throws IOException {
        return instructorService.getAllCourses(username);
    }
    @GetMapping("/getUserDetails")
    public ResponseEntity<?> getUserDetails(@RequestParam String username) {
        System.out.println("Hello This  is User details"+username);
        Instructor instructor = instructorService.findByUsername(username);
        if (instructor == null) {
            return ResponseEntity.status(404).body("{\"message\": \"User not found.\"}");
        }
        return ResponseEntity.ok(instructor);
    }

}
