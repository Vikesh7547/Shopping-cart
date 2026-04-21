package com.shopping.controller;

import com.shopping.dto.AddToCartRequest;
import com.shopping.dto.CartItemDto;
import com.shopping.security.CustomUserDetails;
import com.shopping.service.CartService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/cart")
@RequiredArgsConstructor
public class CartController {

    private final CartService cartService;

    @GetMapping
    public ResponseEntity<List<CartItemDto>> getCart(@AuthenticationPrincipal CustomUserDetails user) {
        return ResponseEntity.ok(cartService.getCartItems(user.getId()));
    }

    @PostMapping
    public ResponseEntity<CartItemDto> addToCart(@AuthenticationPrincipal CustomUserDetails user,
                                                  @Valid @RequestBody AddToCartRequest request) {
        return ResponseEntity.ok(cartService.addToCart(user.getId(), request));
    }

    @PutMapping("/{id}")
    public ResponseEntity<CartItemDto> updateQuantity(@AuthenticationPrincipal CustomUserDetails user,
                                                       @PathVariable Long id,
                                                       @RequestParam Integer quantity) {
        return ResponseEntity.ok(cartService.updateQuantity(user.getId(), id, quantity));
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> removeFromCart(@AuthenticationPrincipal CustomUserDetails user,
                                                @PathVariable Long id) {
        cartService.removeFromCart(user.getId(), id);
        return ResponseEntity.noContent().build();
    }
}
