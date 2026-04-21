package com.shopping.dto;

import lombok.Data;

import java.math.BigDecimal;
import java.util.List;

@Data
public class DashboardStats {
    private long totalOrders;
    private long todayOrders;
    private BigDecimal totalRevenue;
    private BigDecimal todayRevenue;
    private BigDecimal monthRevenue;
    private long totalProducts;
    private long totalUsers;
    private List<TopProduct> topProducts;

    @Data
    public static class TopProduct {
        private String productName;
        private long totalQuantity;
        private BigDecimal totalRevenue;
    }
}
