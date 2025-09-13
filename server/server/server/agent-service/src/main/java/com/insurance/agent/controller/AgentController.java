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

@RestController
@RequestMapping("/api/agents")
@RequiredArgsConstructor
@CrossOrigin(origins = "*")
@Slf4j
public class AgentController {
    
    private final AgentService agentService;
    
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
    
    @GetMapping("/me")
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
    public ResponseEntity<List<AgentResponse>> getActiveAgents(@RequestParam("active") boolean isActive) {
        log.debug("Getting active agents");
        
        List<AgentResponse> agents = agentService.getActiveAgents(isActive);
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
    
    @PutMapping("/{agentId}/deactivate")
    public ResponseEntity<Void> deactivateAgent(
            @PathVariable Long agentId,
            @RequestHeader("X-User-Role") String role) {
        
        log.info("Deactivating agent {} by user with role {}", agentId, role);
        
        // Only ADMIN can deactivate agents
        if (!"ADMIN".equals(role)) {
            log.warn("Unauthorized deactivation attempt by role: {}", role);
            return ResponseEntity.status(HttpStatus.FORBIDDEN).build();
        }
        
        try {
            agentService.deactivateAgent(agentId);
            return ResponseEntity.noContent().build();
        } catch (RuntimeException e) {
            log.error("Error deactivating agent {}: {}", agentId, e.getMessage());
            return ResponseEntity.notFound().build();
        }
    }
    
    @PutMapping("/{agentId}/activate")
    public ResponseEntity<Void> activateAgent(
            @PathVariable Long agentId,
            @RequestHeader("X-User-Role") String role) {
        
        log.info("Activating agent {} by user with role {}", agentId, role);
        
        // Only ADMIN can activate agents
        if (!"ADMIN".equals(role)) {
            log.warn("Unauthorized activation attempt by role: {}", role);
            return ResponseEntity.status(HttpStatus.FORBIDDEN).build();
        }
        
        try {
            agentService.activateAgent(agentId);
            return ResponseEntity.noContent().build();
        } catch (RuntimeException e) {
            log.error("Error activating agent {}: {}", agentId, e.getMessage());
            return ResponseEntity.notFound().build();
        }
    }
    @GetMapping("/all")
    public ResponseEntity<List<AgentResponse>> getAllAgents(
            Pageable pageable,
            @RequestHeader("X-User-Role") String role) {

        log.debug("Getting all agents by user with role: {}", role);

        // Only ADMIN can view all agents
        if (!"ADMIN".equals(role)) {
            log.warn("Unauthorized access attempt to view all agents by role: {}", role);
            return ResponseEntity.status(HttpStatus.FORBIDDEN).body(null);
        }

        List<AgentResponse> agents = agentService.getAllAgents(pageable);
        return ResponseEntity.ok(agents);
    }
}