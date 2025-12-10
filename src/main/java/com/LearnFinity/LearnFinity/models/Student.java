package com.LearnFinity.LearnFinity.models;

import lombok.Data;
import lombok.NoArgsConstructor;
import org.bson.types.ObjectId;
import org.springframework.data.mongodb.core.mapping.DBRef;
import org.springframework.data.mongodb.core.mapping.Document;

import java.util.ArrayList;
import java.util.List;

@Document(collection="Student")
@Data
@NoArgsConstructor
public class Student extends User {
    @DBRef
    private List<Course> userCourses= new ArrayList<>();

    @DBRef
    private String profileImage;
}
