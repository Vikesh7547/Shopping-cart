package com.shopping.controller;

import com.shopping.dto.OrderDto;
import com.shopping.dto.PlaceOrderRequest;
import com.shopping.dto.UpdateStatusRequest;
import com.shopping.security.CustomUserDetails;
import com.shopping.service.InvoiceService;
import com.shopping.service.OrderService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.Page;
import org.springframework.http.HttpHeaders;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequiredArgsConstructor
public class OrderController {

    private final OrderService orderService;
    private final InvoiceService invoiceService;

    // User endpoints
    @PostMapping("/api/orders")
    public ResponseEntity<OrderDto> placeOrder(@AuthenticationPrincipal CustomUserDetails user,
                                                @Valid @RequestBody PlaceOrderRequest request) {
        return ResponseEntity.ok(orderService.placeOrder(user.getId(), request));
    }

    @GetMapping("/api/orders")
    public ResponseEntity<List<OrderDto>> getUserOrders(@AuthenticationPrincipal CustomUserDetails user) {
        return ResponseEntity.ok(orderService.getUserOrders(user.getId()));
    }

    @GetMapping("/api/orders/{id}")
    public ResponseEntity<OrderDto> getOrderById(@AuthenticationPrincipal CustomUserDetails user,
                                                  @PathVariable Long id) {
        return ResponseEntity.ok(orderService.getOrderById(id, user.getId()));
    }

    @GetMapping("/api/orders/{id}/invoice")
    public ResponseEntity<byte[]> downloadInvoice(@AuthenticationPrincipal CustomUserDetails user,
                                                    @PathVariable Long id) {
        OrderDto order = orderService.getOrderById(id, user.getId());
        byte[] pdf = invoiceService.generateInvoice(order);

        return ResponseEntity.ok()
                .header(HttpHeaders.CONTENT_DISPOSITION, "attachment; filename=invoice-" + id + ".pdf")
                .contentType(MediaType.APPLICATION_PDF)
                .body(pdf);
    }

    // Admin endpoints
    @GetMapping("/api/admin/orders")
    public ResponseEntity<Page<OrderDto>> getAllOrders(
            @RequestParam(defaultValue = "0") int page,
            @RequestParam(defaultValue = "20") int size) {
        return ResponseEntity.ok(orderService.getAllOrders(page, size));
    }

    @PutMapping("/api/admin/orders/{id}/status")
    public ResponseEntity<OrderDto> updateOrderStatus(@PathVariable Long id,
                                                       @Valid @RequestBody UpdateStatusRequest request) {
        return ResponseEntity.ok(orderService.updateOrderStatus(id, request.getStatus()));
    }
}
