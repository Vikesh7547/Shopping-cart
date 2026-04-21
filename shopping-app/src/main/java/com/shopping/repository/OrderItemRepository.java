package com.shopping.repository;

import com.shopping.entity.OrderItem;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;

import java.util.List;

public interface OrderItemRepository extends JpaRepository<OrderItem, Long> {

    @Query("SELECT oi.productName, SUM(oi.quantity) as totalQty, SUM(oi.price * oi.quantity) as totalRevenue " +
            "FROM OrderItem oi GROUP BY oi.productName ORDER BY totalQty DESC")
    List<Object[]> findTopSellingProducts();
}
