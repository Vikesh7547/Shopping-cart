package com.notification.dto;

import lombok.Data;

import java.math.BigDecimal;

@Data
public class OrderStatusChangedEvent {
    private Long orderId;
    private String userEmail;
    private String userName;
    private String status;
    private BigDecimal totalAmount;
}
