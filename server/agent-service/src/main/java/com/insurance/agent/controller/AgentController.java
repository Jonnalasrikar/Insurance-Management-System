package com.insurance.agent.controller;

import com.insurance.agent.dto.AgentRequest;
import com.insurance.agent.dto.AgentResponse;
import com.insurance.agent.service.AgentService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.data.domain.Pageable;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import com.insurance.agent.entity.Agent;
import com.insurance.agent.repository.AgentRepository;
import java.util.stream.Collectors;

@RestController
@RequestMapping("/api/agents")
@RequiredArgsConstructor
@CrossOrigin(origins = "*")
@Slf4j
public class AgentController {
    
    private final AgentService agentService;
    private final AgentRepository agentRepository;
    
    @PostMapping
    public ResponseEntity<AgentResponse> createAgent(
            @Valid @RequestBody AgentRequest request,
            @RequestHeader("X-User-Id") Long userId,
            @RequestHeader("X-User-Role") String role) {
        
        log.info("Creating agent request from user: {} with role: {}", userId, role);
        
        // Only ADMIN can create agents, or users can create their own agent profile
        if (!"ADMIN".equals(role) && !"AGENT".equals(role)) {
            log.warn("Unauthorized agent creation attempt by role: {}", role);
            return ResponseEntity.status(HttpStatus.FORBIDDEN).body(null);
        }
        
        try {
            AgentResponse response = agentService.createAgent(request, userId);
            return ResponseEntity.status(HttpStatus.CREATED).body(response);
        } catch (RuntimeException e) {
            log.error("Error creating agent: {}", e.getMessage());
            return ResponseEntity.badRequest().body(null);
        }
    }
    
    @GetMapping("/{agentId}")
    public ResponseEntity<AgentResponse> getAgentById(@PathVariable Long agentId) {
        log.debug("Getting agent with ID: {}", agentId);
        
        try {
            AgentResponse response = agentService.getAgentById(agentId);
            return ResponseEntity.ok(response);
        } catch (RuntimeException e) {
            log.error("Error fetching agent {}: {}", agentId, e.getMessage());
            return ResponseEntity.notFound().build();
        }
    }
    
    @GetMapping("/profile")
    public ResponseEntity<AgentResponse> getMyProfile(
            @RequestHeader("X-User-Id") Long userId,
            @RequestHeader("X-User-Role") String role) {
        
        log.debug("Getting profile for user: {}", userId);
        
        if (!"AGENT".equals(role)) {
            log.warn("Non-agent user {} attempted to access agent profile", userId);
            return ResponseEntity.status(HttpStatus.FORBIDDEN).body(null);
        }
        
        try {
            AgentResponse response = agentService.getAgentByUserId(userId);
            return ResponseEntity.ok(response);
        } catch (RuntimeException e) {
            log.error("Error fetching profile for user {}: {}", userId, e.getMessage());
            return ResponseEntity.notFound().build();
        }
    }
    
    @GetMapping
    public ResponseEntity<List<AgentResponse>> getAllAgents(
            Pageable pageable,
            @RequestParam(required = false) Boolean active,
            @RequestParam(required = false) String specialization,
            @RequestHeader("X-User-Role") String role) {
        
        log.debug("Getting agents by user with role: {}, active: {}, specialization: {}", role, active, specialization);
        
        // Only ADMIN and AGENT can view agents
        if (!"ADMIN".equals(role) && !"AGENT".equals(role)) {
            log.warn("Unauthorized access attempt to view agents by role: {}", role);
            return ResponseEntity.status(HttpStatus.FORBIDDEN).body(null);
        }
        
        List<AgentResponse> agents = agentService.getAllAgents(pageable, active, specialization);
        return ResponseEntity.ok(agents);
    }
    
    @GetMapping("/active")
    public ResponseEntity<List<AgentResponse>> getActiveAgents() {
        log.debug("Getting active agents");
        
        List<AgentResponse> agents = agentService.getActiveAgents();
        return ResponseEntity.ok(agents);
    }
    
    @PutMapping("/{agentId}")
    public ResponseEntity<AgentResponse> updateAgent(
            @PathVariable Long agentId,
            @Valid @RequestBody AgentRequest request,
            @RequestHeader("X-User-Id") Long userId,
            @RequestHeader("X-User-Role") String role) {
        
        log.info("Updating agent {} by user {} with role {}", agentId, userId, role);
        
        try {
            AgentResponse response = agentService.updateAgent(agentId, request, userId);
            return ResponseEntity.ok(response);
        } catch (RuntimeException e) {
            log.error("Error updating agent {}: {}", agentId, e.getMessage());
            return ResponseEntity.badRequest().body(null);
        }
    }
    
    @PostMapping("/{agentId}/deactivate")
    public ResponseEntity<String> deactivateAgent(
            @PathVariable Long agentId,
            @RequestHeader("X-User-Role") String role) {
        
        log.info("Deactivating agent {} by user with role {}", agentId, role);
        
        // Only ADMIN can deactivate agents
        if (!"ADMIN".equals(role)) {
            log.warn("Unauthorized deactivation attempt by role: {}", role);
            return ResponseEntity.status(HttpStatus.FORBIDDEN).body("Access denied");
        }
        
        try {
            agentService.deactivateAgent(agentId);
            return ResponseEntity.ok("{\"message\": \"Agent deactivated successfully\", \"agentId\": " + agentId + ", \"isActive\": false}");
        } catch (RuntimeException e) {
            log.error("Error deactivating agent {}: {}", agentId, e.getMessage());
            return ResponseEntity.notFound().body("{\"error\": \"Agent not found\"}");
        }
    }
    
    @PostMapping("/{agentId}/activate")
    public ResponseEntity<String> activateAgent(
            @PathVariable Long agentId,
            @RequestHeader("X-User-Role") String role) {
        
        log.info("Activating agent {} by user with role {}", agentId, role);
        
        // Only ADMIN can activate agents
        if (!"ADMIN".equals(role)) {
            log.warn("Unauthorized activation attempt by role: {}", role);
            return ResponseEntity.status(HttpStatus.FORBIDDEN).body("Access denied");
        }
        
        try {
            agentService.activateAgent(agentId);
            return ResponseEntity.ok("{\"message\": \"Agent activated successfully\", \"agentId\": " + agentId + ", \"isActive\": true}");
        } catch (RuntimeException e) {
            log.error("Error activating agent {}: {}", agentId, e.getMessage());
            return ResponseEntity.notFound().body("{\"error\": \"Agent not found\"}");
        }
    }
    
    @DeleteMapping("/{agentId}")
    public ResponseEntity<Void> deleteAgent(
            @PathVariable Long agentId,
            @RequestHeader("X-User-Role") String role) {
        
        log.info("Deleting agent {} by user with role {}", agentId, role);
        
        // Only ADMIN can delete agents
        if (!"ADMIN".equals(role)) {
            log.warn("Unauthorized deletion attempt by role: {}", role);
            return ResponseEntity.status(HttpStatus.FORBIDDEN).build();
        }
        
        try {
            agentService.deleteAgent(agentId);
            return ResponseEntity.noContent().build();
        } catch (RuntimeException e) {
            log.error("Error deleting agent {}: {}", agentId, e.getMessage());
            return ResponseEntity.notFound().build();
        }
    }
    
    // DEBUG ENDPOINT - Remove after testing
    @GetMapping("/debug/active/{status}")
    public ResponseEntity<List<AgentResponse>> debugActiveFilter(@PathVariable Boolean status) {
        log.info("=== DEBUG: Testing findByIsActive({}) ===", status);
        
        try {
            List<Agent> agents = agentRepository.findByIsActive(status);
            log.info("Direct repository call returned {} agents", agents.size());
            
            for (Agent agent : agents) {
                log.info("Agent: ID={}, Name={}, IsActive={}", agent.getAgentId(), agent.getName(), agent.getIsActive());
            }
            
            List<AgentResponse> responses = agents.stream()
                    .map(agent -> new AgentResponse(
                            agent.getAgentId(),
                            agent.getName(),
                            agent.getEmail(),
                            agent.getPhone(),
                            agent.getAddress(),
                            agent.getLicenseNumber(),
                            agent.getSpecialization(),
                            agent.getCommissionRate(),
                            agent.getIsActive(),
                            agent.getCreatedAt(),
                            agent.getUpdatedAt()
                    ))
                    .collect(Collectors.toList());
            
            return ResponseEntity.ok(responses);
        } catch (Exception e) {
            log.error("Error in debug endpoint: {}", e.getMessage(), e);
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).body(null);
        }
    }
}