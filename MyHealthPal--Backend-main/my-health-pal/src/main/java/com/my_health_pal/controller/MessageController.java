package com.my_health_pal.controller;

import java.util.List;

import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.my_health_pal.dto.MessageResponseDto;
import com.my_health_pal.model.Message;
import com.my_health_pal.repository.MessageRepository;
import com.my_health_pal.service.GPTService;
import com.my_health_pal.service.MessageService;

@RestController
@RequestMapping("/api/messages")
public class MessageController {

    private final MessageService messageService;
    private final MessageRepository messageRepository;
    private final GPTService gptService;

    public MessageController(MessageService messageService, MessageRepository messageRepository, GPTService gptService) {
        this.messageService = messageService;
        this.messageRepository = messageRepository;
        this.gptService = gptService;
    }

    @GetMapping
    public ResponseEntity<List<Message>> getAllMessages() {
        return ResponseEntity.ok(messageService.getAllMessages());
    }

    @GetMapping("/{id}")
    public ResponseEntity<Message> getMessageById(@PathVariable Long id) {
        return ResponseEntity.ok(messageService.getMessageById(id));
    }

    @GetMapping("/session/{id}")
    public ResponseEntity<List<Message>> getMessagesBySession(@PathVariable Long id){
        return ResponseEntity.ok(messageService.getMessagesBySessionId(id));
    }

    @PostMapping("/{sessionId}")
    public ResponseEntity<MessageResponseDto> createMessage(@RequestBody Message message, @PathVariable Long sessionId) {
        Message userMessage = messageService.createMessage(message, sessionId);

        Message gptResponse = gptService.getIterativeChatResponse(sessionId);

        MessageResponseDto responseDto = new MessageResponseDto(userMessage, gptResponse);

        if(userMessage.getContent().contains("The medicine I want help understanding is:")){
            messageRepository.delete(userMessage);
        }

        return ResponseEntity.ok(responseDto);
    }

    @PostMapping("/therapy/{sessionId}")
    public ResponseEntity<MessageResponseDto> createTherapyMessage(@RequestBody String content, @PathVariable Long sessionId) {
        Message message = new Message();
        message.setContent(content);
        message.setSender("user");
        Message userMessage = messageService.createTherapyMessage(message, sessionId);

        Message gptResponse = gptService.getIterativeChatResponse(sessionId);

        MessageResponseDto responseDto = new MessageResponseDto(userMessage, gptResponse);

        return ResponseEntity.ok(responseDto);
    }

}
