package com.LearnFinity.LearnFinity.config;

import com.mongodb.client.MongoClient;
import com.mongodb.client.MongoDatabase;
import com.mongodb.client.gridfs.GridFSBucket;
import com.mongodb.client.gridfs.GridFSBuckets;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.data.mongodb.MongoDatabaseFactory;
import org.springframework.data.mongodb.core.convert.MongoConverter;
import org.springframework.data.mongodb.gridfs.GridFsTemplate;

@Configuration
public class GridFSConfig {

    @Bean
    public GridFsTemplate imageGridFsTemplate(MongoDatabaseFactory mongoDbFactory,  MongoConverter mongoConverter) {
        return new GridFsTemplate(mongoDbFactory, mongoConverter, "images");
    }

    @Bean
    public GridFsTemplate videoGridFsTemplate(MongoDatabaseFactory mongoDbFactory,  MongoConverter mongoConverter) {
        return new GridFsTemplate(mongoDbFactory, mongoConverter, "videos");
    }

    @Bean
    public GridFSBucket gridFSBucket(MongoClient mongoClient, MongoDatabaseFactory mongoDatabaseFactory) {
        MongoDatabase database = mongoClient.getDatabase(mongoDatabaseFactory.getMongoDatabase().getName());
        return GridFSBuckets.create(database, "videos");
    }
}
