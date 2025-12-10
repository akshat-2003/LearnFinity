package com.LearnFinity.LearnFinity.models;

import com.mongodb.lang.NonNull;
import lombok.Data;
import lombok.NoArgsConstructor;
import org.springframework.data.annotation.Id;
import org.springframework.data.mongodb.core.mapping.DBRef;
import org.springframework.data.mongodb.core.mapping.Document;

import java.time.LocalDateTime;
import java.util.ArrayList;
import java.util.List;

@Document(collection = "Courses")
@Data
@NoArgsConstructor
public class Course {
    @Id
    private String courseId;
    @NonNull
    private String courseName;
    private String courseImage;
    private float price;
    @NonNull
    private String instructorName;
    @NonNull
    private String title;
    private float rating = 0;
    private LocalDateTime createdTime;
    private long studentsEnrolled = 0;
    @NonNull
    private String description;
    @DBRef
    private List<String> lectures = new ArrayList<>();
}
