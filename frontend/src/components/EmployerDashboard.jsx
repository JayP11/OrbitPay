import React from 'react'
import { Users, DollarSign, Clock, TrendingUp, Plus, ArrowRight } from 'lucide-react'

const EmployerDashboard = () => {
  const stats = [
    { label: "Total Employees", value: "1,247", icon: <Users className="w-5 h-5" /> },
    { label: "Monthly Payroll", value: "$2.4M", icon: <DollarSign className="w-5 h-5" /> },
    { label: "Avg. Processing Time", value: "3.2s", icon: <Clock className="w-5 h-5" /> },
    { label: "Cost Savings", value: "87%", icon: <TrendingUp className="w-5 h-5" /> }
  ]

  const recentPayrolls = [
    { id: "PAY-001", date: "2024-01-15", amount: "$125,000", status: "Completed", recipients: 45 },
    { id: "PAY-002", date: "2024-01-14", amount: "$98,500", status: "Processing", recipients: 32 },
    { id: "PAY-003", date: "2024-01-13", amount: "$156,200", status: "Completed", recipients: 58 }
  ]

  return (
    <div id="payroll" className="card">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-2xl font-bold text-gray-900">Employer Dashboard</h2>
        <button className="btn-primary flex items-center space-x-2">
          <Plus className="w-4 h-4" />
          <span>New Payroll</span>
        </button>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-2 gap-4 mb-8">
        {stats.map((stat, index) => (
          <div key={index} className="bg-gray-50 rounded-lg p-4">
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm text-gray-600">{stat.label}</span>
              <div className="text-primary-600">{stat.icon}</div>
            </div>
            <div className="text-2xl font-bold text-gray-900">{stat.value}</div>
          </div>
        ))}
      </div>

      {/* Recent Payrolls */}
      <div className="mb-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Recent Payrolls</h3>
        <div className="space-y-3">
          {recentPayrolls.map((payroll) => (
            <div key={payroll.id} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
              <div>
                <div className="font-medium text-gray-900">{payroll.id}</div>
                <div className="text-sm text-gray-600">{payroll.date} • {payroll.recipients} recipients</div>
              </div>
              <div className="text-right">
                <div className="font-semibold text-gray-900">{payroll.amount}</div>
                <div className={`text-sm px-2 py-1 rounded-full ${
                  payroll.status === 'Completed' 
                    ? 'bg-green-100 text-green-800' 
                    : 'bg-yellow-100 text-yellow-800'
                }`}>
                  {payroll.status}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Quick Actions */}
      <div className="space-y-3">
        <button className="w-full btn-primary flex items-center justify-center space-x-2">
          <span>Create Batch Payroll</span>
          <ArrowRight className="w-4 h-4" />
        </button>
        <button className="w-full btn-secondary flex items-center justify-center space-x-2">
          <span>Set Up Salary Streams</span>
          <ArrowRight className="w-4 h-4" />
        </button>
      </div>
    </div>
  )
}

export default EmployerDashboard
