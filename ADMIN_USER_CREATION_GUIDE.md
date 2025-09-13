# Admin User Creation System - Implementation Guide

## 🎯 Overview

This implementation provides a centralized, admin-controlled user creation system that automatically creates corresponding records in the appropriate microservices. This design ensures proper business workflow where only administrators manage user accounts and can easily assign policies to customers.

## 🔧 What Was Implemented

### 1. **Enhanced DTOs**
- **`RegisterRequest`**: Extended with customer/agent profile fields
- **`ErrorResponse`**: Comprehensive error handling with detailed messages
- **`SuccessResponse`**: Standardized success responses
- **`CustomerCreationRequest`**: Cross-service communication for customer creation
- **`AgentCreationRequest`**: Cross-service communication for agent creation

### 2. **Enhanced AuthService**
- **Admin-only user creation**: Only users with `ADMIN` role can create new users
- **Cross-service integration**: Automatically creates records in respective services
- **Transaction safety**: Rollback if downstream services fail
- **Role-specific validation**: Validates agent-specific fields (license, commission)

### 3. **Enhanced AuthController**
- **New endpoint**: `POST /api/auth/admin/create-user`
- **Comprehensive error handling**: Detailed JSON error responses
- **Validation handling**: Field-level validation with specific error messages
- **Health check endpoint**: `GET /api/auth/health`

### 4. **Cross-Service Communication**
- **RestTemplate configuration**: For HTTP communication between services
- **Service URLs configuration**: Configurable URLs for customer and agent services
- **Header-based authentication**: Passes admin context to downstream services

## 🚀 API Endpoints

### Admin User Creation
```
POST /api/auth/admin/create-user
Headers: 
  - Content-Type: application/json
  - X-User-Role: ADMIN
```

### Login (Unchanged)
```
POST /api/auth/login
```

### Health Check
```
GET /api/auth/health
```

## 📋 Request Examples

### Creating a Customer User
```json
{
  "username": "john_customer",
  "email": "john@customer.com",
  "password": "password123",
  "role": "USER",
  "name": "John Customer",
  "phone": "1234567890",
  "address": "123 Main St, New York, NY 10001"
}
```

### Creating an Agent User
```json
{
  "username": "jane_agent",
  "email": "jane@agent.com",
  "password": "password123",
  "role": "AGENT",
  "name": "Jane Agent",
  "phone": "0987654321",
  "address": "456 Agent Ave, Boston, MA 02101",
  "licenseNumber": "LIC123456",
  "specialization": "Life Insurance",
  "commissionRate": 5.5
}
```

## 📱 Response Examples

### Success Response
```json
{
  "status": 201,
  "message": "User created successfully with USER profile",
  "data": {
    "token": "eyJ...",
    "username": "john_customer",
    "role": "USER",
    "userId": 1
  },
  "timestamp": "2024-01-15T10:30:00"
}
```

### Error Response
```json
{
  "status": 400,
  "error": "Validation Failed",
  "message": "Validation failed for user creation",
  "path": "/api/auth/admin/create-user",
  "details": [
    "Phone must be 10 digits",
    "Address must be between 10 and 200 characters"
  ],
  "timestamp": "2024-01-15T10:30:00"
}
```

## 🔄 Workflow

1. **Admin Login**: Admin logs in to get JWT token
2. **User Creation**: Admin calls create-user endpoint with role-specific data
3. **Auth Service**: Creates user in auth database
4. **Service Integration**: 
   - If USER role → Creates customer record in customer-service
   - If AGENT role → Creates agent record in agent-service
   - If ADMIN role → Only creates auth user
5. **Response**: Returns success with token or detailed error

## 🛡️ Security Features

- **Admin-only access**: Only users with ADMIN role can create users
- **JWT validation**: All requests validated through API Gateway
- **Role-based validation**: Agent-specific fields validated only for agents
- **Cross-service security**: Admin context passed to downstream services

## 🔧 Configuration

### Application.yml Updates
```yaml
# Cross-service URLs
microservices:
  customer-service:
    url: http://localhost:8083
  agent-service:
    url: http://localhost:8085

logging:
  level:
    com.insurance.auth: DEBUG
    org.springframework.web.client: DEBUG
```

## 🧪 Testing

Use the provided `admin-user-creation-tests.http` file for comprehensive testing:
- Admin user creation scenarios
- Validation error testing
- Unauthorized access testing
- Cross-service integration verification

## ✅ Benefits

1. **Centralized Control**: Only admins manage user accounts
2. **Automatic Integration**: Customer/Agent profiles created automatically
3. **Policy Assignment**: Easy to assign policies since admin controls customer creation
4. **Rich Error Handling**: Detailed error messages for better UX
5. **Transaction Safety**: Rollback mechanism for failed operations
6. **Scalable Design**: Easy to extend for additional user types

## 🎯 Business Impact

This implementation perfectly fits the insurance business model where:
- **Admins control user creation** (no public signup)
- **Customers are created by admins** → Easy policy assignment
- **Agents are onboarded by admins** → Proper license validation
- **Clear audit trail** → All user creation logged and controlled

## 🚀 Next Steps

1. **Test the implementation** using the provided HTTP test file
2. **Verify cross-service integration** by checking customer/agent records
3. **Configure service URLs** in application.yml for your environment
4. **Set up proper admin users** in your database
5. **Test policy assignment workflow** with the new customer creation process 