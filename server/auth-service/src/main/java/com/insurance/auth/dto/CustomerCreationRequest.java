package com.insurance.auth.dto;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@AllArgsConstructor
@NoArgsConstructor
public class CustomerCreationRequest {
    private String name;
    private String email;
    private String phone;
    private String address;
} 