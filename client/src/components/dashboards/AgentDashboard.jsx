import { useState } from 'react';
import { Users, FileText, IndianRupee, TrendingUp, Eye, Phone, Mail, Calendar, CheckCircle } from 'lucide-react';
import { claims, getAgentById, getPoliciesByAgent, getCustomerById } from '../../data/dummyData';

const AgentDashboard = ({ currentUser }) => {
  // For demo purposes, use agent with ID 1. In real app, this would come from authentication
  const agentId = currentUser?.agentId || 1;
  const agent = getAgentById(agentId);
  const agentPolicies = getPoliciesByAgent(agentId);
  
  const [showCustomerModal, setShowCustomerModal] = useState(false);
  const [showPolicyModal, setShowPolicyModal] = useState(false);
  const [selectedCustomer, setSelectedCustomer] = useState(null);
  const [selectedPolicy, setSelectedPolicy] = useState(null);

  // Get customers associated with this agent's policies
  const agentCustomers = agentPolicies.map(policy => {
    const customer = getCustomerById(policy.customerID);
    return { ...customer, policy };
  }).filter(customer => customer.customerID);

  // Get claims for agent's policies
  const agentClaims = claims.filter(claim => 
    agentPolicies.some(policy => policy.policyID === claim.policyID)
  );

  // Calculate statistics
  const totalPremiums = agentPolicies.reduce((sum, policy) => sum + policy.premiumAmount, 0);
  const totalCustomers = agentCustomers.length;
  const pendingClaims = agentClaims.filter(claim => claim.status === 'Filed' || claim.status === 'Under Review').length;
  const activePolicies = agentPolicies.filter(policy => policy.status === 'Active').length;
  const totalCommission = totalPremiums * 0.15; // Assuming 15% commission

  const handleViewCustomer = (customer) => {
    setSelectedCustomer(customer);
    setShowCustomerModal(true);
  };

  const handleViewPolicy = (policy) => {
    setSelectedPolicy(policy);
    setShowPolicyModal(true);
  };

  // Add safety check for agent
  if (!agent) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="text-center">
          <h2 className="text-xl font-semibold text-gray-900">Agent not found</h2>
          <p className="text-gray-600 mt-2">Unable to load agent dashboard</p>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="bg-gradient-to-r from-green-600 to-teal-600 rounded-lg p-6 text-white">
        <h1 className="text-3xl font-bold">Welcome, {agent.name}!</h1>
        <p className="text-green-100 mt-2">Manage your clients and track your performance</p>
        <div className="mt-4 flex items-center space-x-6 text-sm">
          <span>📧 {agent.email}</span>
          <span>📞 {agent.phone}</span>
          <span>🏢 {agent.address}</span>
        </div>
      </div>

      {/* Statistics Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="bg-white p-6 rounded-lg shadow-sm">
          <div className="flex items-center">
            <div className="p-2 bg-blue-100 rounded-lg">
              <Users className="h-6 w-6 text-blue-600" />
            </div>
            <div className="ml-4">
              <p className="text-2xl font-bold text-gray-900">{totalCustomers}</p>
              <p className="text-gray-600 text-sm">Active Clients</p>
            </div>
          </div>
        </div>

        <div className="bg-white p-6 rounded-lg shadow-sm">
          <div className="flex items-center">
            <div className="p-2 bg-green-100 rounded-lg">
              <FileText className="h-6 w-6 text-green-600" />
            </div>
            <div className="ml-4">
              <p className="text-2xl font-bold text-gray-900">{activePolicies}</p>
              <p className="text-gray-600 text-sm">Active Policies</p>
            </div>
          </div>
        </div>

        <div className="bg-white p-6 rounded-lg shadow-sm">
          <div className="flex items-center">
            <div className="p-2 bg-yellow-100 rounded-lg">
              <IndianRupee className="h-6 w-6 text-yellow-600" />
            </div>
            <div className="ml-4">
              <p className="text-2xl font-bold text-gray-900">₹{totalCommission.toLocaleString()}</p>
              <p className="text-gray-600 text-sm">Est. Commission</p>
            </div>
          </div>
        </div>

        <div className="bg-white p-6 rounded-lg shadow-sm">
          <div className="flex items-center">
            <div className="p-2 bg-purple-100 rounded-lg">
              <TrendingUp className="h-6 w-6 text-purple-600" />
            </div>
            <div className="ml-4">
              <p className="text-2xl font-bold text-gray-900">{pendingClaims}</p>
              <p className="text-gray-600 text-sm">Pending Claims</p>
            </div>
          </div>
        </div>
      </div>

      {/* Agent Performance */}
      <div className="bg-white p-6 rounded-lg shadow-sm">
        <h2 className="text-xl font-semibold text-gray-900 mb-4">Agent Performance</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="p-4 bg-blue-50 rounded-lg">
            <div className="flex space-x-3">
              <CheckCircle className="h-8 w-8 text-blue-600" />
              <div>
                <p className="text-sm text-gray-600">Specialization</p>
                <p className="font-semibold text-gray-900">{agent.specialization}</p>
              </div>
            </div>
          </div>
          <div className="p-4 bg-green-50 rounded-lg">
            <div className="flex space-x-3">
              <Calendar className="h-8 w-8 text-green-600" />
              <div>
                <p className="text-sm text-gray-600">Experience</p>
                <p className="font-semibold text-gray-900">{agent.experience} years</p>
              </div>
            </div>
          </div>
          <div className="p-4 bg-purple-50 rounded-lg">
            <div className="flex space-x-8">
              <IndianRupee className="h-8 w-8 text-purple-600" />
              <div>
                <p className="text-sm text-gray-600">Total Premiums</p>
                <p className="font-semibold text-gray-900">₹{totalPremiums.toLocaleString()}</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Recent Customers */}
      <div className="bg-white p-6 rounded-lg shadow-sm">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-xl font-semibold text-gray-900">My Clients</h2>
          <span className="text-sm text-gray-500">{agentCustomers.length} total</span>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {agentCustomers.slice(0, 6).map((customer) => (
            <div key={customer.customerID} className="p-4 border border-gray-200 rounded-lg hover:shadow-md transition-shadow">
              <div className="flex items-center justify-between mb-2">
                <h3 className="font-semibold text-gray-900">{customer.name}</h3>
                <button
                  onClick={() => handleViewCustomer(customer)}
                  className="text-blue-600 hover:text-blue-900"
                >
                  <Eye size={16} />
                </button>
              </div>
              <div className="space-y-1 text-sm text-gray-600">
                <div className="flex items-center">
                  <Mail size={12} className="mr-2" />
                  <span>{customer.email}</span>
                </div>
                <div className="flex items-center">
                  <Phone size={12} className="mr-2" />
                  <span>{customer.phone}</span>
                </div>
                <div className="flex items-center">
                  <FileText size={12} className="mr-2" />
                  <span>{customer.policy?.type} Policy</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Recent Policies */}
      <div className="bg-white p-6 rounded-lg shadow-sm">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-xl font-semibold text-gray-900">My Policies</h2>
          <span className="text-sm text-gray-500">{agentPolicies.length} total</span>
        </div>
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-gray-200 border border-gray-200 ">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Policy</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Customer</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Premium</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Status</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Action</th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {agentPolicies.slice(0, 5).map((policy) => {
                const customer = getCustomerById(policy.customerID);
                return (
                  <tr key={policy.policyID}>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div>
                        <div className="text-sm font-medium text-gray-900">{policy.name}</div>
                        <div className="text-sm text-gray-500">{policy.type}</div>
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                      {customer?.name || 'Unknown'}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                      ₹{policy.premiumAmount?.toLocaleString()}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${
                        policy.status === 'Active' ? 'bg-green-100 text-green-800' :
                        policy.status === 'Pending' ? 'bg-yellow-100 text-yellow-800' :
                        'bg-red-100 text-red-800'
                      }`}>
                        {policy.status}
                      </span>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                      <button
                        onClick={() => handleViewPolicy(policy)}
                        className="text-blue-600 hover:text-blue-900 cursor-pointer"
                      >
                        View
                      </button>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

      {/* Customer Modal */}
      {showCustomerModal && selectedCustomer && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center p-4 z-50 overflow-y-auto scrollbar-hide md:scrollbar-default">
          <div className="bg-white rounded-2xl shadow-xl w-full max-w-2xl lg:max-h-[90vh] overflow-y-auto scrollbar-hide md:scrollbar-default">
            <div className="px-6 pt-6 pb-4 border-b border-gray-100 sticky top-0 bg-white rounded-t-2xl">
              <div className="flex items-center justify-between">
                <h3 className="text-xl font-semibold text-gray-900">👤 Customer Details</h3>
                <button
                onClick={() => setShowCustomerModal(false)}
                className="w-8 h-8 rounded-full bg-blue-500 text-white hover:bg-blue-600 transition-colors cursor-pointer"
                >
                ×
              </button>
              </div>
            </div>
            <div className="px-6 py-6">
              <div className="space-y-6">
                {/* Basic Information */}
                <div className="p-4 rounded-lg border border-gray-300">
                  <h4 className="font-medium text-gray-900 mb-4">
                    👤 Basic Information
                  </h4>
                  <div className="grid grid-cols-1 gap-4">
                    <div className="bg-gray-50 p-3 rounded">
                      <label className="block text-sm font-medium text-gray-700 mb-1">Full Name</label>
                      <p className="text-lg font-semibold text-gray-900">{selectedCustomer.name}</p>
                    </div>
                  </div>
                </div>

                {/* Contact Information */}
                <div className="p-4 rounded-lg border border-gray-300">
                  <h4 className="font-medium text-gray-900 mb-4">
                    📞 Contact Information
                  </h4>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="bg-gray-50 p-3 rounded">
                      <label className="block text-sm font-medium text-gray-700 mb-1">Email</label>
                      <p className="text-sm text-gray-900">{selectedCustomer.email}</p>
                    </div>
                    <div className="bg-gray-50 p-3 rounded">
                      <label className="block text-sm font-medium text-gray-700 mb-1">Phone</label>
                      <p className="text-sm text-gray-900">{selectedCustomer.phone}</p>
                    </div>
                  </div>
                  <div className="mt-4 bg-gray-50 p-3 rounded">
                    <label className="block text-sm font-medium text-gray-700 mb-1">Address</label>
                    <p className="text-sm text-gray-900">{selectedCustomer.address}</p>
                  </div>
                </div>

                {/* Policy Information */}
                {selectedCustomer.policy && (
                  <div className="p-4 rounded-lg border border-gray-300">
                    <h4 className="font-medium text-gray-900 mb-4">
                      📋 Policy Information
                    </h4>
                    <div className="bg-gray-50 p-3 rounded">
                      <label className="block text-sm font-medium text-gray-700 mb-1">Policy Type</label>
                      <span className="inline-flex px-3 py-1 text-sm font-medium rounded-full bg-purple-100 text-purple-800">
                        {selectedCustomer.policy.type}
                      </span>
                    </div>
                  </div>
                )}
              </div>
            </div>
            <div className="px-6 py-4 border-t border-gray-100">
              <div className="flex justify-end">
                <button
                  onClick={() => setShowCustomerModal(false)}
                  className="px-4 py-2 text-sm font-medium text-gray-700 bg-gray-100 rounded-md hover:bg-gray-200 transition-colors"
                >
                  Close
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Policy Modal */}
      {showPolicyModal && selectedPolicy && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center p-4 z-50 overflow-y-auto scrollbar-hide md:scrollbar-default">
          <div className="bg-white rounded-2xl shadow-xl w-full max-w-2xl lg:max-h-[90vh] overflow-y-auto scrollbar-hide md:scrollbar-default">
            <div className="px-6 pt-6 pb-4 border-b border-gray-100 sticky top-0 bg-white rounded-t-2xl">
              <div className="flex items-center justify-between">
                <h3 className="text-xl font-semibold text-gray-900">📋 Policy Details</h3>
                <button
                onClick={() => setShowPolicyModal(false)}
                className="w-8 h-8 rounded-full bg-blue-500 text-white hover:bg-blue-600 transition-colors cursor-pointer"
                >
                ×
              </button>
              </div>
            </div>
            <div className="px-6 py-6">
              <div className="space-y-6">
                {/* Policy Information */}
                <div className="p-4 rounded-lg border border-gray-300">
                  <h4 className="font-medium text-gray-900 mb-4">
                    📄 Policy Information
                  </h4>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="bg-gray-50 p-3 rounded">
                      <label className="block text-sm font-medium text-gray-700 mb-1">Policy Name</label>
                      <p className="text-lg font-semibold text-gray-900">{selectedPolicy.name}</p>
                    </div>
                    <div className="bg-gray-50 p-3 rounded">
                      <label className="block text-sm font-medium text-gray-700 mb-1">Type</label>
                      <span className="inline-flex px-3 py-1 text-sm font-medium rounded-full bg-blue-100 text-blue-800">
                        {selectedPolicy.type}
                      </span>
                    </div>
                  </div>
                  <div className="mt-4 bg-gray-50 p-3 rounded">
                    <label className="block text-sm font-medium text-gray-700 mb-1">Status</label>
                    <span className={`inline-flex px-3 py-1 text-sm font-semibold rounded-full ${
                      selectedPolicy.status === 'Active' ? 'bg-green-100 text-green-800' :
                      selectedPolicy.status === 'Pending' ? 'bg-yellow-100 text-yellow-800' :
                      'bg-red-100 text-red-800'
                    }`}>
                      {selectedPolicy.status}
                    </span>
                  </div>
                </div>

                {/* Financial Details */}
                <div className="p-4 rounded-lg border border-gray-300">
                  <h4 className="font-medium text-gray-900 mb-4">
                    💰 Financial Details
                  </h4>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="bg-gray-50 p-3 rounded">
                      <label className="block text-sm font-medium text-gray-700 mb-1">Annual Premium</label>
                      <p className="text-2xl font-bold text-green-600">₹{selectedPolicy.premiumAmount?.toLocaleString()}</p>
                    </div>
                    <div className="bg-gray-50 p-3 rounded">
                      <label className="block text-sm font-medium text-gray-700 mb-1">Coverage Amount</label>
                      <p className="text-xl font-bold text-blue-600">₹{selectedPolicy.coverageAmount?.toLocaleString()}</p>
                    </div>
                  </div>
                </div>

                {/* Coverage Details */}
                <div className="p-4 rounded-lg border border-gray-300">
                  <h4 className="font-medium text-gray-900 mb-4">
                    🛡️ Coverage Details
                  </h4>
                  <div className="bg-gray-50 p-3 rounded">
                    <label className="block text-sm font-medium text-gray-700 mb-1">Coverage Details</label>
                    <p className="text-sm text-gray-900 leading-relaxed">{selectedPolicy.coverageDetails}</p>
                  </div>
                </div>
              </div>
            </div>
            <div className="px-6 py-4 border-t border-gray-100">
              <div className="flex justify-end">
                <button
                  onClick={() => setShowPolicyModal(false)}
                  className="px-4 py-2 text-sm font-medium text-gray-700 bg-gray-100 rounded-md hover:bg-gray-200 transition-colors"
                >
                  Close
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default AgentDashboard; 