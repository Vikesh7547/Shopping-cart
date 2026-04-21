package com.notification.service;

import com.notification.dto.OrderEvent;
import com.notification.dto.OrderItemDto;
import com.notification.dto.OrderStatusChangedEvent;
import com.notification.dto.StockUpdatedEvent;
import com.notification.dto.UserRegisteredEvent;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.mail.javamail.JavaMailSender;
import org.springframework.mail.javamail.MimeMessageHelper;
import org.springframework.stereotype.Service;

import jakarta.mail.MessagingException;
import jakarta.mail.internet.MimeMessage;

@Service
@RequiredArgsConstructor
@Slf4j
public class EmailService {

    private final JavaMailSender mailSender;

    @Value("${app.mail.from}")
    private String fromEmail;

    @Value("${app.mail.admin:admin@shopping.com}")
    private String adminEmail;

    // ==================== ORDER PLACED ====================

    public void sendOrderConfirmation(OrderEvent event) {
        try {
            MimeMessage message = mailSender.createMimeMessage();
            MimeMessageHelper helper = new MimeMessageHelper(message, true, "UTF-8");

            helper.setFrom(fromEmail);
            helper.setTo(event.getUserEmail());
            helper.setSubject("Order Confirmation - Order #" + event.getOrderId());
            helper.setText(buildOrderConfirmationBody(event), true);

            mailSender.send(message);
            log.info("Order confirmation email sent to {} for order #{}", event.getUserEmail(), event.getOrderId());
        } catch (MessagingException e) {
            log.error("Failed to send order confirmation email for order #{}", event.getOrderId(), e);
        }
    }

    // ==================== ORDER STATUS CHANGED ====================

    public void sendOrderStatusUpdate(OrderStatusChangedEvent event) {
        try {
            MimeMessage message = mailSender.createMimeMessage();
            MimeMessageHelper helper = new MimeMessageHelper(message, true, "UTF-8");

            helper.setFrom(fromEmail);
            helper.setTo(event.getUserEmail());
            helper.setSubject("Order #" + event.getOrderId() + " - Status Updated to " + event.getStatus());
            helper.setText(buildOrderStatusBody(event), true);

            mailSender.send(message);
            log.info("Order status update email sent to {} for order #{}", event.getUserEmail(), event.getOrderId());
        } catch (MessagingException e) {
            log.error("Failed to send order status update email for order #{}", event.getOrderId(), e);
        }
    }

    // ==================== USER REGISTERED ====================

    public void sendWelcomeEmail(UserRegisteredEvent event) {
        try {
            MimeMessage message = mailSender.createMimeMessage();
            MimeMessageHelper helper = new MimeMessageHelper(message, true, "UTF-8");

            helper.setFrom(fromEmail);
            helper.setTo(event.getEmail());
            helper.setSubject("Welcome to ShopEasy, " + event.getUsername() + "!");
            helper.setText(buildWelcomeBody(event), true);

            mailSender.send(message);
            log.info("Welcome email sent to {}", event.getEmail());
        } catch (MessagingException e) {
            log.error("Failed to send welcome email to {}", event.getEmail(), e);
        }
    }

    // ==================== LOW STOCK ALERT ====================

    public void sendLowStockAlert(StockUpdatedEvent event) {
        try {
            MimeMessage message = mailSender.createMimeMessage();
            MimeMessageHelper helper = new MimeMessageHelper(message, true, "UTF-8");

            helper.setFrom(fromEmail);
            helper.setTo(adminEmail);
            helper.setSubject("Low Stock Alert - " + event.getProductName());
            helper.setText(buildLowStockBody(event), true);

            mailSender.send(message);
            log.info("Low stock alert email sent for product: {}", event.getProductName());
        } catch (MessagingException e) {
            log.error("Failed to send low stock alert for product: {}", event.getProductName(), e);
        }
    }

    // ==================== EMAIL BODY BUILDERS ====================

    private String buildOrderConfirmationBody(OrderEvent event) {
        StringBuilder sb = new StringBuilder();
        sb.append("<html><body style='font-family: Arial, sans-serif;'>");
        sb.append("<div style='max-width: 600px; margin: 0 auto; padding: 20px;'>");

        sb.append("<div style='background-color: #2980b9; color: white; padding: 20px; text-align: center;'>");
        sb.append("<h1 style='margin: 0;'>ShopEasy</h1>");
        sb.append("<p style='margin: 5px 0 0;'>Order Confirmation</p>");
        sb.append("</div>");

        sb.append("<div style='padding: 20px; background-color: #f9f9f9;'>");
        sb.append("<h2>Hi ").append(event.getUserName()).append(",</h2>");
        sb.append("<p>Thank you for your order! Here are your order details:</p>");

        sb.append("<table style='width: 100%; border-collapse: collapse;'>");
        sb.append("<tr><td><strong>Order #:</strong></td><td>").append(event.getOrderId()).append("</td></tr>");
        sb.append("<tr><td><strong>Date:</strong></td><td>").append(event.getOrderDate()).append("</td></tr>");
        sb.append("<tr><td><strong>Status:</strong></td><td>").append(event.getStatus()).append("</td></tr>");
        sb.append("</table>");

        sb.append("<h3>Order Items:</h3>");
        sb.append("<table style='width: 100%; border-collapse: collapse; border: 1px solid #ddd;'>");
        sb.append("<tr style='background-color: #2980b9; color: white;'>");
        sb.append("<th style='padding: 10px; text-align: left;'>Product</th>");
        sb.append("<th style='padding: 10px; text-align: center;'>Qty</th>");
        sb.append("<th style='padding: 10px; text-align: right;'>Price</th>");
        sb.append("</tr>");

        if (event.getItems() != null) {
            for (OrderItemDto item : event.getItems()) {
                sb.append("<tr style='border-bottom: 1px solid #ddd;'>");
                sb.append("<td style='padding: 10px;'>").append(item.getProductName()).append("</td>");
                sb.append("<td style='padding: 10px; text-align: center;'>").append(item.getQuantity()).append("</td>");
                sb.append("<td style='padding: 10px; text-align: right;'>$").append(item.getPrice()).append("</td>");
                sb.append("</tr>");
            }
        }

        sb.append("</table>");
        sb.append("<h2 style='text-align: right; color: #2980b9;'>Total: $").append(event.getTotalAmount()).append("</h2>");
        sb.append("<p>We'll notify you when your order ships.</p>");
        sb.append("<p>Happy Shopping!<br>The ShopEasy Team</p>");
        sb.append("</div></div></body></html>");
        return sb.toString();
    }

    private String buildOrderStatusBody(OrderStatusChangedEvent event) {
        StringBuilder sb = new StringBuilder();
        sb.append("<html><body style='font-family: Arial, sans-serif;'>");
        sb.append("<div style='max-width: 600px; margin: 0 auto; padding: 20px;'>");

        sb.append("<div style='background-color: #2980b9; color: white; padding: 20px; text-align: center;'>");
        sb.append("<h1 style='margin: 0;'>ShopEasy</h1>");
        sb.append("<p style='margin: 5px 0 0;'>Order Status Update</p>");
        sb.append("</div>");

        sb.append("<div style='padding: 20px; background-color: #f9f9f9;'>");
        sb.append("<h2>Hi ").append(event.getUserName()).append(",</h2>");
        sb.append("<p>Your order status has been updated:</p>");

        sb.append("<table style='width: 100%; border-collapse: collapse; margin: 20px 0;'>");
        sb.append("<tr><td style='padding: 8px;'><strong>Order #:</strong></td><td style='padding: 8px;'>").append(event.getOrderId()).append("</td></tr>");
        sb.append("<tr><td style='padding: 8px;'><strong>New Status:</strong></td><td style='padding: 8px;'><span style='background-color: #27ae60; color: white; padding: 4px 12px; border-radius: 4px;'>").append(event.getStatus()).append("</span></td></tr>");
        sb.append("<tr><td style='padding: 8px;'><strong>Total Amount:</strong></td><td style='padding: 8px;'>$").append(event.getTotalAmount()).append("</td></tr>");
        sb.append("</table>");

        sb.append("<p>Thank you for shopping with us!</p>");
        sb.append("<p>The ShopEasy Team</p>");
        sb.append("</div></div></body></html>");
        return sb.toString();
    }

    private String buildWelcomeBody(UserRegisteredEvent event) {
        StringBuilder sb = new StringBuilder();
        sb.append("<html><body style='font-family: Arial, sans-serif;'>");
        sb.append("<div style='max-width: 600px; margin: 0 auto; padding: 20px;'>");

        sb.append("<div style='background-color: #2980b9; color: white; padding: 20px; text-align: center;'>");
        sb.append("<h1 style='margin: 0;'>ShopEasy</h1>");
        sb.append("<p style='margin: 5px 0 0;'>Welcome!</p>");
        sb.append("</div>");

        sb.append("<div style='padding: 20px; background-color: #f9f9f9;'>");
        sb.append("<h2>Hi ").append(event.getUsername()).append(",</h2>");
        sb.append("<p>Welcome to ShopEasy! We're thrilled to have you on board.</p>");
        sb.append("<p>Here's what you can do:</p>");
        sb.append("<ul>");
        sb.append("<li>Browse our wide range of products</li>");
        sb.append("<li>Add items to your cart</li>");
        sb.append("<li>Place orders and track them</li>");
        sb.append("<li>Download invoices for your orders</li>");
        sb.append("</ul>");
        sb.append("<p>Start shopping now and enjoy great deals!</p>");
        sb.append("<p>Happy Shopping!<br>The ShopEasy Team</p>");
        sb.append("</div></div></body></html>");
        return sb.toString();
    }

    private String buildLowStockBody(StockUpdatedEvent event) {
        StringBuilder sb = new StringBuilder();
        sb.append("<html><body style='font-family: Arial, sans-serif;'>");
        sb.append("<div style='max-width: 600px; margin: 0 auto; padding: 20px;'>");

        sb.append("<div style='background-color: #e74c3c; color: white; padding: 20px; text-align: center;'>");
        sb.append("<h1 style='margin: 0;'>ShopEasy</h1>");
        sb.append("<p style='margin: 5px 0 0;'>Low Stock Alert</p>");
        sb.append("</div>");

        sb.append("<div style='padding: 20px; background-color: #f9f9f9;'>");
        sb.append("<h2>Low Stock Warning</h2>");
        sb.append("<p>The following product is running low on stock:</p>");

        sb.append("<table style='width: 100%; border-collapse: collapse; margin: 20px 0; border: 1px solid #ddd;'>");
        sb.append("<tr><td style='padding: 10px; background-color: #f2f2f2;'><strong>Product ID:</strong></td><td style='padding: 10px;'>").append(event.getProductId()).append("</td></tr>");
        sb.append("<tr><td style='padding: 10px; background-color: #f2f2f2;'><strong>Product Name:</strong></td><td style='padding: 10px;'>").append(event.getProductName()).append("</td></tr>");
        sb.append("<tr><td style='padding: 10px; background-color: #f2f2f2;'><strong>Remaining Stock:</strong></td><td style='padding: 10px; color: #e74c3c; font-weight: bold;'>").append(event.getRemainingStock()).append("</td></tr>");
        sb.append("</table>");

        sb.append("<p>Please restock this product soon to avoid out-of-stock issues.</p>");
        sb.append("<p>ShopEasy Admin System</p>");
        sb.append("</div></div></body></html>");
        return sb.toString();
    }
}
