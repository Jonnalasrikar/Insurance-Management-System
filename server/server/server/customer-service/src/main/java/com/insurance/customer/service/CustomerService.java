package com.insurance.customer.service;

import com.insurance.customer.dto.CustomerRequest;
import com.insurance.customer.dto.CustomerResponse;
import com.insurance.customer.entity.Customer;
import com.insurance.customer.repository.CustomerRepository;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
@Slf4j
public class CustomerService {
    
    private final CustomerRepository customerRepository;
    
    public CustomerResponse createCustomer(CustomerRequest request, Long userId) {
        log.info("Creating customer for user ID: {}", userId);
        
        if (customerRepository.existsByEmail(request.getEmail())) {
            log.error("Customer with email {} already exists", request.getEmail());
            throw new RuntimeException("Customer with this email already exists");
        }
        
        Customer customer = new Customer();
        customer.setName(request.getName());
        customer.setEmail(request.getEmail());
        customer.setPhone(request.getPhone());
        customer.setAddress(request.getAddress());
        customer.setUserId(userId);
        
        Customer savedCustomer = customerRepository.save(customer);
        log.info("Customer created successfully with ID: {}", savedCustomer.getCustomerId());
        
        return mapToResponse(savedCustomer);
    }
    
    public CustomerResponse getCustomerById(Long customerId) {
        log.debug("Fetching customer with ID: {}", customerId);
        Customer customer = customerRepository.findById(customerId)
                .orElseThrow(() -> new RuntimeException("Customer not found"));
        return mapToResponse(customer);
    }
    
    public CustomerResponse getCustomerByUserId(Long userId) {
        log.debug("Fetching customer for user ID: {}", userId);
        Customer customer = customerRepository.findByUserId(userId)
                .orElseThrow(() -> new RuntimeException("Customer not found"));
        return mapToResponse(customer);
    }
    
    public List<CustomerResponse> getAllCustomers(Pageable pageable) {
        log.debug("Fetching all customers with pagination");
        Page<Customer> customers = customerRepository.findAll(pageable);
        return customers.getContent().stream()
                .map(this::mapToResponse)
                .collect(Collectors.toList());
    }
    
    public CustomerResponse updateCustomer(Long customerId, CustomerRequest request, Long userId) {
        log.info("Updating customer with ID: {} for user: {}", customerId, userId);
        
        Customer customer = customerRepository.findById(customerId)
                .orElseThrow(() -> new RuntimeException("Customer not found"));
        
        // Check if the customer belongs to the user (for USER role)
        if (!customer.getUserId().equals(userId)) {
            log.error("User {} attempted to update customer {} without permission", userId, customerId);
            throw new RuntimeException("Unauthorized to update this customer");
        }
        
        customer.setName(request.getName());
        customer.setEmail(request.getEmail());
        customer.setPhone(request.getPhone());
        customer.setAddress(request.getAddress());
        
        Customer updatedCustomer = customerRepository.save(customer);
        log.info("Customer updated successfully with ID: {}", updatedCustomer.getCustomerId());
        
        return mapToResponse(updatedCustomer);
    }
    
    public void deleteCustomer(Long customerId) {
        log.info("Deleting customer with ID: {}", customerId);
        if (!customerRepository.existsById(customerId)) {
            throw new RuntimeException("Customer not found");
        }
        customerRepository.deleteById(customerId);
        log.info("Customer deleted successfully with ID: {}", customerId);
    }
    
    private CustomerResponse mapToResponse(Customer customer) {
        return new CustomerResponse(
                customer.getCustomerId(),
                customer.getName(),
                customer.getEmail(),
                customer.getPhone(),
                customer.getAddress(),
                customer.getCreatedAt(),
                customer.getUpdatedAt()
        );
    }
} 