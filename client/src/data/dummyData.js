// Dummy data for Insurance Management System


// dummy login data
export const LoginData = [
  {
    "email": "vikram.singh@gmail.com",
    "password": "12345678",
    "role": "user"
  },
  {
    "email": "rajesh.kumar@insurance.in",
    "password": "0987654321",
    "role": "agent"
  },
  {
    "email": "admin@gmail.com",
    "password": "root1234",
    "role": "admin"
  }
];


// customers data
export const customers = [
  {
    "id": 1,
    "customerID": 1,
    "name": "Vikram Singh",
    "email": "vikram.singh@gmail.com",
    "phone": "+91-9876543210",
    "address": "12 MG Road, Connaught Place, New Delhi, Delhi 110001",
    "dateOfBirth": "1990-05-15",
    "joinDate": "2023-01-10",
    "status": "active",
    "policies": ["Life Insurance Premium"]
  },
  {
    "id": 2,
    "customerID": 2,
    "name": "Priya Sharma",
    "email": "priya.sharma@example.com",
    "phone": "+91-9123456789",
    "address": "456 Park Street, Kolkata, West Bengal 700016",
    "dateOfBirth": "1985-09-22",
    "joinDate": "2023-02-15",
    "status": "active",
    "policies": ["Auto Insurance Standard"]
  },
  {
    "id": 3,
    "customerID": 3,
    "name": "Rahul Gupta",
    "email": "rahul.gupta@example.com",
    "phone": "+91-9988776655",
    "address": "78 Residency Road, Bengaluru, Karnataka 560025",
    "dateOfBirth": "1988-03-12",
    "joinDate": "2023-03-20",
    "status": "active",
    "policies": ["Home Insurance Plus"]
  },
  {
    "id": 4,
    "customerID": 4,
    "name": "Sanya Mehta",
    "email": "sanya.mehta@example.com",
    "phone": "+91-9900112233",
    "address": "21 Anna Salai, Chennai, Tamil Nadu 600002",
    "dateOfBirth": "1992-07-08",
    "joinDate": "2023-04-05",
    "status": "active",
    "policies": ["Health Insurance Family"]
  },
  {
    "id": 5,
    "customerID": 5,
    "name": "Arjun Reddy",
    "email": "arjun.reddy@example.com",
    "phone": "+91-9876123450",
    "address": "95 Banjara Hills, Hyderabad, Telangana 500034",
    "dateOfBirth": "1991-11-30",
    "joinDate": "2023-05-12",
    "status": "active",
    "policies": ["Travel Insurance Annual"]
  }
];


// policies data
export const policies = [
  {
    id: 1,
    policyID: 1,
    name: "Life Insurance Premium",
    type: "Life",
    premiumAmount: 25000,
    coverageAmount: 500000,
    coverageDetails: "Life coverage up to ₹5,00,000",
    validityPeriod: "2024-01-01 to 2025-01-01",
    customerID: 1,
    agentID: 1,
    status: "Active",
    description: "Comprehensive life insurance with family benefits",
    terms: "Annual premium payment, no medical examination required"
  },
  {
    id: 2,
    policyID: 2,
    name: "Auto Insurance Standard",
    type: "Auto",
    premiumAmount: 12000,
    coverageAmount: 200000,
    coverageDetails: "Comprehensive auto coverage",
    validityPeriod: "2024-02-15 to 2025-02-15",
    customerID: 2,
    agentID: 2,
    status: "Active",
    description: "Full vehicle protection including third-party coverage",
    terms: "Annual premium, covers vehicle damage and theft"
  },
  {
    id: 3,
    policyID: 3,
    name: "Home Insurance Plus",
    type: "Home",
    premiumAmount: 18000,
    coverageAmount: 750000,
    coverageDetails: "Home and property coverage up to ₹7,50,000",
    validityPeriod: "2024-03-01 to 2025-03-01",
    customerID: 3,
    agentID: 1,
    status: "Active",
    description: "Complete home protection against natural disasters",
    terms: "Annual premium, covers structure and contents"
  },
  {
    id: 4,
    policyID: 4,
    name: "Health Insurance Family",
    type: "Health",
    premiumAmount: 32000,
    coverageAmount: 300000,
    coverageDetails: "Family health coverage with dental",
    validityPeriod: "2024-01-15 to 2025-01-15",
    customerID: 4,
    agentID: 3,
    status: "Active",
    description: "Family health plan covering 4 members",
    terms: "Annual premium, includes preventive care"
  },
  {
    id: 5,
    policyID: 5,
    name: "Travel Insurance Annual",
    type: "Auto",
    premiumAmount: 4500,
    coverageAmount: 100000,
    coverageDetails: "Worldwide travel coverage",
    validityPeriod: "2024-04-01 to 2025-04-01",
    customerID: 5,
    agentID: 2,
    status: "Active",
    description: "International travel protection",
    terms: "Annual premium, covers medical emergencies abroad"
  }
];

// claims data

export const claims = [
  {
    claimID: 1,
    policyID: 2,
    customerID: 2,
    claimAmount: 55000,
    claimDate: "2024-11-15",
    status: "Under Review",
    description: "Vehicle accident damage repair",
    dateSubmitted: "2024-11-15",
    agentID: 2
  },
  {
    claimID: 2,
    policyID: 3,
    customerID: 3,
    claimAmount: 120000,
    claimDate: "2024-10-20",
    status: "Approved",
    description: "Water damage to basement",
    dateSubmitted: "2024-10-20",
    agentID: 1
  },
  {
    claimID: 3,
    policyID: 4,
    customerID: 4,
    claimAmount: 8500,
    claimDate: "2024-12-01",
    status: "Submitted",
    description: "Emergency dental procedure",
    dateSubmitted: "2024-12-01",
    agentID: 3
  },
  {
    claimID: 4,
    policyID: 1,
    customerID: 1,
    claimAmount: 0,
    claimDate: "2024-11-01",
    status: "Rejected",
    description: "Pre-existing condition claim",
    dateSubmitted: "2024-11-01",
    agentID: 1
  },
  {
    claimID: 5,
    policyID: 5,
    customerID: 5,
    claimAmount: 22000,
    claimDate: "2024-11-25",
    status: "Approved",
    description: "Trip cancellation due to illness",
    dateSubmitted: "2024-11-25",
    agentID: 2
  },
  {
    claimID: 6,
    policyID: 1,
    customerID: 1,
    claimAmount: 15000,
    claimDate: "2024-12-10",
    status: "Under Review",
    description: "Medical emergency treatment",
    dateSubmitted: "2024-12-10",
    agentID: 1
  }
];



// agents data

export const agents = [
  {
    "id": 1,
    "agentID": 1,
    "name": "Rajesh Kumar",
    "email": "rajesh.kumar@insurance.in",
    "phone": "+91-9999888777",
    "address": "101 Business Center, Mumbai, Maharashtra 400001",
    "specialization": "Life & Home Insurance",
    "experience": 8,
    "status": "Active",
    "assignedPolicies": [1, 3]
  },
  {
    "id": 2,
    "agentID": 2,
    "name": "Sneha Patel",
    "email": "sneha.patel@insurance.in",
    "phone": "+91-9888777666",
    "address": "45 Commercial Street, Pune, Maharashtra 411001",
    "specialization": "Auto & Travel Insurance",
    "experience": 5,
    "status": "Active",
    "assignedPolicies": [2, 5]
  },
  {
    "id": 3,
    "agentID": 3,
    "name": "Amit Verma",
    "email": "amit.verma@insurance.in",
    "phone": "+91-9777666555",
    "address": "78 Medical District, Delhi, Delhi 110005",
    "specialization": "Health Insurance",
    "experience": 12,
    "status": "Active",
    "assignedPolicies": [4]
  }
];



// notifications data according to the user
export const notifications = [
  // Customer Notifications
  {
    notificationID: 1,
    targetRole: "user",
    targetID: 1, // customerID
    type: "Policy Renewal",
    category: "warning",
    title: "Policy Renewal Due",
    message: "Your Life Insurance Premium policy is due for renewal in 30 days.",
    date: "2024-12-01",
    read: false,
    priority: "Medium"
  },
  {
    notificationID: 2,
    targetRole: "user",
    targetID: 2,
    type: "Claim Update",
    category: "info",
    title: "Claim Status Update",
    message: "Your auto insurance claim #1 is currently under review.",
    date: "2024-11-20",
    read: true,
    priority: "High"
  },
  {
    notificationID: 3,
    targetRole: "user",
    targetID: 3,
    type: "Claim Approved",
    category: "success",
    title: "Claim Approved",
    message: "Your home insurance claim #2 has been approved for ₹1,20,000.",
    date: "2024-11-18",
    read: false,
    priority: "High"
  },
  {
    notificationID: 4,
    targetRole: "user",
    targetID: 4,
    type: "Payment Due",
    category: "warning",
    title: "Premium Payment Due",
    message: "Your Health Insurance Family premium payment is due in 5 days.",
    date: "2024-12-05",
    read: false,
    priority: "High"
  },
  {
    notificationID: 5,
    targetRole: "user",
    targetID: 5,
    type: "Welcome",
    category: "success",
    title: "Welcome Message",
    message: "Welcome to our insurance family! Your Travel Insurance Annual policy is now active.",
    date: "2024-11-30",
    read: true,
    priority: "Low"
  },

  // Agent Notifications
  {
    notificationID: 6,
    targetRole: "agent",
    targetID: 1, // agentID
    type: "New Assignment",
    category: "info",
    title: "New Policy Assignment",
    message: "You have been assigned a new Life Insurance Premium policy for customer Vikram Singh.",
    date: "2024-12-01",
    read: false,
    priority: "Medium"
  },
  {
    notificationID: 7,
    targetRole: "agent",
    targetID: 1,
    type: "Claim Review",
    category: "warning",
    title: "Claim Requires Attention",
    message: "Claim #6 for your assigned policy needs review. Customer: Vikram Singh, Amount: ₹15,000.",
    date: "2024-12-10",
    read: false,
    priority: "High"
  },
  {
    notificationID: 8,
    targetRole: "agent",
    targetID: 2,
    type: "Customer Contact",
    category: "info",
    title: "Customer Inquiry",
    message: "Priya Sharma has requested a consultation about her Auto Insurance Standard policy.",
    date: "2024-11-25",
    read: true,
    priority: "Medium"
  },
  {
    notificationID: 9,
    targetRole: "agent",
    targetID: 2,
    type: "Target Achievement",
    category: "success",
    title: "Monthly Target Met",
    message: "Congratulations! You've achieved 105% of your monthly sales target.",
    date: "2024-11-30",
    read: false,
    priority: "Low"
  },
  {
    notificationID: 10,
    targetRole: "agent",
    targetID: 3,
    type: "Training Reminder",
    category: "info",
    title: "Training Session",
    message: "Mandatory health insurance product training scheduled for December 15th at 2:00 PM.",
    date: "2024-12-08",
    read: false,
    priority: "Medium"
  },

  // Admin Notifications
  {
    notificationID: 11,
    targetRole: "admin",
    targetID: null,
    type: "System Alert",
    category: "warning",
    title: "High Claim Volume",
    message: "15 new claims submitted today. Current pending claims: 23. Consider reviewing processing capacity.",
    date: "2024-12-10",
    read: false,
    priority: "High"
  },
  {
    notificationID: 12,
    targetRole: "admin",
    targetID: null,
    type: "Policy Approval",
    category: "info",
    title: "Policies Pending Approval",
    message: "3 new insurance policies require admin approval before activation.",
    date: "2024-12-09",
    read: true,
    priority: "Medium"
  },
  {
    notificationID: 13,
    targetRole: "admin",
    targetID: null,
    type: "Agent Performance",
    category: "success",
    title: "Agent Performance Report",
    message: "Monthly performance report ready. Agent Sneha Patel exceeded targets by 15%.",
    date: "2024-12-01",
    read: false,
    priority: "Low"
  },
  {
    notificationID: 14,
    targetRole: "admin",
    targetID: null,
    type: "Financial Alert",
    category: "warning",
    title: "Large Claim Submitted",
    message: "High-value claim of ₹5,50,000 submitted for Policy #3. Requires immediate review.",
    date: "2024-12-08",
    read: false,
    priority: "High"
  },
  {
    notificationID: 15,
    targetRole: "admin",
    targetID: null,
    type: "System Maintenance",
    category: "info",
    title: "Scheduled Maintenance",
    message: "System maintenance scheduled for December 15th, 11:00 PM - 3:00 AM. Please inform agents and customers.",
    date: "2024-12-05",
    read: true,
    priority: "Medium"
  },
  {
    notificationID: 16,
    targetRole: "admin",
    targetID: null,
    type: "Compliance Update",
    category: "warning",
    title: "Regulatory Compliance",
    message: "New IRDAI guidelines effective January 1st, 2025. Update policies and procedures required.",
    date: "2024-12-03",
    read: false,
    priority: "High"
  }
];

// Helper functions
export const getCustomerById = (id) => customers.find(customer => customer.customerID === id);
export const getPolicyById = (id) => policies.find(policy => policy.policyID === id);
export const getClaimById = (id) => claims.find(claim => claim.claimID === id);
export const getAgentById = (id) => agents.find(agent => agent.agentID === id);

export const getPoliciesByCustomer = (customerId) => 
  policies.filter(policy => policy.customerID === customerId);

export const getClaimsByCustomer = (customerId) => 
  claims.filter(claim => claim.customerID === customerId);

export const getPoliciesByAgent = (agentId) => 
  policies.filter(policy => policy.agentID === agentId);

export const getNotificationsByCustomer = (customerId) => 
  notifications.filter(notification => notification.targetRole === 'user' && notification.targetID === customerId);

export const getNotificationsByAgent = (agentId) => 
  notifications.filter(notification => notification.targetRole === 'agent' && notification.targetID === agentId);

export const getNotificationsByAdmin = () => 
  notifications.filter(notification => notification.targetRole === 'admin');

export const getNotificationsByRole = (role, userId = null) => {
  switch (role) {
    case 'user':
      return notifications.filter(notification => notification.targetRole === 'user' && notification.targetID === userId);
    case 'agent':
      return notifications.filter(notification => notification.targetRole === 'agent' && notification.targetID === userId);
    case 'admin':
      return notifications.filter(notification => notification.targetRole === 'admin');
    default:
      return [];
  }
}; 