package com.insurance.notification.dto;

import com.insurance.notification.entity.NotificationStatus;
import com.insurance.notification.entity.NotificationType;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.time.LocalDateTime;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class NotificationResponse {
    private Long notificationId;
    private Long customerId;
    private String title;
    private String message;
    private NotificationType type;
    private NotificationStatus status;
    private Boolean emailSent;
    private Boolean smsSent;
    private LocalDateTime readAt;
    private LocalDateTime createdAt;
}
