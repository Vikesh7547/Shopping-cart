package com.notification.consumer;

import com.fasterxml.jackson.databind.ObjectMapper;
import com.notification.dto.StockUpdatedEvent;
import com.notification.service.EmailService;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.kafka.annotation.KafkaListener;
import org.springframework.stereotype.Component;

@Component
@RequiredArgsConstructor
@Slf4j
public class StockUpdatedConsumer {

    private final EmailService emailService;
    private final ObjectMapper objectMapper;

    @KafkaListener(topics = "stock-updated", groupId = "notification-group")
    public void consumeStockUpdated(String message) {
        try {
            log.info("Received stock updated event: {}", message);
            StockUpdatedEvent event = objectMapper.readValue(message, StockUpdatedEvent.class);
            emailService.sendLowStockAlert(event);
        } catch (Exception e) {
            log.error("Error processing stock updated event: {}", message, e);
        }
    }
}
