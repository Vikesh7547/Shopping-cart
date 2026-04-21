package com.shopping.service;

import com.shopping.dto.DashboardStats;
import com.shopping.repository.OrderItemRepository;
import com.shopping.repository.OrderRepository;
import com.shopping.repository.ProductRepository;
import com.shopping.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.math.BigDecimal;
import java.time.LocalDate;
import java.time.LocalDateTime;
import java.util.ArrayList;
import java.util.List;

@Service
@RequiredArgsConstructor
public class ReportService {

    private final OrderRepository orderRepository;
    private final OrderItemRepository orderItemRepository;
    private final ProductRepository productRepository;
    private final UserRepository userRepository;

    public DashboardStats getDashboardStats() {
        DashboardStats stats = new DashboardStats();

        LocalDateTime todayStart = LocalDate.now().atStartOfDay();
        LocalDateTime monthStart = LocalDate.now().withDayOfMonth(1).atStartOfDay();

        stats.setTotalOrders(orderRepository.count());
        stats.setTodayOrders(orderRepository.countOrdersSince(todayStart));
        stats.setTotalRevenue(orderRepository.totalRevenue());
        stats.setTodayRevenue(orderRepository.totalRevenueSince(todayStart));
        stats.setMonthRevenue(orderRepository.totalRevenueSince(monthStart));
        stats.setTotalProducts(productRepository.count());
        stats.setTotalUsers(userRepository.count());

        // Top selling products
        List<Object[]> topProducts = orderItemRepository.findTopSellingProducts();
        List<DashboardStats.TopProduct> topList = new ArrayList<>();
        int limit = Math.min(topProducts.size(), 10);
        for (int i = 0; i < limit; i++) {
            Object[] row = topProducts.get(i);
            DashboardStats.TopProduct tp = new DashboardStats.TopProduct();
            tp.setProductName((String) row[0]);
            tp.setTotalQuantity(((Number) row[1]).longValue());
            tp.setTotalRevenue((BigDecimal) row[2]);
            topList.add(tp);
        }
        stats.setTopProducts(topList);

        return stats;
    }
}
