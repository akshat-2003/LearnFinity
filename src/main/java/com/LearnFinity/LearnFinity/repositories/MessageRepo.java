package com.LearnFinity.LearnFinity.repositories;

import com.LearnFinity.LearnFinity.models.Message;
import org.springframework.data.mongodb.repository.MongoRepository;

public interface MessageRepo extends MongoRepository<Message,String> {
}
