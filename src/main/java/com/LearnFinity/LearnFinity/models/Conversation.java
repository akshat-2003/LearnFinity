package com.LearnFinity.LearnFinity.models;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;
import lombok.NonNull;
import org.springframework.data.annotation.Id;
import org.springframework.data.mongodb.core.index.Indexed;
import org.springframework.data.mongodb.core.mapping.DBRef;
import org.springframework.data.mongodb.core.mapping.Document;

import java.util.ArrayList;
import java.util.List;

@Data
@NoArgsConstructor
@AllArgsConstructor
@Document(collection = "Conversations")
public class Conversation {
    @Id
    private String conversationId;
    @Indexed(unique = true)
    @NonNull
    private String conversationName;
    @DBRef
    private List<Message> chats = new ArrayList<>();
}
