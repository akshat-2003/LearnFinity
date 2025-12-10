package com.LearnFinity.LearnFinity.models;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;
import org.springframework.data.annotation.Id;
import org.springframework.data.mongodb.core.mapping.Document;

import java.time.LocalDateTime;

@Data
@NoArgsConstructor
@AllArgsConstructor
@Document(collection = "Messages")
public class Message {
    @Id
    private String messageId;
    private String sender;
    private String recipient;
    private String message;
    private LocalDateTime issued;
}
