package com.LearnFinity.LearnFinity.services;

import com.LearnFinity.LearnFinity.models.*;
import com.LearnFinity.LearnFinity.repositories.CourseRepo;
import com.LearnFinity.LearnFinity.repositories.InstructorRepo;
import com.LearnFinity.LearnFinity.repositories.StudentRepo;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.stereotype.Component;
import org.springframework.stereotype.Service;
import org.springframework.web.server.ResponseStatusException;

import java.time.LocalDateTime;
import java.util.ArrayList;
import java.util.List;

@Service
@Component
public class CourseService {

    @Autowired
    private CourseRepo courseRepo;

    @Autowired
    private StudentRepo studentRepo;

    @Autowired
    private InstructorRepo instructorRepo;

    public ResponseEntity<?> addCourseByInstructor(Course course, String username){
        course.setCreatedTime(LocalDateTime.now());
        Instructor curInstructor = instructorRepo.findByUsername(username).orElse(null);

        if (curInstructor != null) {
            courseRepo.save(course);
            curInstructor.getInstructorCourses().add(course);
            instructorRepo.save(curInstructor);
            List<Course> allCourses = curInstructor.getInstructorCourses();
            return ResponseEntity.status(HttpStatus.CREATED).body(allCourses);
        } else {
            return ResponseEntity.status(HttpStatus.NOT_FOUND).body("Instructor not found!");
        }
    }

    public ResponseEntity<?> addToCartByUser(String courseId, String username){
        Student currentUser = studentRepo.findByUsername(username).orElse(null);
        Course addedCourse = courseRepo.findById(courseId).orElse(null);
        if(currentUser != null && addedCourse != null) {
            List<Course> currentCart = currentUser.getUserCart();
            currentCart.add(addedCourse);
            currentUser.setUserCart(currentCart);
            studentRepo.save(currentUser);
            return ResponseEntity.status(HttpStatus.CREATED).body("Course Added to Cart");
        }
        return ResponseEntity.status(HttpStatus.NOT_FOUND).body("Course not added to Cart");
    }

    public ResponseEntity<?> deleteFromCartByUser(String courseId, String username){
        Student currentUser = studentRepo.findByUsername(username).orElse(null);
        if(currentUser != null) {
            List<Course> currentCart = currentUser.getUserCart();
            currentCart.removeIf(courses -> courses.getCourseId().equals(courseId));
            currentUser.setUserCart(currentCart);
            studentRepo.save(currentUser);
            return ResponseEntity.status(HttpStatus.CREATED).body(currentCart);
        }
        return ResponseEntity.status(HttpStatus.NOT_FOUND).body("Course not deleted from Cart");
    }

    public ResponseEntity<?> getUserCourses(String username){
        Student currentUser = studentRepo.findByUsername(username).orElse(null);
        if(currentUser != null){
            return new ResponseEntity<>(currentUser.getUserCourses(), HttpStatus.OK);
        }
        return new ResponseEntity<>(HttpStatus.NOT_FOUND);
    }

    public ResponseEntity<?> getUserCart(String username){
        Student currentUser = studentRepo.findByUsername(username).orElse(null);
        if(currentUser != null){
            return new ResponseEntity<>(currentUser.getUserCart(), HttpStatus.OK);
        }
        return new ResponseEntity<>(HttpStatus.NOT_FOUND);
    }

    public ResponseEntity<?> getCourse(String couObjectId) {
        Course course=courseRepo.findById(couObjectId).orElse(null);
        if(course==null){
            return new ResponseEntity<>(HttpStatus.NOT_FOUND);
        }
        return new ResponseEntity<>(course,HttpStatus.OK);
    }

    public ResponseEntity<?> handleTransactionVerification(String username){
        Student user= studentRepo.findByUsername(username).orElse(null);
        if(user==null){
            return new ResponseEntity<>(HttpStatus.NOT_FOUND);
        }
        List<Course> allCourses= user.getUserCourses();
        List<Course> allCartCourses= user.getUserCart();
        allCourses.addAll(allCartCourses);
        studentRepo.save(user);
        return new ResponseEntity<>(HttpStatus.OK);
    }

    public ResponseEntity<?> updateCourse(Course course, String courseId){
        Course existingCourse = courseRepo.findById(courseId).orElse(null);
        if(existingCourse == null){
            return ResponseEntity.status(400).body("Not Found");
        }
        existingCourse.setTitle(course.getTitle());
        existingCourse.setCourseImage(course.getCourseImage() == null ? existingCourse.getCourseImage() : course.getCourseImage());
        existingCourse.setPrice(course.getPrice());
        existingCourse.setDescription(course.getDescription());
        existingCourse.setRating(course.getRating());
        existingCourse.setInstructorName(course.getInstructorName());

        courseRepo.save(existingCourse);
        return ResponseEntity.ok().body("Updated");
    }

    public ResponseEntity<?> purchaseCourses(List<String> courseIds, String username) {
        Student currentUser = studentRepo.findByUsername(username)
            .orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "User not found"));

        if (currentUser.getUserCart().isEmpty()) {
            return ResponseEntity.status(HttpStatus.NO_CONTENT).body("User cart is empty");
        }

        List<Course> purchasedCourses = new ArrayList<>();
        for (String courseId : courseIds) {
            Course course = courseRepo.findById(courseId).orElse(null);
            if(course == null) new ResponseStatusException(HttpStatus.NOT_FOUND, "Course not found: " + courseId);
            purchasedCourses.add(course);
        }

        currentUser.getUserCourses().addAll(purchasedCourses);
        currentUser.getUserCart().clear();
        studentRepo.save(currentUser);

        return ResponseEntity.ok("Courses purchased successfully");
    }
}