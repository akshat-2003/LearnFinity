package com.LearnFinity.LearnFinity.services;

import com.LearnFinity.LearnFinity.models.Conversation;
import com.LearnFinity.LearnFinity.models.Message;
import com.LearnFinity.LearnFinity.repositories.ConversationRepo;
import com.LearnFinity.LearnFinity.repositories.MessageRepo;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.stereotype.Component;
import org.springframework.stereotype.Service;

import java.time.LocalDateTime;
import java.util.ArrayList;
import java.util.Comparator;
import java.util.List;

@Service
@Component
public class ConversationService {

    @Autowired
    private ConversationRepo conversationRepo;

    @Autowired
    private MessageRepo messageRepo;

    public List<Message> saveMessage(String sender, String recipient, Message message){
        String userName;
        if(sender.compareTo(recipient)>0) userName = sender + "-" + recipient;
        else userName = recipient + "-" + sender;

        message.setIssued(LocalDateTime.now());
        Conversation conversation = conversationRepo.findByConversationName(userName).orElse(null);
        if(conversation == null){
            return new ArrayList<>();
        }
        messageRepo.save(message);
        conversation.getChats().add(message);
        conversation.getChats().sort(Comparator.comparing(Message::getIssued));
        conversationRepo.save(conversation);
        return conversation.getChats();
    }

    public List<Message> deleteMessage(String sender, String recipient, String messageId) {
        String userName;
        if(sender.compareTo(recipient)>0) userName = sender + "-" + recipient;
        else userName = recipient + "-" + sender;

        Conversation conversation = conversationRepo.findByConversationName(userName).orElse(null);
        if(conversation == null){
            return new ArrayList<>();
        }
        List<Message> allChats = conversation.getChats();
        allChats.removeIf(chat -> chat.getMessageId().equals(messageId));
        conversation.setChats(allChats);
        messageRepo.deleteById(messageId);
        conversationRepo.save(conversation);
        return conversation.getChats();
    }

    public ResponseEntity<?> getOldMessage(String sender, String recipient){
        String userName;
        if(sender.compareTo(recipient)>0) userName = sender + "-" + recipient;
        else userName = recipient + "-" + sender;

        Conversation conversation = conversationRepo.findByConversationName(userName).orElse(null);
        if(conversation == null){
            Conversation newConversation = new Conversation();
            newConversation.setConversationName(userName);
            conversationRepo.save(newConversation);
            return new ResponseEntity<>(newConversation.getChats(), HttpStatus.OK);
        }
        return new ResponseEntity<>(conversation.getChats(), HttpStatus.OK);
    }
}
