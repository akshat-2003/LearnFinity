package com.LearnFinity.LearnFinity.controllers;

import com.LearnFinity.LearnFinity.models.Message;
import com.LearnFinity.LearnFinity.services.ConversationService;
import org.json.JSONObject;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.messaging.handler.annotation.DestinationVariable;
import org.springframework.messaging.handler.annotation.MessageMapping;
import org.springframework.messaging.handler.annotation.Payload;
import org.springframework.messaging.simp.SimpMessagingTemplate;
import org.springframework.messaging.simp.annotation.SendToUser;
import org.springframework.stereotype.Controller;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;

@RestController
public class ConversationController {

    @Autowired
    private SimpMessagingTemplate simpMessagingTemplate;

    @Autowired
    private ConversationService conversationService;

    @MessageMapping("/sendMessage/{sender}/{recipient}")
    public void sendMessage(@DestinationVariable String sender, @DestinationVariable String recipient,@Payload Message message){
        List<Message> afterSaveMessages = conversationService.saveMessage(sender, recipient, message);
        JSONObject saveRequest = new JSONObject();
        saveRequest.put("sender", sender); saveRequest.put("recipient", recipient); saveRequest.put("afterSave", afterSaveMessages);
        simpMessagingTemplate.convertAndSend("/topic/private/" + sender, saveRequest.toString());
        simpMessagingTemplate.convertAndSend("/topic/private/" + recipient, saveRequest.toString());
    }

    @MessageMapping("/deleteMessage/{sender}/{recipient}")
    public void deleteMessage(@DestinationVariable String sender, @DestinationVariable String recipient, @Payload String messageId){
        List<Message> afterDeleteMessages = conversationService.deleteMessage(sender, recipient, messageId);
        JSONObject deleteRequest = new JSONObject();
        deleteRequest.put("sender", sender); deleteRequest.put("recipient", recipient); deleteRequest.put("afterDelete", afterDeleteMessages);
        simpMessagingTemplate.convertAndSend("/topic/delete/" + sender, deleteRequest.toString());
        simpMessagingTemplate.convertAndSend("/topic/delete/" + recipient, deleteRequest.toString());
    }

    @GetMapping("/getMessages/{sender}/{recipient}")
    public ResponseEntity<?> getChats(@PathVariable String sender, @PathVariable String recipient){
        return conversationService.getOldMessage(sender, recipient);
    }
}
