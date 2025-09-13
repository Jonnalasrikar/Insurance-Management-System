# 🚀 Insurance Management System - Complete API Testing Guide

## Table of Contents
1. [Prerequisites](#prerequisites)
2. [Authentication Service](#authentication-service)
3. [Customer Service](#customer-service)
4. [Policy Service](#policy-service)
5. [Claim Service](#claim-service)
6. [Agent Service](#agent-service)
7. [Notification Service](#notification-service)
8. [Testing Tools Setup](#testing-tools-setup)
9. [Common Error Responses](#common-error-responses)

---

## Prerequisites

### Services Must Be Running
- **Eureka Server**: `http://localhost:8761`
- **Config Server**: `http://localhost:8888`
- **API Gateway**: `http://localhost:8080` ← **Use this for all API calls**
- **Auth Service**: `http://localhost:8081`
- **Customer Service**: `http://localhost:8082`
- **Policy Service**: `http://localhost:8083`
- **Claim Service**: `http://localhost:8084`
- **Agent Service**: `http://localhost:8085`
- **Notification Service**: `http://localhost:8086`

### Base URL
All API calls should go through the API Gateway: `http://localhost:8080`

### Authentication Required
All endpoints except Auth Service registration and login require JWT token in the Authorization header:
```
Authorization: Bearer <jwt-token>
```

---

## 1. Authentication Service

### Base Path: `/api/auth`

#### 1.1 Register User
**POST** `/api/auth/register`

**Purpose**: Create a new user account

**Headers**:
```
Content-Type: application/json
```

**Request Body**:
```json
{
    "username": "john_doe",
    "email": "john@example.com",
    "password": "password123",
    "role": "USER"  // USER, AGENT, or ADMIN
}
```

**Success Response (201)**:
```json
{
    "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
    "username": "john_doe",
    "role": "USER",
    "userId": 1
}
```

**Error Responses**:
- `400`: Validation errors (username/email already exists)
- `500`: Internal server error

#### 1.2 User Login
**POST** `/api/auth/login`

**Purpose**: Authenticate user and get JWT token

**Headers**:
```
Content-Type: application/json
```

**Request Body**:
```json
{
    "username": "john_doe",
    "password": "password123"
}
```

**Success Response (200)**:
```json
{
    "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
    "username": "john_doe",
    "role": "USER",
    "userId": 1
}
```

**Error Responses**:
- `401`: Invalid credentials
- `400`: Validation errors

---

## 2. Customer Service

### Base Path: `/api/customers`

#### 2.1 Create Customer Profile
**POST** `/api/customers`

**Purpose**: Create customer profile for authenticated user

**Headers**:
```
Authorization: Bearer <jwt-token>
Content-Type: application/json
```

**Request Body**:
```json
{
    "name": "John Doe",
    "email": "john@example.com",
    "phone": "+1234567890",
    "address": "123 Main St, City, State 12345"
}
```

**Success Response (201)**:
```json
{
    "customerId": 1,
    "name": "John Doe",
    "email": "john@example.com",
    "phone": "+1234567890",
    "address": "123 Main St, City, State 12345",
    "userId": 1,
    "createdAt": "2023-01-01T10:00:00",
    "updatedAt": "2023-01-01T10:00:00"
}
```

**Error Responses**:
- `400`: Validation errors, customer already exists
- `401`: Unauthorized
- `500`: Internal server error

#### 2.2 Get Customer Profile (Own)
**GET** `/api/customers/profile`

**Purpose**: Get current user's customer profile

**Headers**:
```
Authorization: Bearer <jwt-token>
```

**Success Response (200)**:
```json
{
    "customerId": 1,
    "name": "John Doe",
    "email": "john@example.com",
    "phone": "+1234567890",
    "address": "123 Main St, City, State 12345",
    "userId": 1,
    "createdAt": "2023-01-01T10:00:00",
    "updatedAt": "2023-01-01T10:00:00"
}
```

**Error Responses**:
- `404`: Customer profile not found
- `401`: Unauthorized

#### 2.3 Get All Customers
**GET** `/api/customers`

**Purpose**: Get all customers (ADMIN/AGENT only)

**Access**: ADMIN, AGENT

**Headers**:
```
Authorization: Bearer <jwt-token>
```

**Success Response (200)**:
```json
[
    {
        "customerId": 1,
        "name": "John Doe",
        "email": "john@example.com",
        "phone": "+1234567890",
        "address": "123 Main St, City, State 12345",
        "userId": 1,
        "createdAt": "2023-01-01T10:00:00",
        "updatedAt": "2023-01-01T10:00:00"
    }
]
```

**Error Responses**:
- `403`: Forbidden (insufficient permissions)
- `401`: Unauthorized

#### 2.4 Get Customer by ID
**GET** `/api/customers/{customerId}`

**Purpose**: Get specific customer details (ADMIN/AGENT only)

**Access**: ADMIN, AGENT

**Headers**:
```
Authorization: Bearer <jwt-token>
```

**Success Response (200)**:
```json
{
    "customerId": 1,
    "name": "John Doe",
    "email": "john@example.com",
    "phone": "+1234567890",
    "address": "123 Main St, City, State 12345",
    "userId": 1,
    "createdAt": "2023-01-01T10:00:00",
    "updatedAt": "2023-01-01T10:00:00"
}
```

**Error Responses**:
- `404`: Customer not found
- `403`: Forbidden
- `401`: Unauthorized

#### 2.5 Update Customer Profile
**PUT** `/api/customers/{customerId}`

**Purpose**: Update customer information

**Access**: USER (own profile), ADMIN, AGENT

**Headers**:
```
Authorization: Bearer <jwt-token>
Content-Type: application/json
```

**Request Body**:
```json
{
    "name": "John Updated",
    "email": "john.updated@example.com",
    "phone": "+1234567899",
    "address": "456 New St, City, State 12345"
}
```

**Success Response (200)**:
```json
{
    "customerId": 1,
    "name": "John Updated",
    "email": "john.updated@example.com",
    "phone": "+1234567899",
    "address": "456 New St, City, State 12345",
    "userId": 1,
    "createdAt": "2023-01-01T10:00:00",
    "updatedAt": "2023-01-01T11:00:00"
}
```

**Error Responses**:
- `404`: Customer not found
- `403`: Forbidden
- `400`: Validation errors
- `401`: Unauthorized

#### 2.6 Delete Customer
**DELETE** `/api/customers/{customerId}`

**Purpose**: Delete customer profile (ADMIN only)

**Access**: ADMIN only

**Headers**:
```
Authorization: Bearer <jwt-token>
```

**Success Response (204)**:
No content

**Error Responses**:
- `404`: Customer not found
- `403`: Forbidden
- `401`: Unauthorized

---

## 3. Policy Service

### Base Path: `/api/policies`

#### 3.1 Create Policy
**POST** `/api/policies`

**Purpose**: Create new insurance policy

**Access**: ADMIN, AGENT

**Headers**:
```
Authorization: Bearer <jwt-token>
Content-Type: application/json
```

**Request Body**:
```json
{
    "name": "Life Insurance Premium",
    "premiumAmount": 1500.00,
    "coverageDetails": "Full life coverage up to $100,000",
    "validityPeriod": 12,
    "customerId": 1,
    "agentId": 1,
    "startDate": "2023-01-01"
}
```

**Success Response (201)**:
```json
{
    "policyId": 1,
    "name": "Life Insurance Premium",
    "premiumAmount": 1500.00,
    "coverageDetails": "Full life coverage up to $100,000",
    "validityPeriod": 12,
    "customerId": 1,
    "agentId": 1,
    "startDate": "2023-01-01",
    "endDate": "2023-12-31",
    "status": "ACTIVE",
    "createdAt": "2023-01-01T10:00:00",
    "updatedAt": "2023-01-01T10:00:00"
}
```

#### 3.2 Get All Policies
**GET** `/api/policies`

**Purpose**: Get all policies with optional filters

**Access**: ADMIN, AGENT (all), USER (own policies only)

**Headers**:
```
Authorization: Bearer <jwt-token>
```

**Query Parameters** (optional):
- `customerId`: Filter by customer ID
- `agentId`: Filter by agent ID
- `status`: Filter by status (ACTIVE, INACTIVE, EXPIRED, CANCELLED)

**Example**: `/api/policies?customerId=1&status=ACTIVE`

**Success Response (200)**:
```json
[
    {
        "policyId": 1,
        "name": "Life Insurance Premium",
        "premiumAmount": 1500.00,
        "coverageDetails": "Full life coverage up to $100,000",
        "validityPeriod": 12,
        "customerId": 1,
        "agentId": 1,
        "startDate": "2023-01-01",
        "endDate": "2023-12-31",
        "status": "ACTIVE",
        "createdAt": "2023-01-01T10:00:00",
        "updatedAt": "2023-01-01T10:00:00"
    }
]
```

#### 3.3 Get Policy by ID
**GET** `/api/policies/{policyId}`

**Purpose**: Get specific policy details

**Access**: ADMIN, AGENT, USER (if owns the policy)

**Headers**:
```
Authorization: Bearer <jwt-token>
```

**Success Response (200)**:
```json
{
    "policyId": 1,
    "name": "Life Insurance Premium",
    "premiumAmount": 1500.00,
    "coverageDetails": "Full life coverage up to $100,000",
    "validityPeriod": 12,
    "customerId": 1,
    "agentId": 1,
    "startDate": "2023-01-01",
    "endDate": "2023-12-31",
    "status": "ACTIVE",
    "createdAt": "2023-01-01T10:00:00",
    "updatedAt": "2023-01-01T10:00:00"
}
```

#### 3.4 Update Policy
**PUT** `/api/policies/{policyId}`

**Purpose**: Update policy information

**Access**: ADMIN, AGENT

**Headers**:
```
Authorization: Bearer <jwt-token>
Content-Type: application/json
```

**Request Body**:
```json
{
    "name": "Updated Life Insurance",
    "premiumAmount": 1600.00,
    "coverageDetails": "Enhanced coverage up to $120,000",
    "validityPeriod": 24,
    "customerId": 1,
    "agentId": 1,
    "startDate": "2023-01-01"
}
```

#### 3.5 Cancel Policy
**POST** `/api/policies/{policyId}/cancel`

**Purpose**: Cancel a policy

**Access**: ADMIN, AGENT

**Headers**:
```
Authorization: Bearer <jwt-token>
```

**Success Response (200)**:
```json
{
    "policyId": 1,
    "status": "CANCELLED",
    "message": "Policy cancelled successfully"
}
```

#### 3.6 Get Expiring Policies
**GET** `/api/policies/expiring`

**Purpose**: Get policies expiring within 30 days

**Access**: ADMIN, AGENT

**Headers**:
```
Authorization: Bearer <jwt-token>
```

**Success Response (200)**:
```json
[
    {
        "policyId": 1,
        "name": "Life Insurance Premium",
        "endDate": "2023-12-31",
        "customerId": 1,
        "daysToExpiry": 15
    }
]
```

#### 3.7 Delete Policy
**DELETE** `/api/policies/{policyId}`

**Purpose**: Delete policy (ADMIN only)

**Access**: ADMIN only

**Headers**:
```
Authorization: Bearer <jwt-token>
```

**Success Response (204)**:
No content

---

## 4. Claim Service

### Base Path: `/api/claims`

#### 4.1 File Claim
**POST** `/api/claims`

**Purpose**: File a new insurance claim

**Access**: USER (own policies), AGENT, ADMIN

**Headers**:
```
Authorization: Bearer <jwt-token>
Content-Type: application/json
```

**Request Body**:
```json
{
    "policyId": 1,
    "customerId": 1,
    "claimAmount": 5000.00,
    "description": "Medical expenses for surgery"
}
```

**Success Response (201)**:
```json
{
    "claimId": 1,
    "policyId": 1,
    "customerId": 1,
    "claimAmount": 5000.00,
    "description": "Medical expenses for surgery",
    "status": "FILED",
    "agentId": null,
    "rejectionReason": null,
    "filedAt": "2023-01-01T10:00:00",
    "processedAt": null,
    "createdAt": "2023-01-01T10:00:00",
    "updatedAt": "2023-01-01T10:00:00"
}
```

#### 4.2 Get All Claims
**GET** `/api/claims`

**Purpose**: Get claims with optional filters

**Access**: ADMIN, AGENT (all), USER (own claims only)

**Headers**:
```
Authorization: Bearer <jwt-token>
```

**Query Parameters** (optional):
- `customerId`: Filter by customer ID
- `policyId`: Filter by policy ID
- `agentId`: Filter by agent ID
- `status`: Filter by status (FILED, UNDER_REVIEW, APPROVED, REJECTED)

**Example**: `/api/claims?customerId=1&status=FILED`

**Success Response (200)**:
```json
[
    {
        "claimId": 1,
        "policyId": 1,
        "customerId": 1,
        "claimAmount": 5000.00,
        "description": "Medical expenses for surgery",
        "status": "FILED",
        "agentId": null,
        "rejectionReason": null,
        "filedAt": "2023-01-01T10:00:00",
        "processedAt": null,
        "createdAt": "2023-01-01T10:00:00",
        "updatedAt": "2023-01-01T10:00:00"
    }
]
```

#### 4.3 Get Claim by ID
**GET** `/api/claims/{claimId}`

**Purpose**: Get specific claim details

**Access**: ADMIN, AGENT, USER (if owns the claim)

**Headers**:
```
Authorization: Bearer <jwt-token>
```

**Success Response (200)**:
```json
{
    "claimId": 1,
    "policyId": 1,
    "customerId": 1,
    "claimAmount": 5000.00,
    "description": "Medical expenses for surgery",
    "status": "FILED",
    "agentId": null,
    "rejectionReason": null,
    "filedAt": "2023-01-01T10:00:00",
    "processedAt": null,
    "createdAt": "2023-01-01T10:00:00",
    "updatedAt": "2023-01-01T10:00:00"
}
```

#### 4.4 Process Claim
**POST** `/api/claims/{claimId}/process`

**Purpose**: Approve or reject a claim

**Access**: ADMIN, AGENT

**Headers**:
```
Authorization: Bearer <jwt-token>
Content-Type: application/json
```

**Request Body (Approve)**:
```json
{
    "status": "APPROVED"
}
```

**Request Body (Reject)**:
```json
{
    "status": "REJECTED",
    "rejectionReason": "Insufficient documentation provided"
}
```

**Success Response (200)**:
```json
{
    "claimId": 1,
    "policyId": 1,
    "customerId": 1,
    "claimAmount": 5000.00,
    "description": "Medical expenses for surgery",
    "status": "APPROVED",
    "agentId": 1,
    "rejectionReason": null,
    "filedAt": "2023-01-01T10:00:00",
    "processedAt": "2023-01-01T15:00:00",
    "createdAt": "2023-01-01T10:00:00",
    "updatedAt": "2023-01-01T15:00:00"
}
```

#### 4.5 Delete Claim
**DELETE** `/api/claims/{claimId}`

**Purpose**: Delete claim (ADMIN only)

**Access**: ADMIN only

**Headers**:
```
Authorization: Bearer <jwt-token>
```

**Success Response (204)**:
No content

---

## 5. Agent Service

### Base Path: `/api/agents`

#### 5.1 Create Agent Profile
**POST** `/api/agents`

**Purpose**: Create agent profile (ADMIN only)

**Access**: ADMIN only

**Headers**:
```
Authorization: Bearer <jwt-token>
Content-Type: application/json
```

**Request Body**:
```json
{
    "name": "Jane Smith",
    "email": "jane.smith@insurance.com",
    "phone": "+1234567890",
    "address": "456 Agent St, City, State 12345",
    "licenseNumber": "LIC123456",
    "specialization": "Life Insurance",
    "commissionRate": 0.05
}
```

**Success Response (201)**:
```json
{
    "agentId": 1,
    "name": "Jane Smith",
    "email": "jane.smith@insurance.com",
    "phone": "+1234567890",
    "address": "456 Agent St, City, State 12345",
    "licenseNumber": "LIC123456",
    "specialization": "Life Insurance",
    "commissionRate": 0.05,
    "userId": 2,
    "isActive": true,
    "createdAt": "2023-01-01T10:00:00",
    "updatedAt": "2023-01-01T10:00:00"
}
```

#### 5.2 Get Agent Profile (Own)
**GET** `/api/agents/profile`

**Purpose**: Get current user's agent profile

**Access**: AGENT

**Headers**:
```
Authorization: Bearer <jwt-token>
```

**Success Response (200)**:
```json
{
    "agentId": 1,
    "name": "Jane Smith",
    "email": "jane.smith@insurance.com",
    "phone": "+1234567890",
    "address": "456 Agent St, City, State 12345",
    "licenseNumber": "LIC123456",
    "specialization": "Life Insurance",
    "commissionRate": 0.05,
    "userId": 2,
    "isActive": true,
    "createdAt": "2023-01-01T10:00:00",
    "updatedAt": "2023-01-01T10:00:00"
}
```

#### 5.3 Get All Agents
**GET** `/api/agents`

**Purpose**: Get all agents

**Access**: ADMIN, AGENT

**Headers**:
```
Authorization: Bearer <jwt-token>
```

**Query Parameters** (optional):
- `active`: Filter by active status (true/false)
- `specialization`: Filter by specialization

**Example**: `/api/agents?active=true&specialization=Life Insurance`

**Success Response (200)**:
```json
[
    {
        "agentId": 1,
        "name": "Jane Smith",
        "email": "jane.smith@insurance.com",
        "phone": "+1234567890",
        "address": "456 Agent St, City, State 12345",
        "licenseNumber": "LIC123456",
        "specialization": "Life Insurance",
        "commissionRate": 0.05,
        "userId": 2,
        "isActive": true,
        "createdAt": "2023-01-01T10:00:00",
        "updatedAt": "2023-01-01T10:00:00"
    }
]
```

#### 5.4 Get Agent by ID
**GET** `/api/agents/{agentId}`

**Purpose**: Get specific agent details

**Access**: ADMIN, AGENT

**Headers**:
```
Authorization: Bearer <jwt-token>
```

**Success Response (200)**:
```json
{
    "agentId": 1,
    "name": "Jane Smith",
    "email": "jane.smith@insurance.com",
    "phone": "+1234567890",
    "address": "456 Agent St, City, State 12345",
    "licenseNumber": "LIC123456",
    "specialization": "Life Insurance",
    "commissionRate": 0.05,
    "userId": 2,
    "isActive": true,
    "createdAt": "2023-01-01T10:00:00",
    "updatedAt": "2023-01-01T10:00:00"
}
```

#### 5.5 Update Agent Profile
**PUT** `/api/agents/{agentId}`

**Purpose**: Update agent information

**Access**: ADMIN, AGENT (own profile)

**Headers**:
```
Authorization: Bearer <jwt-token>
Content-Type: application/json
```

**Request Body**:
```json
{
    "name": "Jane Updated",
    "email": "jane.updated@insurance.com",
    "phone": "+1234567899",
    "address": "789 New Agent St, City, State 12345",
    "licenseNumber": "LIC123456",
    "specialization": "Health Insurance",
    "commissionRate": 0.06
}
```

#### 5.6 Activate/Deactivate Agent
**POST** `/api/agents/{agentId}/activate`
**POST** `/api/agents/{agentId}/deactivate`

**Purpose**: Activate or deactivate agent

**Access**: ADMIN only

**Headers**:
```
Authorization: Bearer <jwt-token>
```

**Success Response (200)**:
```json
{
    "agentId": 1,
    "isActive": true,
    "message": "Agent activated successfully"
}
```

#### 5.7 Delete Agent
**DELETE** `/api/agents/{agentId}`

**Purpose**: Delete agent profile (ADMIN only)

**Access**: ADMIN only

**Headers**:
```
Authorization: Bearer <jwt-token>
```

**Success Response (204)**:
No content

---

## 6. Notification Service

### Base Path: `/api/notifications`

#### 6.1 Create Notification
**POST** `/api/notifications`

**Purpose**: Create and send notification

**Access**: ADMIN, AGENT

**Headers**:
```
Authorization: Bearer <jwt-token>
Content-Type: application/json
```

**Request Body**:
```json
{
    "customerId": 1,
    "title": "Policy Renewal Reminder",
    "message": "Your policy is expiring in 30 days. Please renew to continue coverage.",
    "type": "POLICY_RENEWAL",
    "sendEmail": true,
    "sendSms": false
}
```

**Success Response (201)**:
```json
{
    "notificationId": 1,
    "customerId": 1,
    "title": "Policy Renewal Reminder",
    "message": "Your policy is expiring in 30 days. Please renew to continue coverage.",
    "type": "POLICY_RENEWAL",
    "status": "SENT",
    "emailSent": true,
    "smsSent": false,
    "readAt": null,
    "createdAt": "2023-01-01T10:00:00",
    "updatedAt": "2023-01-01T10:00:00"
}
```

#### 6.2 Get Customer Notifications
**GET** `/api/notifications/customer/{customerId}`

**Purpose**: Get all notifications for a customer

**Access**: ADMIN, AGENT, USER (own notifications only)

**Headers**:
```
Authorization: Bearer <jwt-token>
```

**Query Parameters** (optional):
- `status`: Filter by status (PENDING, SENT, FAILED, READ)
- `type`: Filter by type (POLICY_RENEWAL, CLAIM_STATUS_UPDATE, PAYMENT_REMINDER, GENERAL_ALERT, WELCOME_MESSAGE)

**Example**: `/api/notifications/customer/1?status=SENT&type=POLICY_RENEWAL`

**Success Response (200)**:
```json
[
    {
        "notificationId": 1,
        "customerId": 1,
        "title": "Policy Renewal Reminder",
        "message": "Your policy is expiring in 30 days. Please renew to continue coverage.",
        "type": "POLICY_RENEWAL",
        "status": "SENT",
        "emailSent": true,
        "smsSent": false,
        "readAt": null,
        "createdAt": "2023-01-01T10:00:00",
        "updatedAt": "2023-01-01T10:00:00"
    }
]
```

#### 6.3 Get All Notifications
**GET** `/api/notifications`

**Purpose**: Get all notifications (ADMIN/AGENT only)

**Access**: ADMIN, AGENT

**Headers**:
```
Authorization: Bearer <jwt-token>
```

**Query Parameters** (optional):
- `status`: Filter by status
- `type`: Filter by type
- `customerId`: Filter by customer ID

**Success Response (200)**:
```json
[
    {
        "notificationId": 1,
        "customerId": 1,
        "title": "Policy Renewal Reminder",
        "message": "Your policy is expiring in 30 days. Please renew to continue coverage.",
        "type": "POLICY_RENEWAL",
        "status": "SENT",
        "emailSent": true,
        "smsSent": false,
        "readAt": null,
        "createdAt": "2023-01-01T10:00:00",
        "updatedAt": "2023-01-01T10:00:00"
    }
]
```

#### 6.4 Mark Notification as Read
**POST** `/api/notifications/{notificationId}/read`

**Purpose**: Mark notification as read

**Access**: USER (own notifications), ADMIN, AGENT

**Headers**:
```
Authorization: Bearer <jwt-token>
```

**Success Response (200)**:
```json
{
    "notificationId": 1,
    "status": "READ",
    "readAt": "2023-01-01T15:00:00",
    "message": "Notification marked as read"
}
```

#### 6.5 Delete Notification
**DELETE** `/api/notifications/{notificationId}`

**Purpose**: Delete notification

**Access**: ADMIN, USER (own notifications)

**Headers**:
```
Authorization: Bearer <jwt-token>
```

**Success Response (204)**:
No content

---

## 7. Testing Tools Setup

### 7.1 Postman Collection
Import the following environment variables in Postman:
- `baseUrl`: `http://localhost:8080`
- `token`: `{{token}}` (will be set after login)

### 7.2 VS Code REST Client
Use `.http` files with the REST Client extension in VS Code.

### 7.3 cURL Examples

**Login and save token**:
```bash
# Login
curl -X POST "http://localhost:8080/api/auth/login" \
  -H "Content-Type: application/json" \
  -d '{"username": "testuser", "password": "password123"}'

# Use the token from response in subsequent requests
export TOKEN="eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."

# Create customer
curl -X POST "http://localhost:8080/api/customers" \
  -H "Authorization: Bearer $TOKEN" \
  -H "Content-Type: application/json" \
  -d '{"name": "Test User", "email": "test@example.com", "phone": "+1234567890", "address": "123 Test St"}'
```

---

## 8. Common Error Responses

### Authentication Errors
```json
{
    "timestamp": "2023-01-01T10:00:00",
    "status": 401,
    "error": "Unauthorized",
    "message": "JWT token is missing or invalid",
    "path": "/api/customers"
}
```

### Authorization Errors
```json
{
    "timestamp": "2023-01-01T10:00:00",
    "status": 403,
    "error": "Forbidden",
    "message": "Access denied. Insufficient permissions.",
    "path": "/api/customers"
}
```

### Validation Errors
```json
{
    "timestamp": "2023-01-01T10:00:00",
    "status": 400,
    "error": "Bad Request",
    "message": "Validation failed",
    "errors": [
        {
            "field": "email",
            "message": "Email should be valid"
        },
        {
            "field": "phone",
            "message": "Phone number is required"
        }
    ]
}
```

### Not Found Errors
```json
{
    "timestamp": "2023-01-01T10:00:00",
    "status": 404,
    "error": "Not Found",
    "message": "Customer not found with ID: 999",
    "path": "/api/customers/999"
}
```

---

## 9. Complete Testing Workflow

1. **Start all services** in the correct order:
   - Eureka Server
   - Config Server
   - API Gateway
   - Auth Service
   - Business Services (Customer, Policy, Claim, Agent, Notification)

2. **Register users** with different roles:
   - ADMIN user
   - AGENT user  
   - USER user

3. **Test authentication** for each user type

4. **Test role-based access** to ensure proper authorization

5. **Test business workflows**:
   - Create customer → Create policy → File claim → Process claim
   - Create agent → Assign to policy → Process claims
   - Send notifications for various events

6. **Test error scenarios**:
   - Invalid tokens
   - Missing permissions
   - Invalid data
   - Non-existent resources

---

**🎉 Happy Testing! This guide covers all endpoints across all microservices with complete examples and expected responses.** 