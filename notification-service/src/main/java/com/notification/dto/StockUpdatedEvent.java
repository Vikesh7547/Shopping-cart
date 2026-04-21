package com.notification.dto;

import lombok.Data;

@Data
public class StockUpdatedEvent {
    private Long productId;
    private String productName;
    private int remainingStock;
}
