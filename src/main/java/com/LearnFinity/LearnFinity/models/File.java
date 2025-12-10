package com.LearnFinity.LearnFinity.models;

import lombok.Data;
import lombok.NoArgsConstructor;
import org.springframework.data.annotation.Id;

@Data
@NoArgsConstructor
public class File {
    @Id
    private String id;       // MongoDB document ID
    private String fileId;   // Reference to the GridFS file ID
}
