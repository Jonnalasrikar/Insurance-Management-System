# 🧪 **Complete API Testing Workflow Guide**

## **Overview**
This guide provides a step-by-step workflow for testing all microservices in the Insurance Management System. Follow this sequence to ensure comprehensive testing coverage.

---

## **📋 Prerequisites**

### **1. Services Running**
Ensure all services are started in this order:
```bash
1. Eureka Server (port 8761)
2. Config Server (port 8888)
3. API Gateway (port 8080)
4. Auth Service (port 8081)
5. Customer Service (port 8082)
6. Policy Service (port 8083)
7. Claim Service (port 8084)
8. Agent Service (port 8085)
9. Notification Service (port 8086)
```

### **2. Database Setup**
Ensure MySQL databases are created for each service:
- `insurance_auth`
- `insurance_customer`
- `insurance_policy`
- `insurance_claim`
- `insurance_agent`
- `insurance_notification`

### **3. Testing Tools**
- **Postman** or **VS Code REST Client** or **cURL**
- **JWT Token Storage** (temporary storage for tokens)

---

## **🔄 Complete Testing Workflow**

### **Phase 1: Authentication & User Setup**

#### **Step 1: Test Authentication Service**
Use file: `auth-service-tests.http`

1. **Register Test Users**:
   ```http
   POST /api/auth/register
   - USER role: john_user
   - AGENT role: jane_agent  
   - ADMIN role: admin_user
   ```

2. **Login All Users**:
   ```http
   POST /api/auth/login
   - Save JWT tokens for each user
   - Update token variables in all test files
   ```

3. **Test Error Scenarios**:
   - Duplicate registrations
   - Invalid credentials
   - Validation errors

**Expected Results**: 3 JWT tokens (USER, AGENT, ADMIN)

---

### **Phase 2: Core Entity Management**

#### **Step 2: Test Customer Service**
Use file: `customer-service-tests.http`

1. **Create Customer Profiles**:
   ```http
   POST /api/customers (USER token)
   POST /api/customers (AGENT token) 
   POST /api/customers (ADMIN token)
   ```

2. **Test Role-Based Access**:
   ```http
   GET /api/customers/profile (USER - own profile)
   GET /api/customers (AGENT - all customers)
   GET /api/customers (ADMIN - all customers)
   ```

3. **Test Authorization Failures**:
   ```http
   GET /api/customers (USER token) → Should fail 403
   DELETE /api/customers/1 (USER token) → Should fail 403
   ```

**Expected Results**: Customer profiles created for testing other services

#### **Step 3: Test Agent Service**
Use file: `agent-service-tests.http`

1. **Create Agent Profiles** (ADMIN only):
   ```http
   POST /api/agents (ADMIN token)
   - Life Insurance Agent
   - Health Insurance Agent
   - Auto Insurance Agent
   ```

2. **Test Agent Access**:
   ```http
   GET /api/agents/profile (AGENT token)
   GET /api/agents (AGENT token)
   PUT /api/agents/1 (AGENT token - own profile)
   ```

3. **Test Admin Operations**:
   ```http
   POST /api/agents/1/activate (ADMIN token)
   POST /api/agents/1/deactivate (ADMIN token)
   DELETE /api/agents/1 (ADMIN token)
   ```

**Expected Results**: Agent profiles available for policy/claim assignments

---

### **Phase 3: Business Operations**

#### **Step 4: Test Policy Service**
Use file: `policy-service-tests.http`

1. **Create Policies** (ADMIN/AGENT):
   ```http
   POST /api/policies (AGENT token)
   - Life Insurance Policy
   - Health Insurance Policy  
   - Auto Insurance Policy
   ```

2. **Test Policy Retrieval**:
   ```http
   GET /api/policies (USER token - own policies)
   GET /api/policies (AGENT token - all policies)
   GET /api/policies?customerId=1 (AGENT token)
   ```

3. **Test Policy Management**:
   ```http
   PUT /api/policies/1 (AGENT token)
   POST /api/policies/1/cancel (AGENT token)
   GET /api/policies/expiring (AGENT token)
   ```

**Expected Results**: Active policies available for claims

#### **Step 5: Test Claim Service**
Use file: `claim-service-tests.http`

1. **File Claims**:
   ```http
   POST /api/claims (USER token - own claims)
   POST /api/claims (AGENT token - for customers)
   POST /api/claims (ADMIN token)
   ```

2. **Test Claim Processing**:
   ```http
   POST /api/claims/1/process (AGENT token)
   - Set to UNDER_REVIEW
   - Approve claim
   - Reject claim with reason
   ```

3. **Test Claim Retrieval**:
   ```http
   GET /api/claims (USER token - own claims)
   GET /api/claims?status=FILED (AGENT token)
   GET /api/claims?customerId=1 (ADMIN token)
   ```

**Expected Results**: Claims processed through full lifecycle

---

### **Phase 4: Communication & Notifications**

#### **Step 6: Test Notification Service**
Use file: `notification-service-tests.http`

1. **Create Notifications**:
   ```http
   POST /api/notifications (AGENT token)
   - Policy renewal reminders
   - Claim status updates
   - Payment reminders
   ```

2. **Test Notification Delivery**:
   ```http
   POST /api/notifications (email + SMS)
   POST /api/notifications (email only)
   POST /api/notifications (SMS only)
   ```

3. **Test Notification Management**:
   ```http
   GET /api/notifications/customer/1 (USER token)
   POST /api/notifications/1/read (USER token)
   DELETE /api/notifications/1 (ADMIN token)
   ```

**Expected Results**: Notifications sent and managed properly

---

## **🧪 Testing Scenarios by Role**

### **USER Role Testing**
```
✅ Register and login
✅ Create own customer profile
✅ View own customer profile
✅ Update own customer profile
✅ View own policies
✅ File claims on own policies
✅ View own claims
✅ View own notifications
✅ Mark own notifications as read

❌ Access other customers' data
❌ Create policies
❌ Process claims
❌ Create agents
❌ Create notifications
❌ Delete any data
```

### **AGENT Role Testing**
```
✅ All USER capabilities
✅ View all customers
✅ View specific customer details
✅ Update customer profiles
✅ View own agent profile
✅ Update own agent profile
✅ Create policies
✅ Update policies
✅ Cancel policies
✅ View all policies
✅ File claims for customers
✅ Process claims (approve/reject)
✅ View all claims
✅ Create notifications
✅ View all notifications

❌ Delete customers
❌ Delete policies
❌ Delete claims
❌ Create other agents
❌ Delete agents
❌ Delete notifications
```

### **ADMIN Role Testing**
```
✅ All AGENT capabilities
✅ Delete customers
✅ Delete policies
✅ Delete claims
✅ Create agents
✅ Update any agent profile
✅ Activate/deactivate agents
✅ Delete agents
✅ Delete notifications
✅ System-wide operations
```

---

## **🔍 Validation Testing Checklist**

### **Input Validation**
- [ ] Empty required fields
- [ ] Invalid email formats
- [ ] Negative amounts
- [ ] Invalid dates
- [ ] Extremely long inputs
- [ ] SQL injection attempts
- [ ] XSS attempts

### **Authentication Testing**
- [ ] Missing JWT tokens
- [ ] Invalid JWT tokens
- [ ] Expired JWT tokens
- [ ] Malformed JWT tokens

### **Authorization Testing**
- [ ] Cross-role access attempts
- [ ] Resource ownership validation
- [ ] Admin-only operation access

### **Error Handling**
- [ ] Non-existent resource access
- [ ] Duplicate resource creation
- [ ] Invalid status transitions
- [ ] Database constraint violations

---

## **📊 Expected Test Results Summary**

### **Success Scenarios (Expected 200/201)**
```
Auth Service:
- User registration: 201
- User login: 200

Customer Service:
- Create customer: 201
- Get own profile: 200
- Update profile: 200

Agent Service:
- Create agent (ADMIN): 201
- Get agent profile: 200
- Update own profile: 200

Policy Service:
- Create policy (AGENT/ADMIN): 201
- Get policies: 200
- Update policy: 200

Claim Service:
- File claim: 201
- Process claim: 200
- Get claims: 200

Notification Service:
- Create notification: 201
- Get notifications: 200
- Mark as read: 200
```

### **Error Scenarios (Expected 4xx/5xx)**
```
Authentication Errors: 401
- Missing token
- Invalid token
- Expired token

Authorization Errors: 403
- Insufficient permissions
- Cross-user access
- Admin-only operations

Validation Errors: 400
- Missing required fields
- Invalid format
- Business rule violations

Not Found Errors: 404
- Non-existent resources
- Invalid IDs

Conflict Errors: 409
- Duplicate emails
- Duplicate license numbers
```

---

## **🚀 Performance & Load Testing**

### **Basic Performance Tests**
1. **Response Time Testing**:
   - All API calls should respond < 2 seconds
   - Database queries should complete < 1 second

2. **Concurrent User Testing**:
   - Test with 10 concurrent users
   - Test with different roles simultaneously

3. **Data Volume Testing**:
   - Create 100+ customers
   - Create 100+ policies
   - File 100+ claims

---

## **📝 Test Execution Checklist**

### **Pre-Testing**
- [ ] All services running
- [ ] Databases accessible
- [ ] Test data cleared
- [ ] JWT tokens refreshed

### **During Testing**
- [ ] Follow test sequence
- [ ] Document actual vs expected results
- [ ] Capture error screenshots
- [ ] Note performance issues

### **Post-Testing**
- [ ] Verify data consistency
- [ ] Check application logs
- [ ] Document bugs found
- [ ] Clean up test data

---

## **🔧 Troubleshooting Common Issues**

### **Service Connectivity**
```bash
# Check if services are running
curl http://localhost:8761 # Eureka
curl http://localhost:8080 # Gateway

# Check service registration
curl http://localhost:8761/eureka/apps
```

### **Database Issues**
```sql
-- Check if databases exist
SHOW DATABASES LIKE 'insurance_%';

-- Check table creation
USE insurance_auth;
SHOW TABLES;
```

### **JWT Token Issues**
```bash
# Decode JWT token (online: jwt.io)
# Check expiration
# Verify signature
```

---

## **🎯 Success Criteria**

The testing is successful when:

1. ✅ **All authentication flows work correctly**
2. ✅ **Role-based access control is enforced**
3. ✅ **All CRUD operations function properly**
4. ✅ **Business workflows complete end-to-end**
5. ✅ **Error handling is appropriate**
6. ✅ **Data validation prevents invalid inputs**
7. ✅ **Notification system delivers messages**
8. ✅ **Performance meets requirements**

---

## **📋 Test Report Template**

```
INSURANCE MANAGEMENT SYSTEM - TEST EXECUTION REPORT

Test Date: _____________
Tester: _______________
Environment: Local Development

SUMMARY:
- Total Test Cases: ___
- Passed: ___
- Failed: ___
- Skipped: ___

DETAILED RESULTS:
Service | Test Cases | Passed | Failed | Notes
--------|------------|--------|--------|-------
Auth    |            |        |        |
Customer|            |        |        |
Agent   |            |        |        |
Policy  |            |        |        |
Claim   |            |        |        |
Notify  |            |        |        |

ISSUES FOUND:
1. 
2. 
3. 

RECOMMENDATIONS:
1. 
2. 
3. 
```

---

**🎉 READY FOR COMPREHENSIVE TESTING!**

Follow this workflow systematically to ensure complete coverage of all Insurance Management System APIs. Each phase builds upon the previous one, creating a complete test scenario that validates the entire system functionality. 