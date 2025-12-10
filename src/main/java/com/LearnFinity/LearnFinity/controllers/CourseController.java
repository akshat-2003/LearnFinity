package com.LearnFinity.LearnFinity.controllers;

import com.LearnFinity.LearnFinity.models.Course;
import com.LearnFinity.LearnFinity.services.CourseService;
import org.bson.types.ObjectId;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;

import java.io.IOException;
import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/course")
public class CourseController {

    @Autowired
    private CourseService courseService;

    @PostMapping("/addCourseByInstructor")
    public ResponseEntity<?> addCourseByAdmin(@RequestBody Course courseData, @RequestParam String username){
        return courseService.addCourseByInstructor(courseData, username);
    }

    @PostMapping("/addToCartByUser")
    public ResponseEntity<?> addToCartByUser(@RequestParam String courseId, @RequestParam String username){
        return courseService.addToCartByUser(courseId, username);
    }

    @DeleteMapping("/deleteFromCartByUser")
    public ResponseEntity<?> deleteFromCartByUser(@RequestParam String courseId, @RequestParam String username){
        return courseService.deleteFromCartByUser(courseId, username);
    }

    @GetMapping("/getUserCourses")
    public ResponseEntity<?> getUserCourses(@RequestParam String username){
        return courseService.getUserCourses(username);
    }

    @GetMapping("/getUserCart")
    public ResponseEntity<?> getUserCart(@RequestParam String username){
        return courseService.getUserCart(username);
    }

    @GetMapping("/getCourse")
    public ResponseEntity<?> getCourse(@RequestParam String couObjectId){
        return courseService.getCourse(couObjectId);
    }

    @PutMapping("/updateCourse")
    public ResponseEntity<?> updateCourse(@RequestBody Course course, @RequestParam String courseId){
        return courseService.updateCourse(course, courseId);
    }

    @PostMapping("/executeTransaction")
    public ResponseEntity<?> executeTransaction(@RequestBody Map<String, List<String>> request, @RequestParam String username){
        return courseService.purchaseCourses(request.get("courseIds"), username);
    }
}
