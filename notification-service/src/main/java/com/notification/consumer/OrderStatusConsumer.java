package com.notification.consumer;

import com.fasterxml.jackson.databind.ObjectMapper;
import com.notification.dto.OrderStatusChangedEvent;
import com.notification.service.EmailService;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.kafka.annotation.KafkaListener;
import org.springframework.stereotype.Component;

@Component
@RequiredArgsConstructor
@Slf4j
public class OrderStatusConsumer {

    private final EmailService emailService;
    private final ObjectMapper objectMapper;

    @KafkaListener(topics = "order-status-changed", groupId = "notification-group")
    public void consumeOrderStatusChanged(String message) {
        try {
            log.info("Received order status changed event: {}", message);
            OrderStatusChangedEvent event = objectMapper.readValue(message, OrderStatusChangedEvent.class);
            emailService.sendOrderStatusUpdate(event);
        } catch (Exception e) {
            log.error("Error processing order status changed event: {}", message, e);
        }
    }
}
