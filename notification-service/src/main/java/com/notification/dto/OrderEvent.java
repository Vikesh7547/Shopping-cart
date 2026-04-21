package com.notification.dto;

import lombok.Data;

import java.math.BigDecimal;
import java.util.List;

@Data
public class OrderEvent {
    private Long orderId;
    private String userEmail;
    private String userName;
    private BigDecimal totalAmount;
    private List<OrderItemDto> items;
    private String orderDate;
    private String status;
}
