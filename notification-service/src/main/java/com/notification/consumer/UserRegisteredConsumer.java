package com.notification.consumer;

import com.fasterxml.jackson.databind.ObjectMapper;
import com.notification.dto.UserRegisteredEvent;
import com.notification.service.EmailService;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.kafka.annotation.KafkaListener;
import org.springframework.stereotype.Component;

@Component
@RequiredArgsConstructor
@Slf4j
public class UserRegisteredConsumer {

    private final EmailService emailService;
    private final ObjectMapper objectMapper;

    @KafkaListener(topics = "user-registered", groupId = "notification-group")
    public void consumeUserRegistered(String message) {
        try {
            log.info("Received user registered event: {}", message);
            UserRegisteredEvent event = objectMapper.readValue(message, UserRegisteredEvent.class);
            emailService.sendWelcomeEmail(event);
        } catch (Exception e) {
            log.error("Error processing user registered event: {}", message, e);
        }
    }
}
