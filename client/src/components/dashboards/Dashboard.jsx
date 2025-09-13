import { Users, FileText, ClipboardCheck, AlertTriangle,} from 'lucide-react';
import { customers, policies, claims,  } from '../../data/dummyData';

const Dashboard = () => {
  // Calculate statistics
  const totalCustomers = customers.length;
  const totalPolicies = policies.length;
  const totalClaims = claims.length;
  const pendingClaims = claims.filter(claim => claim.status === 'Submitted' || claim.status === 'Under Review').length;

  const stats = [
    {
      title: 'Total Customers',
      value: totalCustomers,
      icon: Users,
      color: 'bg-blue-500',
      textColor: 'text-blue-600',
    },
    {
      title: 'Active Policies',
      value: totalPolicies,
      icon: FileText,
      color: 'bg-green-500',
      textColor: 'text-green-600',
    },
    {
      title: 'Total Claims',
      value: totalClaims,
      icon: ClipboardCheck,
      color: 'bg-purple-500',
      textColor: 'text-purple-600',
    },
    {
      title: 'Pending Claims',
      value: pendingClaims,
      icon: AlertTriangle,
      color: 'bg-orange-500',
      textColor: 'text-orange-600',
    }
  ];

  const recentClaims = claims.slice(0, 5).map(claim => {
    const customer = customers.find(c => c.customerID === claim.customerID);
    const policy = policies.find(p => p.policyID === claim.policyID);
    return { ...claim, customerName: customer?.name, policyName: policy?.name };
  });

  const recentCustomers = customers.slice(0, 4);

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Admin Dashboard</h1>
          <p className="text-gray-600 mt-1">Welcome back! Here's what's happening with your insurance business today.</p>
        </div>
      </div>

      {/* Statistics Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat) => {
          const Icon = stat.icon;
          return (
            <div key={stat.title} className="bg-white rounded-xl shadow-sm p-6 hover:shadow-md transition-shadow">
              <div className="flex items-center space-x-5">
                <div className={`p-4 rounded-full ${stat.color}`}>
                  <Icon className="w-6 h-6 text-white" />
                </div>
                <div>
                  <p className="text-sm font-medium text-gray-600">{stat.title}</p>
                  <p className={`text-3xl font-bold ${stat.textColor} mt-2`}>{stat.value}</p>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Recent Activity & Customer Data */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Recent Claims */}
        <div className="bg-white rounded-xl shadow-sm p-6">
          <div className="mb-6">
            <h2 className="text-xl font-semibold text-gray-900">Recent Claims</h2>
          </div>
          <div className="space-y-4">
            {recentClaims.map((claim) => (
              <div key={claim.claimID} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors">
                <div className="flex-1">
                  <div className="flex items-center justify-between mb-1">
                    <p className="font-medium text-gray-900">{claim.customerName}</p>
                    <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                      claim.status === 'Approved' ? 'bg-green-100 text-green-800' :
                      claim.status === 'Rejected' ? 'bg-red-100 text-red-800' :
                      claim.status === 'Under Review' ? 'bg-orange-100 text-orange-800' :
                      'bg-blue-100 text-blue-800'
                    }`}>
                      {claim.status}
                    </span>
                  </div>
                  <p className="text-sm text-gray-600 mb-1">{claim.description}</p>
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-medium text-gray-900">₹{claim.claimAmount.toLocaleString()}</span>
                    <span className="text-xs text-gray-500">{claim.claimDate}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Recent Customers */}
        <div className="bg-white rounded-xl shadow-sm p-6">
          <div className="mb-6">
            <h2 className="text-xl font-semibold text-gray-900">Recent Customers</h2>
          </div>
          <div className="space-y-4">
            {recentCustomers.map((customer) => (
              <div key={customer.customerID} className="flex items-center p-4 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors">
                <div className="w-12 h-12 bg-blue-500 rounded-full flex items-center justify-center mr-4">
                  <span className="text-white font-semibold text-sm">
                    {customer.name.split(' ').map(n => n[0]).join('')}
                  </span>
                </div>
                <div className="flex-1">
                  <p className="font-medium text-gray-900">{customer.name}</p>
                  <p className="text-sm text-gray-600">{customer.email}</p>
                  <div className="flex items-center justify-between mt-1">
                    <span className="text-xs text-gray-500">Joined: {customer.joinDate}</span>
                    <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                      customer.status === 'active' ? 'bg-green-100 text-green-800' : 'bg-gray-100 text-gray-800'
                    }`}>
                      {customer.status}
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
       </div>
    </div>
  );
};

export default Dashboard; 