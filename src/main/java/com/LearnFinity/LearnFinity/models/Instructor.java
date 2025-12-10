package com.LearnFinity.LearnFinity.models;

import lombok.Data;
import lombok.NoArgsConstructor;
import org.springframework.data.mongodb.core.mapping.DBRef;
import org.springframework.data.mongodb.core.mapping.Document;

import java.util.ArrayList;
import java.util.List;
import java.util.SimpleTimeZone;

@Document(collection = "Instructor")
@Data
@NoArgsConstructor
public class Instructor extends User{
    @DBRef
    private List<Course> InstructorCourses = new ArrayList<>();

    @DBRef
    private String profileImage;
}
