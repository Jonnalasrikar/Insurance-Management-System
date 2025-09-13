# Feign Client Implementation Guide

## 🎯 Overview

Updated the Auth Service to use **Spring Cloud OpenFeign** instead of RestTemplate for microservice communication. Feign provides declarative REST clients that integrate seamlessly with Spring Cloud ecosystem, offering better load balancing, circuit breakers, and service discovery.

## 🔧 What Changed from RestTemplate

### **Before (RestTemplate):**
```java
// Manual HTTP client configuration
@Autowired RestTemplate restTemplate;

// Manual request building
HttpHeaders headers = new HttpHeaders();
headers.setContentType(MediaType.APPLICATION_JSON);
headers.set("X-User-Id", userId.toString());
HttpEntity<CustomerCreationRequest> entity = new HttpEntity<>(request, headers);

// Manual URL construction and error handling
String url = customerServiceUrl + "/api/customers";
ResponseEntity<Object> response = restTemplate.exchange(url, HttpMethod.POST, entity, Object.class);
```

### **After (Feign Client):**
```java
// Declarative interface
@FeignClient(name = "customer-service", path = "/api/customers")
public interface CustomerServiceClient {
    @PostMapping
    ResponseEntity<Object> createCustomer(
        @RequestBody CustomerCreationRequest request,
        @RequestHeader("X-User-Id") String userId,
        @RequestHeader("X-User-Role") String role
    );
}

// Simple method call
ResponseEntity<Object> response = customerServiceClient.createCustomer(request, userId, "ADMIN");
```

## 📝 Files Added/Modified

### **1. Dependencies (pom.xml)**
```xml
<dependency>
    <groupId>org.springframework.cloud</groupId>
    <artifactId>spring-cloud-starter-openfeign</artifactId>
</dependency>
```

### **2. Feign Client Interfaces**

**CustomerServiceClient.java:**
```java
@FeignClient(
    name = "customer-service", 
    path = "/api/customers",
    configuration = FeignConfig.class
)
public interface CustomerServiceClient {
    @PostMapping
    ResponseEntity<Object> createCustomer(
        @RequestBody CustomerCreationRequest request,
        @RequestHeader("X-User-Id") String userId,
        @RequestHeader("X-User-Role") String role
    );
}
```

**AgentServiceClient.java:**
```java
@FeignClient(
    name = "agent-service", 
    path = "/api/agents",
    configuration = FeignConfig.class
)
public interface AgentServiceClient {
    @PostMapping
    ResponseEntity<Object> createAgent(
        @RequestBody AgentCreationRequest request,
        @RequestHeader("X-User-Id") String userId,
        @RequestHeader("X-User-Role") String role
    );
}
```

### **3. Feign Configuration**

**FeignConfig.java:**
```java
@Configuration
public class FeignConfig {
    @Bean
    Logger.Level feignLoggerLevel() {
        return Logger.Level.FULL;
    }
    
    @Bean
    public RequestInterceptor requestInterceptor() {
        return requestTemplate -> {
            log.debug("Feign Request: {} {}", 
                     requestTemplate.method(), 
                     requestTemplate.url());
        };
    }
}
```

### **4. Main Application Class**
```java
@SpringBootApplication
@EnableEurekaClient
@EnableFeignClients  // ← Added this
public class AuthServiceApplication {
    // ...
}
```

### **5. Application.yml Configuration**
```yaml
# Feign Client Configuration
feign:
  client:
    config:
      default:
        connectTimeout: 5000
        readTimeout: 10000
        loggerLevel: full
  compression:
    request:
      enabled: true
    response:
      enabled: true
```

### **6. Updated AuthService**
- Removed RestTemplate dependency
- Added Feign Client dependencies
- Enhanced error handling with FeignException
- Cleaner, more readable code

## 🚀 Benefits of Feign Client

### **1. Declarative API**
- Interface-based approach
- Annotation-driven configuration
- No manual HTTP client code

### **2. Spring Cloud Integration**
- Automatic service discovery via Eureka
- Built-in load balancing
- Circuit breaker support (with Hystrix/Resilience4j)

### **3. Better Error Handling**
- FeignException with HTTP status codes
- Automatic retry mechanisms
- Custom error decoders

### **4. Request/Response Logging**
- Built-in request/response logging
- Configurable log levels
- Debug-friendly

### **5. Configuration Flexibility**
- Global and per-client configuration
- Request interceptors
- Custom encoders/decoders

## 🔧 How Service Discovery Works

```
Auth Service → Eureka Server → Customer Service
     ↓              ↓               ↓
1. Calls customer-service  2. Resolves service  3. Routes to instance
   by name                    location             (e.g., localhost:8083)
```

## 📱 Error Handling Examples

### **Feign Exception Handling:**
```java
try {
    ResponseEntity<Object> response = customerServiceClient.createCustomer(request, userId, "ADMIN");
} catch (FeignException e) {
    log.error("Feign error: Status {}, Message: {}", e.status(), e.getMessage());
    throw new RuntimeException("Service call failed: " + e.getMessage());
}
```

### **Different HTTP Status Handling:**
- **404**: Service not found
- **500**: Internal server error
- **503**: Service unavailable
- **Timeout**: Connection/read timeout

## 🧪 Testing Feign Clients

### **Integration Testing:**
```java
@SpringBootTest
@TestPropertySource(properties = {
    "feign.client.config.default.loggerLevel=FULL"
})
class FeignClientTest {
    
    @Autowired
    private CustomerServiceClient customerServiceClient;
    
    @Test
    void testCreateCustomer() {
        // Test Feign client calls
    }
}
```

## 🔄 Fallback and Resilience

### **With Circuit Breaker (Future Enhancement):**
```java
@FeignClient(
    name = "customer-service",
    fallback = CustomerServiceFallback.class
)
public interface CustomerServiceClient {
    // ...
}

@Component
public class CustomerServiceFallback implements CustomerServiceClient {
    @Override
    public ResponseEntity<Object> createCustomer(...) {
        // Fallback logic when service is down
        throw new RuntimeException("Customer service is temporarily unavailable");
    }
}
```

## ✅ Migration Checklist

- [x] Added Feign dependency to pom.xml
- [x] Created Feign client interfaces
- [x] Removed RestTemplate configuration
- [x] Updated AuthService to use Feign clients
- [x] Added @EnableFeignClients to main application
- [x] Configured Feign in application.yml
- [x] Added FeignConfig for customization
- [x] Enhanced error handling with FeignException
- [x] Updated logging configuration

## 🎯 Key Advantages Over RestTemplate

1. **Less Boilerplate Code**: 50% less code
2. **Better Maintainability**: Interface-based approach
3. **Automatic Service Discovery**: No hardcoded URLs
4. **Built-in Load Balancing**: Distributes requests automatically
5. **Spring Cloud Native**: Better integration with microservices
6. **Easier Testing**: Mockable interfaces
7. **Configuration Driven**: Easy to configure timeouts, retries

**The Feign Client implementation provides a much cleaner, more maintainable, and Spring Cloud-native approach to microservice communication! 🎯** 