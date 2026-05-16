package com.chatbot.controller;

import com.chatbot.model.Message;
import org.springframework.web.bind.annotation.*;

@RestController
@CrossOrigin("*")
public class ChatController {

    @PostMapping("/chat")
    public Message chat(@RequestBody Message request) {

        String userMessage = request.getMessage();

        String botReply;

        if(userMessage.toLowerCase().contains("hello")) {
            botReply = "Hello! Nice to meet you.";
        }
        else if(userMessage.toLowerCase().contains("java")) {
            botReply = "Java is a powerful programming language.";
        }
        else if(userMessage.toLowerCase().contains("ai")) {
            botReply = "AI is transforming the world!";
        }
        else {
            botReply = "I am your AI Assistant.";
        }

        Message response = new Message();
        response.setReply(botReply);

        return response;
    }
}