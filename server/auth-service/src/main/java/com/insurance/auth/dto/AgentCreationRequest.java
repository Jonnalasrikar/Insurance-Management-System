package com.insurance.auth.dto;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.math.BigDecimal;

@Data
@AllArgsConstructor
@NoArgsConstructor
public class AgentCreationRequest {
    private String name;
    private String email;
    private String phone;
    private String address;
    private String licenseNumber;
    private String specialization;
    private BigDecimal commissionRate;
} 