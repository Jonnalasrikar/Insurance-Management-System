package com.insurance.notification.service;

import com.insurance.notification.dto.NotificationRequest;
import com.insurance.notification.dto.NotificationResponse;
import com.insurance.notification.entity.Notification;
import com.insurance.notification.entity.NotificationStatus;
import com.insurance.notification.repository.NotificationRepository;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.stereotype.Service;

import java.time.LocalDateTime;
import java.util.List;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
@Slf4j
public class NotificationService {
    
    private final NotificationRepository notificationRepository;
    private final EmailService emailService;
    
    public NotificationResponse createNotification(NotificationRequest request) {
        Notification notification = new Notification();
        notification.setCustomerId(request.getCustomerId());
        notification.setTitle(request.getTitle());
        notification.setMessage(request.getMessage());
        notification.setType(request.getType());
        notification.setStatus(NotificationStatus.PENDING);
        notification.setEmailSent(false);
        notification.setSmsSent(false);
        
        Notification savedNotification = notificationRepository.save(notification);
        
        // Send email if requested
        if (request.getSendEmail()) {
            try {
                emailService.sendNotificationEmail(savedNotification);
                savedNotification.setEmailSent(true);
                savedNotification.setStatus(NotificationStatus.SENT);
            } catch (Exception e) {
                log.error("Failed to send email notification: {}", e.getMessage());
                savedNotification.setStatus(NotificationStatus.FAILED);
            }
            notificationRepository.save(savedNotification);
        }
        
        return mapToResponse(savedNotification);
    }
    
    public NotificationResponse getNotificationById(Long notificationId) {
        Notification notification = notificationRepository.findById(notificationId)
                .orElseThrow(() -> new RuntimeException("Notification not found"));
        return mapToResponse(notification);
    }
    
    public List<NotificationResponse> getNotificationsByCustomerId(Long customerId) {
        List<Notification> notifications = notificationRepository.findByCustomerIdOrderByCreatedAtDesc(customerId);
        return notifications.stream()
                .map(this::mapToResponse)
                .collect(Collectors.toList());
    }
    
    public List<NotificationResponse> getAllNotifications(Pageable pageable) {
        Page<Notification> notifications = notificationRepository.findAll(pageable);
        return notifications.getContent().stream()
                .map(this::mapToResponse)
                .collect(Collectors.toList());
    }
    
    public List<NotificationResponse> getUnreadNotifications(Long customerId) {
        List<Notification> notifications = notificationRepository.findByCustomerIdAndStatus(customerId, NotificationStatus.SENT);
        return notifications.stream()
                .map(this::mapToResponse)
                .collect(Collectors.toList());
    }
    
    public Long getUnreadCount(Long customerId) {
        return notificationRepository.countByCustomerIdAndStatus(customerId, NotificationStatus.SENT);
    }
    
    public NotificationResponse markAsRead(Long notificationId, Long customerId) {
        Notification notification = notificationRepository.findById(notificationId)
                .orElseThrow(() -> new RuntimeException("Notification not found"));
        
        if (!notification.getCustomerId().equals(customerId)) {
            throw new RuntimeException("Unauthorized to access this notification");
        }
        
        notification.setStatus(NotificationStatus.READ);
        notification.setReadAt(LocalDateTime.now());
        
        Notification updatedNotification = notificationRepository.save(notification);
        return mapToResponse(updatedNotification);
    }
    
    public void markAllAsRead(Long customerId) {
        List<Notification> notifications = notificationRepository.findByCustomerIdAndStatus(customerId, NotificationStatus.SENT);
        notifications.forEach(notification -> {
            notification.setStatus(NotificationStatus.READ);
            notification.setReadAt(LocalDateTime.now());
        });
        notificationRepository.saveAll(notifications);
    }
    
    private NotificationResponse mapToResponse(Notification notification) {
        return new NotificationResponse(
                notification.getNotificationId(),
                notification.getCustomerId(),
                notification.getTitle(),
                notification.getMessage(),
                notification.getType(),
                notification.getStatus(),
                notification.getEmailSent(),
                notification.getSmsSent(),
                notification.getReadAt(),
                notification.getCreatedAt()
        );
    }
}
