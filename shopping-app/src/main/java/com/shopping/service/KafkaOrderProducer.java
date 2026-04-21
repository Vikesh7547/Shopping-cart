package com.shopping.service;

import com.fasterxml.jackson.databind.ObjectMapper;
import com.shopping.dto.OrderDto;
import com.shopping.dto.OrderEvent;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.kafka.core.KafkaTemplate;
import org.springframework.stereotype.Service;

import java.util.Map;

@Service
@RequiredArgsConstructor
@Slf4j
public class KafkaOrderProducer {

    private final KafkaTemplate<String, String> kafkaTemplate;
    private final ObjectMapper objectMapper;

    @Value("${app.kafka.topic.order-placed}")
    private String orderPlacedTopic;

    @Value("${app.kafka.topic.order-status-changed}")
    private String orderStatusChangedTopic;

    @Value("${app.kafka.topic.user-registered}")
    private String userRegisteredTopic;

    @Value("${app.kafka.topic.stock-updated}")
    private String stockUpdatedTopic;

    public void sendOrderPlacedEvent(OrderDto order) {
        try {
            OrderEvent event = new OrderEvent();
            event.setOrderId(order.getId());
            event.setUserEmail(order.getUserEmail());
            event.setUserName(order.getUsername());
            event.setTotalAmount(order.getTotalAmount());
            event.setItems(order.getItems());
            event.setOrderDate(order.getCreatedAt());
            event.setStatus(order.getStatus());

            String message = objectMapper.writeValueAsString(event);
            kafkaTemplate.send(orderPlacedTopic, String.valueOf(order.getId()), message);
            log.info("Order placed event sent for order #{}", order.getId());
        } catch (Exception e) {
            log.error("Failed to send order placed event for order #{}", order.getId(), e);
        }
    }

    public void sendOrderStatusChangedEvent(OrderDto order) {
        try {
            Map<String, Object> event = Map.of(
                    "orderId", order.getId(),
                    "userEmail", order.getUserEmail(),
                    "userName", order.getUsername(),
                    "status", order.getStatus(),
                    "totalAmount", order.getTotalAmount()
            );

            String message = objectMapper.writeValueAsString(event);
            kafkaTemplate.send(orderStatusChangedTopic, String.valueOf(order.getId()), message);
            log.info("Order status changed event sent for order #{} - status: {}", order.getId(), order.getStatus());
        } catch (Exception e) {
            log.error("Failed to send order status changed event for order #{}", order.getId(), e);
        }
    }

    public void sendUserRegisteredEvent(String username, String email) {
        try {
            Map<String, String> event = Map.of(
                    "username", username,
                    "email", email
            );

            String message = objectMapper.writeValueAsString(event);
            kafkaTemplate.send(userRegisteredTopic, username, message);
            log.info("User registered event sent for user: {}", username);
        } catch (Exception e) {
            log.error("Failed to send user registered event for user: {}", username, e);
        }
    }

    public void sendStockUpdatedEvent(Long productId, String productName, int remainingStock) {
        try {
            Map<String, Object> event = Map.of(
                    "productId", productId,
                    "productName", productName,
                    "remainingStock", remainingStock
            );

            String message = objectMapper.writeValueAsString(event);
            kafkaTemplate.send(stockUpdatedTopic, String.valueOf(productId), message);
            log.info("Stock updated event sent for product: {} (remaining: {})", productName, remainingStock);
        } catch (Exception e) {
            log.error("Failed to send stock updated event for product: {}", productName, e);
        }
    }
}
