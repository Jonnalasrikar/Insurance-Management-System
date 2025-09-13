package com.insurance.policy.service;

import com.insurance.policy.dto.PolicyRequest;
import com.insurance.policy.dto.PolicyResponse;
import com.insurance.policy.entity.Policy;
import com.insurance.policy.entity.PolicyStatus;
import com.insurance.policy.repository.PolicyRepository;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.stereotype.Service;

import java.time.LocalDate;
import java.util.List;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
@Slf4j
public class PolicyService {
    
    private final PolicyRepository policyRepository;
    
    public PolicyResponse createPolicy(PolicyRequest request) {
        log.info("Creating policy: {}", request.getName());
        
        Policy policy = new Policy();
        policy.setName(request.getName());
        policy.setPremiumAmount(request.getPremiumAmount());
        policy.setCoverageDetails(request.getCoverageDetails());
        policy.setValidityPeriod(request.getValidityPeriod());
        policy.setCustomerId(request.getCustomerId());
        policy.setAgentId(request.getAgentId());
        policy.setStartDate(request.getStartDate());
        policy.setEndDate(request.getStartDate().plusMonths(request.getValidityPeriod()));
        policy.setStatus(PolicyStatus.ACTIVE);
        
        Policy savedPolicy = policyRepository.save(policy);
        log.info("Policy created successfully with ID: {}", savedPolicy.getPolicyId());
        
        return mapToResponse(savedPolicy);
    }
    
    public PolicyResponse getPolicyById(Long policyId) {
        log.debug("Fetching policy with ID: {}", policyId);
        Policy policy = policyRepository.findById(policyId)
                .orElseThrow(() -> new RuntimeException("Policy not found"));
        return mapToResponse(policy);
    }
    
    public List<PolicyResponse> getAllPolicies(Pageable pageable) {
        log.debug("Fetching all policies with pagination");
        Page<Policy> policies = policyRepository.findAll(pageable);
        return policies.getContent().stream()
                .map(this::mapToResponse)
                .collect(Collectors.toList());
    }
    
    public List<PolicyResponse> getPoliciesByCustomerId(Long customerId) {
        log.debug("Fetching policies for customer ID: {}", customerId);
        List<Policy> policies = policyRepository.findByCustomerId(customerId);
        return policies.stream()
                .map(this::mapToResponse)
                .collect(Collectors.toList());
    }
    
    public List<PolicyResponse> getPoliciesByAgentId(Long agentId) {
        log.debug("Fetching policies for agent ID: {}", agentId);
        List<Policy> policies = policyRepository.findByAgentId(agentId);
        return policies.stream()
                .map(this::mapToResponse)
                .collect(Collectors.toList());
    }
    
    public PolicyResponse updatePolicy(Long policyId, PolicyRequest request) {
        log.info("Updating policy with ID: {}", policyId);
        
        Policy policy = policyRepository.findById(policyId)
                .orElseThrow(() -> new RuntimeException("Policy not found"));
        
        policy.setName(request.getName());
        policy.setPremiumAmount(request.getPremiumAmount());
        policy.setCoverageDetails(request.getCoverageDetails());
        policy.setValidityPeriod(request.getValidityPeriod());
        policy.setAgentId(request.getAgentId());
        
        Policy updatedPolicy = policyRepository.save(policy);
        log.info("Policy updated successfully with ID: {}", updatedPolicy.getPolicyId());
        
        return mapToResponse(updatedPolicy);
    }
    
    public void cancelPolicy(Long policyId) {
        log.info("Cancelling policy with ID: {}", policyId);
        
        Policy policy = policyRepository.findById(policyId)
                .orElseThrow(() -> new RuntimeException("Policy not found"));
        
        policy.setStatus(PolicyStatus.CANCELLED);
        policyRepository.save(policy);
        
        log.info("Policy cancelled successfully with ID: {}", policyId);
    }
    
    public List<PolicyResponse> getExpiringPolicies() {
        log.debug("Fetching expiring policies");
        LocalDate thirtyDaysFromNow = LocalDate.now().plusDays(30);
        List<Policy> policies = policyRepository.findByEndDateBeforeAndStatus(thirtyDaysFromNow, PolicyStatus.ACTIVE);
        return policies.stream()
                .map(this::mapToResponse)
                .collect(Collectors.toList());
    }
    
    private PolicyResponse mapToResponse(Policy policy) {
        return new PolicyResponse(
                policy.getPolicyId(),
                policy.getName(),
                policy.getPremiumAmount(),
                policy.getCoverageDetails(),
                policy.getValidityPeriod(),
                policy.getCustomerId(),
                policy.getAgentId(),
                policy.getStartDate(),
                policy.getEndDate(),
                policy.getStatus(),
                policy.getCreatedAt(),
                policy.getUpdatedAt()
        );
    }
} 