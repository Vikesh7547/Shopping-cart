package com.notification.dto;

import lombok.Data;

@Data
public class UserRegisteredEvent {
    private String username;
    private String email;
}
