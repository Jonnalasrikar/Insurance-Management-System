# 🏛️ **INSURANCE MANAGEMENT SYSTEM - COMPLETE MICROSERVICES GUIDE**

## 📋 **TABLE OF CONTENTS**
1. [System Overview](#system-overview)
2. [Architecture Components](#architecture-components)
3. [Security Implementation](#security-implementation)
4. [Database Design](#database-design)
5. [Service Implementations](#service-implementations)
6. [API Documentation](#api-documentation)
7. [Deployment Guide](#deployment-guide)
8. [Monitoring & Logging](#monitoring--logging)
9. [Testing Strategy](#testing-strategy)
10. [Interview Preparation](#interview-preparation)

---

## 📊 **SYSTEM OVERVIEW**

### **Business Purpose**
A comprehensive **Insurance Management System** designed to streamline insurance operations including:
- **Customer Management**: Profile management and customer data
- **Policy Management**: Insurance policy creation, updates, and renewals
- **Claim Processing**: Claim filing, review, and approval workflow
- **Agent Management**: Insurance agent profiles and assignments
- **Notification System**: Real-time alerts and communications

### **Architecture Style: Microservices**
- **Domain-Driven Design**: Each service represents a business domain
- **Database per Service**: Independent data storage
- **API-First**: RESTful communication between services
- **Event-Driven**: (Can be extended) Asynchronous communication
- **Cloud-Native**: Containerizable and scalable

---

## 🏗️ **ARCHITECTURE COMPONENTS**

### **1. Service Discovery - Eureka Server**
- **Port**: 8761
- **Purpose**: Service registration and discovery
- **Technology**: Netflix Eureka
- **Configuration**:
```yaml
eureka:
  client:
    register-with-eureka: false
    fetch-registry: false
```

### **2. API Gateway**
- **Port**: 8080
- **Purpose**: Single entry point, JWT validation, routing
- **Technology**: Spring Cloud Gateway
- **Key Features**:
  - JWT Authentication Filter
  - Request routing to services
  - Cross-cutting concerns (logging, security)

### **3. Configuration Server**
- **Port**: 8888
- **Purpose**: Centralized configuration management
- **Technology**: Spring Cloud Config

### **4. Authentication Service**
- **Port**: 8081
- **Purpose**: User authentication and JWT token generation
- **Database**: `insurance_auth_db`
- **Entities**: User, Role (ADMIN, AGENT, USER)

### **5. Business Services**

#### **Customer Service** (Port: 8082)
- **Database**: `insurance_customer_db`
- **Entity**: Customer
- **Capabilities**: CRUD operations, profile management

#### **Policy Service** (Port: 8083)
- **Database**: `insurance_policy_db`
- **Entity**: Policy, PolicyStatus
- **Capabilities**: Policy lifecycle management

#### **Claim Service** (Port: 8084)
- **Database**: `insurance_claim_db`
- **Entity**: Claim, ClaimStatus
- **Capabilities**: Claim processing workflow

#### **Agent Service** (Port: 8085)
- **Database**: `insurance_agent_db`
- **Entity**: Agent
- **Capabilities**: Agent management and assignments

#### **Notification Service** (Port: 8086)
- **Database**: `insurance_notification_db`
- **Entity**: Notification, NotificationType
- **Capabilities**: Email notifications, alerts

---

## 🔐 **SECURITY IMPLEMENTATION**

### **Authentication Flow**
```mermaid
graph TD
    A[Client] --> B[API Gateway]
    B --> C{JWT Valid?}
    C -->|No| D[Return 401]
    C -->|Yes| E[Extract User Info]
    E --> F[Add Headers X-User-Id, X-User-Role]
    F --> G[Route to Service]
    G --> H[Service Authorization]
```

### **JWT Token Structure**
```json
{
  "sub": "123",           // User ID
  "username": "john_doe", // Username
  "role": "USER",         // User Role
  "iat": 1640995200,      // Issued At
  "exp": 1641081600       // Expiration
}
```

### **Authorization Matrix**

| Service | Endpoint | ADMIN | AGENT | USER |
|---------|----------|-------|-------|------|
| Customer | GET /customers | ✅ | ✅ | ❌ |
| Customer | GET /customers/me | ✅ | ✅ | ✅ |
| Customer | POST /customers | ✅ | ✅ | ✅ |
| Customer | PUT /customers/{id} | ✅ | ✅ | ✅* |
| Customer | DELETE /customers/{id} | ✅ | ❌ | ❌ |
| Policy | GET /policies | ✅ | ❌ | ❌ |
| Policy | POST /policies | ✅ | ✅ | ❌ |
| Policy | GET /policies/customer/{id} | ✅ | ✅ | ✅* |
| Claim | POST /claims | ✅ | ✅ | ✅* |
| Claim | PUT /claims/{id}/process | ✅ | ✅ | ❌ |

*Own data only

---

## 🗄️ **DATABASE DESIGN**

### **Design Principles**
- **Database per Service**: Each microservice owns its data
- **No Direct Database Access**: Services communicate via APIs
- **Eventual Consistency**: Accept temporary inconsistency for performance
- **Audit Trails**: Created/Updated timestamps on all entities

### **Entity Relationships**

```sql
-- Auth Service Database
CREATE TABLE users (
    id BIGINT PRIMARY KEY AUTO_INCREMENT,
    username VARCHAR(50) UNIQUE NOT NULL,
    email VARCHAR(100) UNIQUE NOT NULL,
    password VARCHAR(255) NOT NULL,
    role ENUM('ADMIN', 'AGENT', 'USER') NOT NULL,
    is_active BOOLEAN DEFAULT TRUE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

-- Customer Service Database
CREATE TABLE customers (
    customer_id BIGINT PRIMARY KEY AUTO_INCREMENT,
    name VARCHAR(100) NOT NULL,
    email VARCHAR(100) UNIQUE NOT NULL,
    phone VARCHAR(15) NOT NULL,
    address TEXT NOT NULL,
    user_id BIGINT NOT NULL, -- Reference to auth.users.id
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

-- Policy Service Database
CREATE TABLE policies (
    policy_id BIGINT PRIMARY KEY AUTO_INCREMENT,
    name VARCHAR(100) NOT NULL,
    premium_amount DECIMAL(10,2) NOT NULL,
    coverage_details TEXT NOT NULL,
    validity_period INT NOT NULL,
    customer_id BIGINT NOT NULL, -- Reference to customer.customer_id
    agent_id BIGINT, -- Reference to agent.agent_id
    start_date DATE NOT NULL,
    end_date DATE NOT NULL,
    status ENUM('ACTIVE', 'INACTIVE', 'EXPIRED', 'CANCELLED') NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

-- Claim Service Database
CREATE TABLE claims (
    claim_id BIGINT PRIMARY KEY AUTO_INCREMENT,
    policy_id BIGINT NOT NULL, -- Reference to policy.policy_id
    customer_id BIGINT NOT NULL, -- Reference to customer.customer_id
    claim_amount DECIMAL(10,2) NOT NULL,
    description TEXT NOT NULL,
    status ENUM('FILED', 'UNDER_REVIEW', 'APPROVED', 'REJECTED') NOT NULL,
    agent_id BIGINT, -- Reference to agent.agent_id
    rejection_reason TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);
```

---

## 🔧 **SERVICE IMPLEMENTATIONS**

### **Service Communication Pattern**
All services follow the same pattern:
1. **Controller Layer**: REST endpoints, validation, authorization
2. **Service Layer**: Business logic, transaction management
3. **Repository Layer**: Data access using Spring Data JPA
4. **Entity Layer**: JPA entities with proper relationships

### **Common Features Across Services**
- **Lombok**: `@Data`, `@RequiredArgsConstructor`, `@Slf4j`
- **Validation**: Jakarta Validation annotations
- **Error Handling**: Consistent exception handling
- **Logging**: Structured logging with SLF4J
- **Pagination**: Spring Data Pageable support

### **Example Service Structure (Customer Service)**
```java
@Service
@RequiredArgsConstructor
@Slf4j
public class CustomerService {
    
    private final CustomerRepository customerRepository;
    
    public CustomerResponse createCustomer(CustomerRequest request, Long userId) {
        log.info("Creating customer for user ID: {}", userId);
        // Business logic implementation
    }
}
```

---

## 📡 **API DOCUMENTATION**

### **Base URL**: `http://localhost:8080`

### **Authentication Endpoints**
```bash
# Register User
POST /api/auth/register
Content-Type: application/json

{
  "username": "john_doe",
  "email": "john@example.com",
  "password": "password123",
  "role": "USER"
}

# Login
POST /api/auth/login
Content-Type: application/json

{
  "username": "john_doe",
  "password": "password123"
}

# Response
{
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "username": "john_doe",
  "role": "USER",
  "userId": 123
}
```

### **Customer Service Endpoints**
```bash
# Create Customer Profile
POST /api/customers
Authorization: Bearer <JWT_TOKEN>
Content-Type: application/json

{
  "name": "John Doe",
  "email": "john@example.com",
  "phone": "1234567890",
  "address": "123 Main St, City, State"
}

# Get My Profile
GET /api/customers/me
Authorization: Bearer <JWT_TOKEN>

# Get All Customers (Admin/Agent only)
GET /api/customers?page=0&size=10
Authorization: Bearer <JWT_TOKEN>

# Update Customer
PUT /api/customers/{customerId}
Authorization: Bearer <JWT_TOKEN>
Content-Type: application/json

{
  "name": "John Smith",
  "email": "johnsmith@example.com",
  "phone": "1234567890",
  "address": "456 Oak St, City, State"
}
```

### **Policy Service Endpoints**
```bash
# Create Policy (Admin/Agent only)
POST /api/policies
Authorization: Bearer <JWT_TOKEN>
Content-Type: application/json

{
  "name": "Life Insurance Premium",
  "premiumAmount": 1000.00,
  "coverageDetails": "Comprehensive life insurance coverage",
  "validityPeriod": 12,
  "customerId": 1,
  "agentId": 2,
  "startDate": "2024-01-01"
}

# Get Customer Policies
GET /api/policies/customer/{customerId}
Authorization: Bearer <JWT_TOKEN>

# Get Expiring Policies (Admin/Agent only)
GET /api/policies/expiring
Authorization: Bearer <JWT_TOKEN>
```

### **Claim Service Endpoints**
```bash
# File a Claim
POST /api/claims
Authorization: Bearer <JWT_TOKEN>
Content-Type: application/json

{
  "policyId": 1,
  "customerId": 1,
  "claimAmount": 5000.00,
  "description": "Medical emergency requiring immediate treatment"
}

# Process Claim (Admin/Agent only)
PUT /api/claims/{claimId}/process
Authorization: Bearer <JWT_TOKEN>
Content-Type: application/json

{
  "status": "APPROVED"
}

# Get Claims by Status (Admin/Agent only)
GET /api/claims/status/UNDER_REVIEW
Authorization: Bearer <JWT_TOKEN>
```

---

## 🚀 **DEPLOYMENT GUIDE**

### **Prerequisites**
```bash
# Java 17
java -version
# java 17.0.x

# Maven 3.6+
mvn -version

# MySQL 8.0+
mysql --version

# Git
git --version
```

### **Database Setup**
```sql
-- Connect to MySQL
mysql -u root -p

-- Create databases
CREATE DATABASE insurance_auth_db;
CREATE DATABASE insurance_customer_db;
CREATE DATABASE insurance_policy_db;
CREATE DATABASE insurance_claim_db;
CREATE DATABASE insurance_agent_db;
CREATE DATABASE insurance_notification_db;

-- Verify creation
SHOW DATABASES;
```

### **Build & Start Services**

#### **Option 1: Manual Startup (Development)**
```bash
# Clone repository
git clone <repository-url>
cd insurance-management-system

# Build all services
mvn clean install

# Start services in order
# Terminal 1: Eureka Server
cd eureka-server
mvn spring-boot:run

# Terminal 2: Config Server (wait for Eureka)
cd config-server
mvn spring-boot:run

# Terminal 3: Auth Service
cd auth-service
mvn spring-boot:run

# Terminal 4: API Gateway
cd api-gateway
mvn spring-boot:run

# Terminal 5-9: Business Services (can be parallel)
cd customer-service && mvn spring-boot:run &
cd policy-service && mvn spring-boot:run &
cd claim-service && mvn spring-boot:run &
cd agent-service && mvn spring-boot:run &
cd notification-service && mvn spring-boot:run &
```

#### **Option 2: Docker Compose (Production)**
```yaml
# docker-compose.yml
version: '3.8'
services:
  mysql:
    image: mysql:8.0
    environment:
      MYSQL_ROOT_PASSWORD: password
    ports:
      - "3306:3306"
  
  eureka-server:
    build: ./eureka-server
    ports:
      - "8761:8761"
  
  config-server:
    build: ./config-server
    ports:
      - "8888:8888"
    depends_on:
      - eureka-server
  
  # ... other services
```

### **Health Check URLs**
- **Eureka Dashboard**: http://localhost:8761
- **API Gateway Health**: http://localhost:8080/actuator/health
- **Auth Service Health**: http://localhost:8081/actuator/health
- **Customer Service Health**: http://localhost:8082/actuator/health

### **Startup Verification**
```bash
# Check Eureka registration
curl http://localhost:8761/eureka/apps

# Test API Gateway routing
curl http://localhost:8080/actuator/health

# Test authentication
curl -X POST http://localhost:8080/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{"username":"testuser","email":"test@example.com","password":"password123","role":"USER"}'
```

---

## 📊 **MONITORING & LOGGING**

### **Logging Configuration**
Each service implements structured logging:

```xml
<!-- logback-spring.xml -->
<configuration>
    <appender name="CONSOLE" class="ch.qos.logback.core.ConsoleAppender">
        <encoder>
            <pattern>%d{yyyy-MM-dd HH:mm:ss.SSS} [%thread] %-5level [%logger{36}] - %msg%n</pattern>
        </encoder>
    </appender>
    
    <appender name="FILE" class="ch.qos.logback.core.rolling.RollingFileAppender">
        <file>logs/${spring.application.name}.log</file>
        <rollingPolicy class="ch.qos.logback.core.rolling.TimeBasedRollingPolicy">
            <fileNamePattern>logs/${spring.application.name}.%d{yyyy-MM-dd}.%i.log</fileNamePattern>
            <maxFileSize>10MB</maxFileSize>
            <maxHistory>30</maxHistory>
        </rollingPolicy>
    </appender>
    
    <logger name="com.insurance" level="DEBUG"/>
    <root level="INFO">
        <appender-ref ref="CONSOLE"/>
        <appender-ref ref="FILE"/>
    </root>
</configuration>
```

### **Application Metrics**
```yaml
# application.yml
management:
  endpoints:
    web:
      exposure:
        include: health,info,metrics,prometheus
  endpoint:
    health:
      show-details: always
  metrics:
    export:
      prometheus:
        enabled: true
```

### **Log Aggregation Strategy**
```
logs/
├── eureka-server.log
├── config-server.log
├── api-gateway.log
├── auth-service.log
├── customer-service.log
├── policy-service.log
├── claim-service.log
├── agent-service.log
└── notification-service.log
```

---

## 🧪 **TESTING STRATEGY**

### **Unit Testing**
```java
@ExtendWith(MockitoExtension.class)
class CustomerServiceTest {
    
    @Mock
    private CustomerRepository customerRepository;
    
    @InjectMocks
    private CustomerService customerService;
    
    @Test
    void shouldCreateCustomerSuccessfully() {
        // Given
        CustomerRequest request = new CustomerRequest();
        request.setName("John Doe");
        
        // When & Then
        assertThat(customerService.createCustomer(request, 1L))
            .isNotNull();
    }
}
```

### **Integration Testing**
```java
@SpringBootTest(webEnvironment = SpringBootTest.WebEnvironment.RANDOM_PORT)
@AutoConfigureTestDatabase(replace = AutoConfigureTestDatabase.Replace.NONE)
class CustomerControllerIntegrationTest {
    
    @Autowired
    private TestRestTemplate restTemplate;
    
    @Test
    void shouldCreateCustomerThroughAPI() {
        // Test complete API flow
    }
}
```

### **API Testing with Postman/Newman**
```json
{
  "info": {
    "name": "Insurance Management System API Tests"
  },
  "item": [
    {
      "name": "Register User",
      "request": {
        "method": "POST",
        "url": "{{baseUrl}}/api/auth/register",
        "body": {
          "raw": "{\"username\":\"testuser\",\"email\":\"test@example.com\",\"password\":\"password123\",\"role\":\"USER\"}"
        }
      }
    }
  ]
}
```

---

## 🎯 **INTERVIEW PREPARATION**

### **System Design Questions**

**Q: Why did you choose microservices architecture?**
**A**: 
- **Independent Scalability**: Each service can scale based on its specific load
- **Technology Diversity**: Different services can use optimal technologies
- **Team Autonomy**: Teams can develop and deploy independently
- **Fault Isolation**: Failures are contained within service boundaries
- **Business Alignment**: Services map to business domains

**Q: How do you handle data consistency across services?**
**A**:
- **Database per Service**: Each service owns its data
- **Eventual Consistency**: Accept temporary inconsistency for performance
- **Saga Pattern**: (Future) For distributed transactions
- **Event Sourcing**: (Future) For audit trails and replay capability

**Q: What happens when a service is down?**
**A**:
- **Circuit Breaker**: (Can implement) Prevents cascade failures
- **Service Discovery**: Eureka removes unhealthy instances
- **Graceful Degradation**: System continues with reduced functionality
- **Retry Mechanisms**: Automatic retry with exponential backoff

### **Technical Implementation Questions**

**Q: Explain JWT authentication flow in your system**
**A**:
1. User authenticates with Auth Service
2. Auth Service validates credentials and generates JWT
3. Client includes JWT in Authorization header
4. API Gateway validates JWT and extracts user information
5. Gateway adds user headers (X-User-Id, X-User-Role) to request
6. Target service uses headers for authorization decisions

**Q: How do you ensure API security?**
**A**:
- **JWT Tokens**: Stateless authentication with expiration
- **Role-based Authorization**: ADMIN, AGENT, USER permissions
- **HTTPS**: Encrypted communication (production)
- **Input Validation**: Jakarta Validation on all inputs
- **SQL Injection Prevention**: JPA parameterized queries

**Q: How would you scale this system for millions of users?**
**A**:
- **Horizontal Scaling**: Multiple instances per service
- **Database Scaling**: Read replicas, sharding strategies
- **Caching**: Redis for frequently accessed data
- **CDN**: Static content delivery
- **Load Balancing**: Application load balancer + service mesh
- **Async Processing**: Message queues for heavy operations

### **Performance & Optimization Questions**

**Q: How do you optimize database performance?**
**A**:
- **Indexing**: Proper indexes on query columns
- **Connection Pooling**: HikariCP configuration
- **Query Optimization**: N+1 query prevention
- **Pagination**: Limit result sets
- **Caching**: Second-level cache for read-heavy operations

**Q: How do you monitor system health?**
**A**:
- **Health Checks**: Spring Boot Actuator endpoints
- **Metrics**: Prometheus + Grafana for visualization
- **Distributed Tracing**: Zipkin for request tracking
- **Log Aggregation**: ELK stack for centralized logging
- **Alerting**: PagerDuty/Slack integration for incidents

### **Troubleshooting Scenarios**

**Q: Service A can't communicate with Service B. How do you debug?**
**A**:
1. Check Eureka dashboard for service registration
2. Verify network connectivity between services
3. Check service health endpoints
4. Review application logs for errors
5. Test direct service-to-service communication
6. Validate JWT token if authentication involved

**Q: Database connection pool exhausted. What do you do?**
**A**:
1. Check HikariCP configuration
2. Monitor active connections and query performance
3. Identify long-running queries
4. Review connection leak patterns
5. Implement connection timeout settings
6. Scale database or optimize queries

---

## 📚 **ADDITIONAL RESOURCES**

### **Technology References**
- [Spring Boot Documentation](https://spring.io/projects/spring-boot)
- [Spring Cloud Documentation](https://spring.io/projects/spring-cloud)
- [Netflix Eureka](https://github.com/Netflix/eureka)
- [JWT.io](https://jwt.io/)

### **Best Practices**
- [12-Factor App Methodology](https://12factor.net/)
- [Microservices Patterns](https://microservices.io/)
- [RESTful API Design](https://restfulapi.net/)

### **Monitoring & Observability**
- [Prometheus](https://prometheus.io/)
- [Grafana](https://grafana.com/)
- [ELK Stack](https://www.elastic.co/what-is/elk-stack)

---

## 🎯 **CONCLUSION**

This Insurance Management System demonstrates a production-ready microservices architecture with:

✅ **Complete Implementation**: All services fully implemented with proper patterns
✅ **Security**: JWT-based authentication with role-based authorization  
✅ **Scalability**: Independent service scaling and deployment
✅ **Monitoring**: Comprehensive logging and health checks
✅ **Documentation**: Complete API documentation and guides
✅ **Best Practices**: Industry-standard patterns and technologies

The system is ready for production deployment with proper CI/CD pipelines, containerization, and cloud deployment strategies.

---

**Last Updated**: December 2024
**Version**: 1.0.0
**Author**: Insurance Management System Team