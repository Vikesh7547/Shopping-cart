package com.shopping.service;

import com.lowagie.text.*;
import com.lowagie.text.Font;
import com.lowagie.text.pdf.PdfPCell;
import com.lowagie.text.pdf.PdfPTable;
import com.lowagie.text.pdf.PdfWriter;
import com.shopping.dto.OrderDto;
import com.shopping.dto.OrderItemDto;
import org.springframework.stereotype.Service;

import java.awt.*;
import java.io.ByteArrayOutputStream;

@Service
public class InvoiceService {

    public byte[] generateInvoice(OrderDto order) {
        try (ByteArrayOutputStream baos = new ByteArrayOutputStream()) {
            Document document = new Document(PageSize.A4);
            PdfWriter.getInstance(document, baos);
            document.open();

            // Fonts
            Font titleFont = new Font(Font.HELVETICA, 22, Font.BOLD, new Color(41, 128, 185));
            Font headerFont = new Font(Font.HELVETICA, 12, Font.BOLD);
            Font normalFont = new Font(Font.HELVETICA, 10, Font.NORMAL);
            Font boldFont = new Font(Font.HELVETICA, 10, Font.BOLD);

            // Company Header
            Paragraph company = new Paragraph("ShopEasy", titleFont);
            company.setAlignment(Element.ALIGN_CENTER);
            document.add(company);

            Paragraph tagline = new Paragraph("Your One-Stop Online Shop", new Font(Font.HELVETICA, 10, Font.ITALIC, Color.GRAY));
            tagline.setAlignment(Element.ALIGN_CENTER);
            document.add(tagline);

            document.add(new Paragraph("\n"));

            // Invoice Title
            Paragraph invoiceTitle = new Paragraph("INVOICE", new Font(Font.HELVETICA, 16, Font.BOLD));
            invoiceTitle.setAlignment(Element.ALIGN_CENTER);
            document.add(invoiceTitle);

            document.add(new Paragraph("\n"));

            // Order Info
            document.add(new Paragraph("Order #: " + order.getId(), headerFont));
            document.add(new Paragraph("Date: " + order.getCreatedAt(), normalFont));
            document.add(new Paragraph("Status: " + order.getStatus(), normalFont));
            document.add(new Paragraph("Customer: " + order.getUsername(), normalFont));
            document.add(new Paragraph("Email: " + order.getUserEmail(), normalFont));
            document.add(new Paragraph("Shipping Address: " + order.getShippingAddress(), normalFont));

            document.add(new Paragraph("\n"));

            // Items Table
            PdfPTable table = new PdfPTable(4);
            table.setWidthPercentage(100);
            table.setWidths(new float[]{4, 1, 2, 2});

            // Table Header
            Color headerBg = new Color(41, 128, 185);
            Font tableHeaderFont = new Font(Font.HELVETICA, 10, Font.BOLD, Color.WHITE);

            for (String header : new String[]{"Product", "Qty", "Price", "Subtotal"}) {
                PdfPCell cell = new PdfPCell(new Phrase(header, tableHeaderFont));
                cell.setBackgroundColor(headerBg);
                cell.setPadding(8);
                cell.setHorizontalAlignment(Element.ALIGN_CENTER);
                table.addCell(cell);
            }

            // Table Rows
            for (OrderItemDto item : order.getItems()) {
                table.addCell(createCell(item.getProductName(), normalFont));
                table.addCell(createCenterCell(String.valueOf(item.getQuantity()), normalFont));
                table.addCell(createRightCell("$" + item.getPrice().toString(), normalFont));
                table.addCell(createRightCell("$" + item.getSubtotal().toString(), normalFont));
            }

            document.add(table);

            document.add(new Paragraph("\n"));

            // Total
            Paragraph total = new Paragraph("Total Amount: $" + order.getTotalAmount(),
                    new Font(Font.HELVETICA, 14, Font.BOLD, new Color(41, 128, 185)));
            total.setAlignment(Element.ALIGN_RIGHT);
            document.add(total);

            document.add(new Paragraph("\n\n"));

            // Footer
            Paragraph footer = new Paragraph("Thank you for shopping with ShopEasy!", normalFont);
            footer.setAlignment(Element.ALIGN_CENTER);
            document.add(footer);

            document.close();
            return baos.toByteArray();

        } catch (Exception e) {
            throw new RuntimeException("Failed to generate invoice PDF", e);
        }
    }

    private PdfPCell createCell(String text, Font font) {
        PdfPCell cell = new PdfPCell(new Phrase(text, font));
        cell.setPadding(6);
        return cell;
    }

    private PdfPCell createCenterCell(String text, Font font) {
        PdfPCell cell = createCell(text, font);
        cell.setHorizontalAlignment(Element.ALIGN_CENTER);
        return cell;
    }

    private PdfPCell createRightCell(String text, Font font) {
        PdfPCell cell = createCell(text, font);
        cell.setHorizontalAlignment(Element.ALIGN_RIGHT);
        return cell;
    }
}
