package com.notification.consumer;

import com.fasterxml.jackson.databind.ObjectMapper;
import com.notification.dto.OrderEvent;
import com.notification.service.EmailService;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.kafka.annotation.KafkaListener;
import org.springframework.stereotype.Component;

@Component
@RequiredArgsConstructor
@Slf4j
public class OrderEventConsumer {

    private final EmailService emailService;
    private final ObjectMapper objectMapper;

    @KafkaListener(topics = "order-placed", groupId = "notification-group")
    public void consumeOrderEvent(String message) {
        try {
            log.info("Received order event: {}", message);
            OrderEvent event = objectMapper.readValue(message, OrderEvent.class);
            emailService.sendOrderConfirmation(event);
        } catch (Exception e) {
            log.error("Error processing order event: {}", message, e);
        }
    }
}
