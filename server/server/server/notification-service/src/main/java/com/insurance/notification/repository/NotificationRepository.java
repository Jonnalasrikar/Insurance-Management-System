package com.insurance.notification.repository;

import com.insurance.notification.entity.Notification;
import com.insurance.notification.entity.NotificationStatus;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface NotificationRepository extends JpaRepository<Notification, Long> {
    List<Notification> findByCustomerIdOrderByCreatedAtDesc(Long customerId);
    List<Notification> findByStatus(NotificationStatus status);
    List<Notification> findByCustomerIdAndStatus(Long customerId, NotificationStatus status);
    Long countByCustomerIdAndStatus(Long customerId, NotificationStatus status);
}
