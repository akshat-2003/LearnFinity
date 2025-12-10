package com.LearnFinity.LearnFinity.repositories;

import com.LearnFinity.LearnFinity.models.Conversation;
import org.bson.types.ObjectId;
import org.springframework.data.mongodb.repository.MongoRepository;

import java.util.Optional;

public interface ConversationRepo extends MongoRepository<Conversation, String> {
    public Optional<Conversation> findByConversationName(String conversationName);
}
