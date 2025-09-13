package com.insurance.customer.controller;

import com.insurance.customer.dto.CustomerRequest;
import com.insurance.customer.dto.CustomerResponse;
import com.insurance.customer.service.CustomerService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.data.domain.Pageable;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/customers")
@RequiredArgsConstructor
@CrossOrigin(origins = "*")
@Slf4j
public class CustomerController {
    
    private final CustomerService customerService;
    
    @PostMapping
    public ResponseEntity<CustomerResponse> createCustomer(
            @Valid @RequestBody CustomerRequest request,
            @RequestHeader("X-User-Id") Long userId,
            @RequestHeader("X-User-Role") String role) {
        
        log.info("Creating customer request from user: {} with role: {}", userId, role);
        
        try {
            CustomerResponse response = customerService.createCustomer(request, userId);
            return ResponseEntity.status(HttpStatus.CREATED).body(response);
        } catch (RuntimeException e) {
            log.error("Error creating customer: {}", e.getMessage());
            return ResponseEntity.badRequest().body(null);
        }
    }
    
    @GetMapping("/{customerId}")
    public ResponseEntity<CustomerResponse> getCustomerById(
            @PathVariable Long customerId,
            @RequestHeader("X-User-Id") Long userId,
            @RequestHeader("X-User-Role") String role) {
        
        log.debug("Getting customer {} by user {} with role {}", customerId, userId, role);
        
        try {
            CustomerResponse response = customerService.getCustomerById(customerId);
            return ResponseEntity.ok(response);
        } catch (RuntimeException e) {
            log.error("Error fetching customer {}: {}", customerId, e.getMessage());
            return ResponseEntity.notFound().build();
        }
    }
    
    @GetMapping("/me")
    public ResponseEntity<CustomerResponse> getMyProfile(
            @RequestHeader("X-User-Id") Long userId) {
        
        log.debug("Getting profile for user: {}", userId);
        
        try {
            CustomerResponse response = customerService.getCustomerByUserId(userId);
            return ResponseEntity.ok(response);
        } catch (RuntimeException e) {
            log.error("Error fetching profile for user {}: {}", userId, e.getMessage());
            return ResponseEntity.notFound().build();
        }
    }
    
    @GetMapping
    public ResponseEntity<List<CustomerResponse>> getAllCustomers(
            Pageable pageable,
            @RequestHeader("X-User-Role") String role) {
        
        log.debug("Getting all customers by user with role: {}", role);
        
        // Only ADMIN and AGENT can view all customers
        if (!"ADMIN".equals(role) && !"AGENT".equals(role)) {
            log.warn("Unauthorized access attempt to view all customers by role: {}", role);
            return ResponseEntity.status(HttpStatus.FORBIDDEN).body(null);
        }
        
        List<CustomerResponse> customers = customerService.getAllCustomers(pageable);
        return ResponseEntity.ok(customers);
    }
    
    @PutMapping("/{customerId}")
    public ResponseEntity<CustomerResponse> updateCustomer(
            @PathVariable Long customerId,
            @Valid @RequestBody CustomerRequest request,
            @RequestHeader("X-User-Id") Long userId,
            @RequestHeader("X-User-Role") String role) {
        
        log.info("Updating customer {} by user {} with role {}", customerId, userId, role);
        
        try {
            CustomerResponse response = customerService.updateCustomer(customerId, request, userId);
            return ResponseEntity.ok(response);
        } catch (RuntimeException e) {
            log.error("Error updating customer {}: {}", customerId, e.getMessage());
            return ResponseEntity.badRequest().body(null);
        }
    }
    
    @DeleteMapping("/{customerId}")
    public ResponseEntity<Void> deleteCustomer(
            @PathVariable Long customerId,
            @RequestHeader("X-User-Role") String role) {
        
        log.info("Deleting customer {} by user with role {}", customerId, role);
        
        // Only ADMIN can delete customers
        if (!"ADMIN".equals(role)) {
            log.warn("Unauthorized delete attempt by role: {}", role);
            return ResponseEntity.status(HttpStatus.FORBIDDEN).build();
        }
        
        try {
            customerService.deleteCustomer(customerId);
            return ResponseEntity.noContent().build();
        } catch (RuntimeException e) {
            log.error("Error deleting customer {}: {}", customerId, e.getMessage());
            return ResponseEntity.notFound().build();
        }
    }
} 