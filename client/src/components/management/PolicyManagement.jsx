import { useState } from 'react';
import { Search, Plus, Edit2, Trash2, Eye, FileText, Calendar, DollarSign, User, Shield, UserCheck } from 'lucide-react';
import { policies, customers, agents } from '../../data/dummyData';
import ConfirmModal from '../shared/ConfirmModal';

const PolicyManagement = ({ currentUser }) => {
  const [policyList, setPolicyList] = useState(policies);
  const [searchTerm, setSearchTerm] = useState('');
  const [showModal, setShowModal] = useState(false);
  const [modalMode, setModalMode] = useState('add');
  const [selectedPolicy, setSelectedPolicy] = useState(null);
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [policyToDelete, setPolicyToDelete] = useState(null);
  const [formData, setFormData] = useState({
    name: '',
    type: '',
    premiumAmount: '',
    coverageAmount: '',
    coverageDetails: '',
    validityPeriod: '',
    customerID: '',
    agentID: '',
    status: 'Active',
    description: '',
    terms: ''
  });

  // Get current user's agent data
  const getCurrentUserData = () => {
    if (currentUser?.role === 'agent') {
      return agents.find(agent => agent.email === currentUser.email);
    }
    return null;
  };

  // Get policies visible to the current user based on role
  const getVisiblePolicies = () => {
    const userData = getCurrentUserData();

    if (currentUser?.role === 'user') {
      // Customer should not access policy management at all (handled in routing)
      return [];
    } else if (currentUser?.role === 'agent') {
      // Agent can ONLY see their assigned policies
      const assignedPolicyIDs = userData?.assignedPolicies || [];
      return policyList.filter(policy => assignedPolicyIDs.includes(policy.policyID));
    } else if (currentUser?.role === 'admin') {
      // Admin can see all policies
      return policyList;
    }
    return [];
  };

  const filteredPolicies = getVisiblePolicies().filter(policy =>
    policy.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    policy.type.toLowerCase().includes(searchTerm.toLowerCase()) ||
    policy.description?.toLowerCase().includes(searchTerm.toLowerCase())
  );

  // Check if current user can add/edit/delete policies
  const canAddPolicy = () => {
    return currentUser?.role === 'admin';
  };

  const canEditPolicy = () => {
    return currentUser?.role === 'admin';
  };

  const canDeletePolicy = () => {
    return currentUser?.role === 'admin';
  };

  const getCustomerName = (customerId) => {
    const customer = customers.find(c => c.customerID === customerId);
    return customer ? customer.name : 'Unknown Customer';
  };

  const getAgentName = (agentId) => {
    const agent = agents.find(a => a.agentID === agentId);
    return agent ? agent.name : 'Unknown Agent';
  };

  const handleAddPolicy = () => {
    if (!canAddPolicy()) return; // Prevent unauthorized access
    
    setModalMode('add');
    setFormData({
      name: '',
      type: '',
      premiumAmount: '',
      coverageAmount: '',
      coverageDetails: '',
      validityPeriod: '',
      customerID: '',
      agentID: '',
      status: 'Active',
      description: '',
      terms: ''
    });
    setShowModal(true);
  };

  const handleEditPolicy = (policy) => {
    if (!canEditPolicy()) return; // Prevent unauthorized access
    
    setModalMode('edit');
    setSelectedPolicy(policy);
    setFormData(policy);
    setShowModal(true);
  };

  const handleViewPolicy = (policy) => {
    setModalMode('view');
    setSelectedPolicy(policy);
    setShowModal(true);
  };

  const handleDeletePolicy = (policyId) => {
    if (!canDeletePolicy()) return; // Prevent unauthorized access
    
    const policy = policyList.find(p => p.policyID === policyId);
    setPolicyToDelete(policy);
    setShowDeleteModal(true);
  };

  const confirmDeletePolicy = () => {
    if (policyToDelete) {
      setPolicyList(prev => prev.filter(policy => policy.policyID !== policyToDelete.policyID));
      setPolicyToDelete(null);
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    // Prevent unauthorized modifications
    if (modalMode === 'add' && !canAddPolicy()) return;
    if (modalMode === 'edit' && !canEditPolicy()) return;
    
    if (modalMode === 'add') {
      const newPolicy = {
        id: Math.max(...policyList.map(p => p.policyID)) + 1,
        policyID: Math.max(...policyList.map(p => p.policyID)) + 1,
        ...formData,
        premiumAmount: parseFloat(formData.premiumAmount),
        coverageAmount: parseFloat(formData.coverageAmount),
        customerID: parseInt(formData.customerID),
        agentID: parseInt(formData.agentID)
      };
      setPolicyList(prev => [...prev, newPolicy]);
    } else if (modalMode === 'edit') {
      setPolicyList(prev => prev.map(policy => 
        policy.policyID === selectedPolicy.policyID 
          ? { 
              ...policy, 
              ...formData,
              premiumAmount: parseFloat(formData.premiumAmount),
              coverageAmount: parseFloat(formData.coverageAmount),
              customerID: parseInt(formData.customerID),
              agentID: parseInt(formData.agentID)
            }
          : policy
      ));
    }
    
    setShowModal(false);
  };



  const getStatusColor = (status) => {
    switch (status) {
      case 'Active': return 'bg-green-100 text-green-800';
      case 'Expired': return 'bg-red-100 text-red-800';
      case 'Pending': return 'bg-yellow-100 text-yellow-800';
      case 'Cancelled': return 'bg-gray-100 text-gray-800';
      default: return 'bg-blue-100 text-blue-800';
    }
  };

  const getTypeColor = (type) => {
    switch (type) {
      case 'Life': return 'bg-blue-100 text-blue-800';
      case 'Health': return 'bg-green-100 text-green-800';
      case 'Auto': return 'bg-purple-100 text-purple-800';
      case 'Home': return 'bg-orange-100 text-orange-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <div className="flex items-center gap-3 mb-2">
            <h1 className="text-2xl font-bold text-gray-900">Policy Management</h1>
            {currentUser?.role === 'agent' && (
              <div className="flex items-center gap-1 px-2 py-1 bg-purple-100 rounded-full">
                <UserCheck className="w-4 h-4 text-purple-600" />
                <span className="text-xs font-medium text-purple-700">Agent View</span>
              </div>
            )}
          </div>
          <p className="text-gray-600">
            {currentUser?.role === 'agent' 
              ? `Viewing your assigned policies (${getVisiblePolicies().length} assigned)`
              : 'Manage insurance policies and coverage details'
            }
          </p>
        </div>
        {canAddPolicy() && (
          <button
            onClick={handleAddPolicy}
            className="flex items-center space-x-2 bg-blue-600 text-white px-3 py-2 rounded-lg hover:bg-blue-700 transition-colors text-sm font-medium cursor-pointer"
          >
            <Plus size={16} />
            <span>Add Policy</span>
          </button>
        )}
      </div>

      {/* Search and Filters */}
      <div className="bg-white p-6 rounded-xl shadow-sm">
        <div className="flex items-center space-x-4">
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
            <input
              type="text"
              placeholder={currentUser?.role === 'agent' 
                ? "Search your assigned policies by name, type, or description..."
                : "Search policies by name, type, or description..."
              }
              className="w-full pl-10 pr-4 py-2 rounded-lg focus:ring-2 focus:ring-blue-500 focus:outline-none bg-gray-50"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
        </div>
      </div>

      {/* Policy Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredPolicies.map((policy) => (
          <div key={policy.policyID} className="bg-white rounded-xl shadow-sm hover:shadow-md transition-shadow p-6">
            {/* Header */}
            <div className="flex items-start justify-between mb-4">
              <div className="flex-1 min-w-0">
                <h3 className="text-lg font-semibold text-gray-900 mb-2 truncate">{policy.name}</h3>
                <div className="flex items-center gap-2 mb-2">
                  <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${getTypeColor(policy.type)}`}>
                    {policy.type}
                  </span>
                  <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${getStatusColor(policy.status)}`}>
                    {policy.status}
                  </span>
                </div>
                <p className="text-sm text-gray-500">Policy #{policy.policyID}</p>
              </div>
            </div>

            {/* Financial Info */}
            <div className="space-y-3 mb-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center text-sm text-gray-600">
                  <DollarSign size={14} className="mr-2 text-green-600" />
                  <span>Annual Premium</span>
                </div>
                <span className="font-semibold text-green-600">₹{policy.premiumAmount?.toLocaleString()}</span>
              </div>
              
              <div className="flex items-center justify-between">
                <div className="flex items-center text-sm text-gray-600">
                  <Shield size={14} className="mr-2 text-blue-600" />
                  <span>Coverage Limit</span>
                </div>
                <span className="font-semibold text-blue-600">₹{policy.coverageAmount?.toLocaleString()}</span>
              </div>
            </div>

            {/* Policy Details */}
            <div className="space-y-3 mb-4 p-3 bg-gray-50 rounded-lg">
              <div className="flex items-center text-sm text-gray-700">
                <User size={14} className="mr-2 text-purple-600" />
                <span className="font-medium">Customer:</span>
                <span className="ml-1 truncate">{getCustomerName(policy.customerID)}</span>
                {currentUser?.role === 'agent' && (
                  <span className="ml-1 text-xs text-purple-600 font-medium">(Your client)</span>
                )}
              </div>

              <div className="flex items-center text-sm text-gray-700">
                <Calendar size={14} className="mr-2 text-orange-600" />
                <span className="font-medium">Valid:</span>
                <span className="ml-1 truncate">{policy.validityPeriod}</span>
              </div>
            </div>

            {/* Footer */}
            <div className="flex items-center justify-between pt-4 border-t border-gray-100">
              <div className="text-xs text-gray-500 truncate flex-1 mr-2">
                <span className="font-medium">Agent:</span> {getAgentName(policy.agentID)}
              </div>
              <div className="flex space-x-2">
                <button
                  onClick={() => handleViewPolicy(policy)}
                  className="text-blue-600 hover:text-blue-900 p-1 rounded hover:bg-blue-50 cursor-pointer"
                  title="View Details"
                >
                  <Eye size={16} />
                </button>
                {canEditPolicy() && (
                  <button
                    onClick={() => handleEditPolicy(policy)}
                    className="text-indigo-600 hover:text-indigo-900 p-1 rounded hover:bg-indigo-50 cursor-pointer"
                    title="Edit Policy"
                  >
                    <Edit2 size={16} />
                  </button>
                )}
                {canDeletePolicy() && (
                  <button
                    onClick={() => handleDeletePolicy(policy.policyID)}
                    className="text-red-600 hover:text-red-900 p-1 rounded hover:bg-red-50 cursor-pointer"
                    title="Delete Policy"
                  >
                    <Trash2 size={16} />
                  </button>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>

      {filteredPolicies.length === 0 && (
        <div className="text-center py-12">
          <FileText className="mx-auto h-12 w-12 text-gray-400" />
          <h3 className="mt-2 text-sm font-medium text-gray-900">No policies found</h3>
          <p className="mt-1 text-sm text-gray-500">
            {searchTerm ? 'Try adjusting your search criteria.' : 
             currentUser?.role === 'agent' ? 'You have no assigned policies. Contact your administrator for policy assignments.' :
             'Get started by adding a new policy.'
            }
          </p>
          {currentUser?.role === 'agent' && getVisiblePolicies().length === 0 && (
            <p className="mt-2 text-xs text-gray-400">
              As an agent, you can only view policies assigned to you.
            </p>
          )}
        </div>
      )}

      {/* View Policy Details - Simple inline modal */}
      {showModal && modalMode === 'view' && selectedPolicy && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center p-4 z-50 overflow-y-auto scrollbar-hide md:scrollbar-default">
          <div className="bg-white rounded-2xl shadow-xl w-full max-w-4xl mx-auto lg:max-h-[90vh] overflow-y-auto scrollbar-hide md:scrollbar-default">
            
            {/* Header */}
            <div className="flex items-center justify-between p-6">
              <h3 className="text-xl font-semibold text-gray-900">📋 Policy Details</h3>
              <button
                onClick={() => setShowModal(false)}
                className="w-8 h-8 rounded-full bg-blue-500 text-white hover:bg-blue-600 transition-colors cursor-pointer"
              >
                ×
              </button>
            </div>

            {/* Content */}
            <div className="p-6 space-y-6">
              
              {/* Basic Information */}
              <div className="p-4 rounded-lg border border-gray-300">
                <h4 className="font-medium text-gray-900 mb-2">
                  📄 Basic Information
                </h4>
                <div className="grid grid-cols-2 gap-4">
                  <div className="bg-gray-50 p-3 rounded">
                    <label className="text-sm font-medium text-gray-700">Policy Name</label>
                    <p className="text-sm text-gray-900 font-medium">{selectedPolicy.name}</p>
                  </div>
                  <div className="inline-block bg-gray-50 p-3 rounded">
                    <div className="inline-flex flex-col gap-1.5">
                    <label className="text-sm font-medium text-gray-700">Type</label>
                    <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${getTypeColor(selectedPolicy.type)}`}>
                      {selectedPolicy.type} Insurance
                    </span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Financial Details */}
              <div className="p-4 rounded-lg border border-gray-300">
                <h4 className="font-medium text-gray-900 mb-2">
                  💰 Financial Details
                </h4>
                <div className="grid grid-cols-2 gap-4">
                  <div className="bg-gray-50 p-3 rounded">
                    <label className="text-sm font-medium text-gray-700">Annual Premium</label>
                    <p className="text-lg font-bold text-blue-600">₹{selectedPolicy.premiumAmount?.toLocaleString()}</p>
                  </div>
                  <div className="bg-gray-50 p-3 rounded">
                    <label className="text-sm font-medium text-gray-700">Coverage Amount</label>
                    <p className="text-lg font-bold text-blue-600">₹{selectedPolicy.coverageAmount?.toLocaleString()}</p>
                  </div>
                </div>
              </div>

              {/* Coverage Information */}
              <div className="p-4 rounded-lg border border-gray-300">
                <h4 className="font-medium text-gray-900 mb-2">
                  🛡️ Coverage Information
                </h4>
                <div className="bg-gray-50 p-3 rounded">
                  <label className="text-sm font-medium text-gray-700">Coverage Details</label>
                  <p className="text-sm text-gray-900 mt-1">{selectedPolicy.coverageDetails}</p>
                </div>
              </div>

              {/* Assignment & Status */}
              <div className="p-4 rounded-lg border border-gray-300">
                <h4 className="font-medium text-gray-900 mb-2">
                  👥 Assignment & Status
                </h4>
                <div className="grid grid-cols-2 gap-4">
                  <div className="bg-gray-50 p-3 rounded">
                    <label className="text-sm font-medium text-gray-700">Policy Holder</label>
                    <p className="text-sm text-gray-900 font-medium">{getCustomerName(selectedPolicy.customerID)}</p>
                  </div>
                  <div className="bg-gray-50 p-3 rounded">
                    <label className="text-sm font-medium text-gray-700">Managing Agent</label>
                    <p className="text-sm text-gray-900 font-medium">{getAgentName(selectedPolicy.agentID)}</p>
                  </div>
                  <div className="bg-gray-50 p-3 rounded">
                    <label className="text-sm font-medium text-gray-700">Validity Period</label>
                    <p className="text-sm text-gray-900 font-medium">{selectedPolicy.validityPeriod}</p>
                  </div>
                  <div className="inline-block bg-gray-50 p-3 rounded">
                    <div className="inline-flex flex-col gap-1.5">
                    <label className="text-sm font-medium text-gray-700">Status</label>
                    <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${getStatusColor(selectedPolicy.status)}`}>
                      {selectedPolicy.status}
                    </span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Additional Information */}
              {selectedPolicy.description && (
                <div className="p-4 rounded-lg border border-gray-300">
                  <h4 className="font-medium text-gray-900 mb-2">
                    📝 Additional Information
                  </h4>
                  <div className="bg-gray-50 p-3 rounded">
                    <label className="text-sm font-medium text-gray-700">Description</label>
                    <p className="text-sm text-gray-900 mt-1">{selectedPolicy.description}</p>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Add/Edit Policy Form - Simple inline modal */}
      {showModal && (modalMode === 'add' || modalMode === 'edit') && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center p-4 z-50 overflow-y-auto scrollbar-hide md:scrollbar-default">
          <div className="bg-white rounded-2xl shadow-xl w-full max-w-4xl mx-auto lg:max-h-[90vh] overflow-y-auto scrollbar-hide md:scrollbar-default">
            
            {/* Header */}
            <div className="flex items-center justify-between p-6">
              <h3 className="text-xl font-semibold text-gray-900">
                {modalMode === 'add' ? '✨ Add New Policy' : '✏️ Edit Policy'}
              </h3>
              <button
                onClick={() => setShowModal(false)}
                className="w-8 h-8 rounded-full bg-blue-500 text-white hover:bg-blue-600 transition-colors cursor-pointer"
              >
                ×
              </button>
            </div>

            {/* Form */}
            <form onSubmit={handleSubmit} className="space-y-4 p-6">
              
              {/* Basic Information */}
              <div className="p-4 rounded-lg border border-gray-300">
                <h4 className="font-medium text-gray-900 mb-2">
                  📄 Basic Information
                </h4>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Policy Name <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="text"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      placeholder="Enter policy name"
                      required
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Insurance Type <span className="text-red-500">*</span>
                    </label>
                    <select
                      value={formData.type}
                      onChange={(e) => setFormData({ ...formData, type: e.target.value })}
                      required
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    >
                      <option value="">Choose insurance type</option>
                      <option value="Life">🫀 Life Insurance</option>
                      <option value="Health">🏥 Health Insurance</option>
                      <option value="Auto">🚗 Auto Insurance</option>
                      <option value="Home">🏠 Home Insurance</option>
                    </select>
                  </div>
                </div>
              </div>

              {/* Financial Details */}
              <div className="p-4 rounded-lg border border-gray-300">
                <h4 className="font-medium text-gray-900 mb-2">
                  💰 Financial Details
                </h4>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Annual Premium (₹) <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="number"
                      value={formData.premiumAmount}
                      onChange={(e) => setFormData({ ...formData, premiumAmount: e.target.value })}
                      placeholder="e.g. 25000"
                      min="0"
                      required
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Coverage Amount (₹) <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="number"
                      value={formData.coverageAmount}
                      onChange={(e) => setFormData({ ...formData, coverageAmount: e.target.value })}
                      placeholder="e.g. 1000000"
                      min="0"
                      required
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    />
                  </div>
                </div>
              </div>

              {/* Coverage Information */}
              <div className="p-4 rounded-lg border border-gray-300">
                <h4 className="font-medium text-gray-900 mb-2">
                  🛡️ Coverage Information
                </h4>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Coverage Details <span className="text-red-500">*</span>
                  </label>
                  <textarea
                    value={formData.coverageDetails}
                    onChange={(e) => setFormData({ ...formData, coverageDetails: e.target.value })}
                    placeholder="Describe what this policy covers, benefits, and key features..."
                    rows={4}
                    required
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent resize-none"
                  />
                </div>
              </div>

              {/* Assignment & Status */}
              <div className="p-4 rounded-lg border border-gray-300">
                <h4 className="font-medium text-gray-900 mb-2">
                  👥 Assignment & Status
                </h4>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Policy Holder <span className="text-red-500">*</span>
                    </label>
                    <select
                      value={formData.customerID}
                      onChange={(e) => setFormData({ ...formData, customerID: e.target.value })}
                      required
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    >
                      <option value="">Choose customer</option>
                      {customers.map(customer => (
                        <option key={customer.customerID} value={customer.customerID}>
                          {customer.name}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Managing Agent <span className="text-red-500">*</span>
                    </label>
                    <select
                      value={formData.agentID}
                      onChange={(e) => setFormData({ ...formData, agentID: e.target.value })}
                      required
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    >
                      <option value="">Choose agent</option>
                      {agents.map(agent => (
                        <option key={agent.agentID} value={agent.agentID}>
                          {agent.name}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Validity Period <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="text"
                      value={formData.validityPeriod}
                      onChange={(e) => setFormData({ ...formData, validityPeriod: e.target.value })}
                      placeholder="e.g., 2024-01-01 to 2025-01-01"
                      required
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Status
                    </label>
                    <select
                      value={formData.status}
                      onChange={(e) => setFormData({ ...formData, status: e.target.value })}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    >
                      <option value="Active">✅ Active</option>
                      <option value="Pending">⏳ Pending</option>
                      <option value="Expired">⚠️ Expired</option>
                      <option value="Cancelled">❌ Cancelled</option>
                    </select>
                  </div>
                </div>
              </div>

              {/* Additional Information */}
              <div className="p-4 rounded-lg border border-gray-300">
                <h4 className="font-medium text-gray-900 mb-2">
                  📝 Additional Information
                </h4>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Description (Optional)
                  </label>
                  <textarea
                    value={formData.description}
                    onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                    placeholder="Add any additional notes or special terms for this policy..."
                    rows={3}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent resize-none"
                  />
                </div>
              </div>

              {/* Footer */}
              <div className="flex justify-end space-x-3 pt-4">
                <button
                  type="button"
                  onClick={() => setShowModal(false)}
                  className="px-4 py-2 text-sm font-medium text-gray-700 bg-gray-100 rounded-md hover:bg-gray-200 cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 text-sm font-medium text-white bg-blue-600 rounded-md hover:bg-blue-700 cursor-pointer"
                >
                  {modalMode === 'add' ? 'Create Policy' : 'Update Policy'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
      
      {/* Delete Confirmation Modal */}
      <ConfirmModal
        isOpen={showDeleteModal}
        onClose={() => {
          setShowDeleteModal(false);
          setPolicyToDelete(null);
        }}
        onConfirm={confirmDeletePolicy}
        title="Delete Policy"
        message={`Are you sure you want to delete policy "${policyToDelete?.name}"? This action cannot be undone.`}
        confirmText="Delete"
        cancelText="Cancel"
        type="danger"
      />
    </div>
  );
};

export default PolicyManagement; 