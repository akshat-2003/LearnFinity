package com.LearnFinity.LearnFinity.repositories;

import com.LearnFinity.LearnFinity.models.Instructor;
import com.LearnFinity.LearnFinity.models.User;
import org.bson.types.ObjectId;
import org.springframework.data.mongodb.repository.MongoRepository;
import org.springframework.data.mongodb.repository.config.EnableMongoRepositories;
import org.springframework.stereotype.Repository;

import java.util.Optional;
@Repository
public interface InstructorRepo extends MongoRepository<Instructor, String> {
    Optional<Instructor> findByUsername(String username);
    Optional<Instructor> findByEmail(String email);
}

