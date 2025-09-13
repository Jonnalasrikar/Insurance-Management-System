package com.insurance.claim.service;

import com.insurance.claim.dto.ClaimProcessRequest;
import com.insurance.claim.dto.ClaimRequest;
import com.insurance.claim.dto.ClaimResponse;
import com.insurance.claim.entity.Claim;
import com.insurance.claim.entity.ClaimStatus;
import com.insurance.claim.repository.ClaimRepository;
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
public class ClaimService {
    
    private final ClaimRepository claimRepository;
    
    public ClaimResponse fileClaim(ClaimRequest request) {
        log.info("Filing claim for policy ID: {} by customer ID: {}", request.getPolicyId(), request.getCustomerId());
        
        Claim claim = new Claim();
        claim.setPolicyId(request.getPolicyId());
        claim.setCustomerId(request.getCustomerId());
        claim.setClaimAmount(request.getClaimAmount());
        claim.setDescription(request.getDescription());
        claim.setStatus(ClaimStatus.FILED);
        
        Claim savedClaim = claimRepository.save(claim);
        log.info("Claim filed successfully with ID: {}", savedClaim.getClaimId());
        
        return mapToResponse(savedClaim);
    }
    
    public ClaimResponse getClaimById(Long claimId) {
        log.debug("Fetching claim with ID: {}", claimId);
        Claim claim = claimRepository.findById(claimId)
                .orElseThrow(() -> new RuntimeException("Claim not found"));
        return mapToResponse(claim);
    }
    
    public List<ClaimResponse> getAllClaims(Pageable pageable) {
        log.debug("Fetching all claims with pagination");
        Page<Claim> claims = claimRepository.findAll(pageable);
        return claims.getContent().stream()
                .map(this::mapToResponse)
                .collect(Collectors.toList());
    }
    
    public List<ClaimResponse> getClaimsByCustomerId(Long customerId) {
        log.debug("Fetching claims for customer ID: {}", customerId);
        List<Claim> claims = claimRepository.findByCustomerId(customerId);
        return claims.stream()
                .map(this::mapToResponse)
                .collect(Collectors.toList());
    }
    
    public List<ClaimResponse> getClaimsByPolicyId(Long policyId) {
        log.debug("Fetching claims for policy ID: {}", policyId);
        List<Claim> claims = claimRepository.findByPolicyId(policyId);
        return claims.stream()
                .map(this::mapToResponse)
                .collect(Collectors.toList());
    }
    
    public List<ClaimResponse> getClaimsByAgentId(Long agentId) {
        log.debug("Fetching claims for agent ID: {}", agentId);
        List<Claim> claims = claimRepository.findByAgentId(agentId);
        return claims.stream()
                .map(this::mapToResponse)
                .collect(Collectors.toList());
    }
    
    public List<ClaimResponse> getClaimsByStatus(ClaimStatus status) {
        log.debug("Fetching claims with status: {}", status);
        List<Claim> claims = claimRepository.findByStatus(status);
        return claims.stream()
                .map(this::mapToResponse)
                .collect(Collectors.toList());
    }
    
    public ClaimResponse processClaim(Long claimId, ClaimProcessRequest request, Long agentId) {
        log.info("Processing claim ID: {} with status: {} by agent ID: {}", claimId, request.getStatus(), agentId);
        
        Claim claim = claimRepository.findById(claimId)
                .orElseThrow(() -> new RuntimeException("Claim not found"));
        
        claim.setStatus(request.getStatus());
        claim.setAgentId(agentId);
        
        if (request.getStatus() == ClaimStatus.REJECTED && request.getRejectionReason() != null) {
            claim.setRejectionReason(request.getRejectionReason());
        }
        
        Claim updatedClaim = claimRepository.save(claim);
        log.info("Claim processed successfully with ID: {}", updatedClaim.getClaimId());
        
        return mapToResponse(updatedClaim);
    }
    
    public void deleteClaim(Long claimId) {
        log.info("Deleting claim with ID: {}", claimId);
        if (!claimRepository.existsById(claimId)) {
            throw new RuntimeException("Claim not found");
        }
        claimRepository.deleteById(claimId);
        log.info("Claim deleted successfully with ID: {}", claimId);
    }
    
    private ClaimResponse mapToResponse(Claim claim) {
        return new ClaimResponse(
                claim.getClaimId(),
                claim.getPolicyId(),
                claim.getCustomerId(),
                claim.getClaimAmount(),
                claim.getDescription(),
                claim.getStatus(),
                claim.getAgentId(),
                claim.getRejectionReason(),
                claim.getCreatedAt(),
                claim.getUpdatedAt()
        );
    }
} 