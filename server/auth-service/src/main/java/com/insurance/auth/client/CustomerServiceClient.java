package com.insurance.auth.client;

import com.insurance.auth.dto.CustomerCreationRequest;
import org.springframework.cloud.openfeign.FeignClient;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestHeader;

@FeignClient(
    name = "customer-service", 
    path = "/api/customers",
    configuration = com.insurance.auth.config.FeignConfig.class
)
public interface CustomerServiceClient {
    
    @PostMapping
    ResponseEntity<Object> createCustomer(
            @RequestBody CustomerCreationRequest request,
            @RequestHeader("X-User-Id") String userId,
            @RequestHeader("X-User-Role") String role
    );
} 