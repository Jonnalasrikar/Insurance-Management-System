import { useState } from 'react';
import { User, UserCheck } from 'lucide-react';
import { customers, policies, agents } from '../../data/dummyData';
import toast from 'react-hot-toast';

const ClaimFilingModal = ({ 
  isOpen, 
  onClose, 
  onSubmit, 
  currentUser 
}) => {
  const [selectedPolicyID, setSelectedPolicyID] = useState('');
  const [claimAmount, setClaimAmount] = useState('');
  const [description, setDescription] = useState('');
  const [errors, setErrors] = useState({});

  // get current user agent/customer data
  const getCurrentUserData = () => {
    if (currentUser?.role === 'agent') {
      return agents.find(agent => agent.email === currentUser.email);
    } else if (currentUser?.role === 'user') {
      return customers.find(customer => customer.email === currentUser.email);
    }
    return null;
  };

  // get policies available for claim filing based on user role
  const getAvailablePolicies = () => {
    const userData = getCurrentUserData();
    
    if (currentUser?.role === 'user') {
      // customer can file claims for their own policies only
      return policies.filter(policy => policy.customerID === userData?.customerID);
    } else if (currentUser?.role === 'agent') {
      // agent can ONLY file claims for their specifically assigned policies not all policies in firm
      const assignedPolicyIDs = userData?.assignedPolicies || [];
      return policies.filter(policy => assignedPolicyIDs.includes(policy.policyID));
    } else if (currentUser?.role === 'admin') {
      // admin can file claims for any policy in the firm
      return policies;
    }
    return [];
  };


  const availablePolicies = getAvailablePolicies();
  const selectedPolicy = policies.find(p => p.policyID === parseInt(selectedPolicyID));

  const validateForm = () => {
    const newErrors = {};

    if (!selectedPolicyID) {
      newErrors.policy = 'Select a policy';
    }
    
    if (!claimAmount || parseFloat(claimAmount) <= 0) {
      newErrors.amount = 'Enter valid amount';
    } else if (selectedPolicy && parseFloat(claimAmount) > selectedPolicy.coverageAmount) {
      newErrors.amount = `Exceeds coverage limit`;
    }
    
    if (!description.trim()) {
      newErrors.description = 'Description required';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (validateForm()) {
      const claimData = {
        policyID: parseInt(selectedPolicyID),
        customerID: selectedPolicy.customerID,
        claimAmount: parseFloat(claimAmount),
        description: description.trim(),
        agentID: selectedPolicy.agentID
      };
      
      onSubmit(claimData);
      
      // Reset form
      setSelectedPolicyID('');
      setClaimAmount('');
      setDescription('');
      setErrors({});
      
      toast.success('Claim filed successfully!');
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center p-4 z-50 overflow-y-auto scrollbar-hide md:scrollbar-default">
      <div className="bg-white rounded-2xl shadow-xl w-full max-w-xl mx-auto p-6 lg:max-h-[90vh] overflow-y-auto scrollbar-hide md:scrollbar-default">
        <div className="flex items-center justify-between mb-6">
          <h3 className="text-xl font-semibold text-gray-900">File New Claim</h3>
          <button
            onClick={onClose}
            className="w-8 h-8 rounded-full bg-blue-500 text-white hover:bg-blue-600 transition-colors"
          >
            ×
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          {/* Policy Selection */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Select Policy <span className="text-red-500">*</span>
            </label>
            <select
              value={selectedPolicyID}
              onChange={(e) => setSelectedPolicyID(e.target.value)}
              className={`w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent ${
                errors.policy ? 'border-red-300' : 'border-gray-300'
              }`}
            >
              <option value="">Choose a policy...</option>
              {availablePolicies.map(policy => {
                const customer = customers.find(c => c.customerID === policy.customerID);
                return (
                  <option key={policy.policyID} value={policy.policyID}>
                    {policy.name} - {customer?.name} (Coverage: ₹{policy.coverageAmount.toLocaleString()})
                  </option>
                );
              })}
            </select>
            {errors.policy && <p className="text-red-500 text-xs mt-1">{errors.policy}</p>}
          </div>

          {/* Policy Details Display */}
          {selectedPolicy && (
            <div className="bg-blue-50 p-4 rounded-lg">
              <h4 className="font-medium text-blue-900 mb-2">Policy Details</h4>
              <div className="grid grid-cols-2 gap-4 text-sm">
                <div>
                  <span className="font-medium">Policy Name:</span> {selectedPolicy.name}
                </div>
                <div>
                  <span className="font-medium">Coverage Amount:</span> ₹{selectedPolicy.coverageAmount.toLocaleString()}
                </div>
                <div>
                  <span className="font-medium">Premium:</span> ₹{selectedPolicy.premiumAmount.toLocaleString()}
                </div>
                <div>
                  <span className="font-medium">Type:</span> {selectedPolicy.type}
                </div>
              </div>
            </div>
          )}

          {/* Claim Amount */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Claim Amount <span className="text-red-500">*</span>
            </label>
            <div className="relative">
              <span className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-500">₹</span>
              <input
                type="number"
                value={claimAmount}
                onChange={(e) => setClaimAmount(e.target.value)}
                className={`w-full pl-8 pr-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent ${
                  errors.amount ? 'border-red-300' : 'border-gray-300'
                }`}
                placeholder="Enter claim amount"
                min="1"
              />
            </div>
            {errors.amount && <p className="text-red-500 text-xs mt-1">{errors.amount}</p>}
            {selectedPolicy && claimAmount && (
              <p className="text-xs text-gray-600 mt-1">
                Available coverage: ₹{selectedPolicy.coverageAmount.toLocaleString()}
              </p>
            )}
          </div>

          {/* Description */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Claim Description <span className="text-red-500">*</span>
            </label>
            <textarea
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              rows="4"
              className={`w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent ${
                errors.description ? 'border-red-300' : 'border-gray-300'
              }`}
              placeholder="Describe the incident or reason for this claim..."
            />
            {errors.description && <p className="text-red-500 text-xs mt-1">{errors.description}</p>}
          </div>

          <div className="text-sm text-gray-600 mb-4">
            Filing as: <span className="font-medium">
            {currentUser.role === 'user' ? 'Customer' : 'Agent'}
            </span>
          </div>

          {/* Submit Buttons */}
          <div className="flex justify-end space-x-3 pt-4">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 text-sm font-medium text-gray-700 bg-gray-100 rounded-md hover:bg-gray-200"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-4 py-2 text-sm font-medium text-white bg-blue-600 rounded-md hover:bg-blue-700"
            >
              File Claim
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default ClaimFilingModal; 