package com.shopping.controller;

import com.shopping.dto.UserDto;
import com.shopping.service.UserService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/admin/users")
@RequiredArgsConstructor
public class AdminUserController {

    private final UserService userService;

    @GetMapping
    public ResponseEntity<List<UserDto>> getAllUsers() {
        return ResponseEntity.ok(userService.getAllUsers());
    }

    @PutMapping("/{id}/toggle-admin")
    public ResponseEntity<UserDto> toggleAdminRole(@PathVariable Long id) {
        return ResponseEntity.ok(userService.toggleAdminRole(id));
    }
}
