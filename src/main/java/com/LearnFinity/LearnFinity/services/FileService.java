package com.LearnFinity.LearnFinity.services;

import com.LearnFinity.LearnFinity.models.*;
import com.LearnFinity.LearnFinity.repositories.*;
import org.bson.types.ObjectId;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Component;
import org.springframework.stereotype.Service;

import java.io.IOException;
import java.util.*;

@Service
@Component
public class FileService {

    @Autowired
    private InstructorRepo instructorRepo;

    @Autowired
    private StudentRepo studentRepo;

    @Autowired
    private CourseRepo courseRepo;

    public ResponseEntity<?> uploadImageInstructor(String imageUrl, String username){
        Instructor user = instructorRepo.findByUsername(username).orElse(null);
        if(user != null){
            user.setProfileImage(imageUrl);
            instructorRepo.save(user);
            return ResponseEntity.ok().body(Map.of("message", "ProfileUpdated"));
        }
        return new ResponseEntity<>("Not Uploaded", HttpStatus.NOT_FOUND);
    }

    public ResponseEntity<?> uploadImageStudent(String imageUrl, String username){
        Student user = studentRepo.findByUsername(username).orElse(null);
        if(user != null){
            user.setProfileImage(imageUrl);
            studentRepo.save(user);
            return ResponseEntity.ok().body(Map.of("message", "ProfileUpdated"));
        }
        return new ResponseEntity<>("Not Uploaded", HttpStatus.NOT_FOUND);
    }

    public ResponseEntity<?> uploadVideoInstructor(String videoUrl, String courseId){
        Course course = courseRepo.findById(courseId).orElse(null);
        if(course != null){
            List<String> oldLectures = course.getLectures();
            oldLectures.add(videoUrl);
            course.setLectures(oldLectures);
            courseRepo.save(course);
            return ResponseEntity.ok().body(Map.of("message", "Lecture Added"));
        }
        return new ResponseEntity<>("Not Uploaded", HttpStatus.NOT_FOUND);
    }

    public ResponseEntity<?> getImageInstructor(String username) {
        Instructor instructor = instructorRepo.findByUsername(username).orElse(null);
        if(instructor == null){
            return new ResponseEntity<>(HttpStatus.NOT_FOUND);
        }
        return ResponseEntity.ok().body(instructor.getProfileImage());
    }

    public ResponseEntity<?> getImageStudent(String username) throws IOException {
        Student student = studentRepo.findByUsername(username).orElse(null);
        if(student == null){
            return new ResponseEntity<>(HttpStatus.NOT_FOUND);
        }
        return ResponseEntity.ok().body(student.getProfileImage());
    }

    public ResponseEntity<?> getLectures(String courseId) throws IOException {
        Course course = courseRepo.findById(courseId).orElse(null);
        if(course == null){
            return new ResponseEntity<>(HttpStatus.NOT_FOUND);
        }
        List<String> allLectures = course.getLectures();
        return ResponseEntity.ok().body(allLectures);
    }
}
