import React from 'react'
import { Trophy, Users, DollarSign, Clock, Plus, ArrowRight, Award } from 'lucide-react'

const HackathonPortal = () => {
  const stats = [
    { label: "Active Prizes", value: "12", icon: <Trophy className="w-5 h-5" /> },
    { label: "Total Winners", value: "847", icon: <Users className="w-5 h-5" /> },
    { label: "Prize Pool", value: "$45K", icon: <DollarSign className="w-5 h-5" /> },
    { label: "Avg. Claim Time", value: "1.8s", icon: <Clock className="w-5 h-5" /> }
  ]

  const recentPrizes = [
    { id: "PRIZE-001", event: "Web3 Hackathon 2024", amount: "$15,000", status: "Active", winners: 25 },
    { id: "PRIZE-002", event: "DeFi Innovation", amount: "$8,500", status: "Completed", winners: 12 },
    { id: "PRIZE-003", event: "NFT Creator Contest", amount: "$12,000", status: "Active", winners: 18 }
  ]

  return (
    <div id="prizes" className="card">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-2xl font-bold text-gray-900">Hackathon Prize Portal</h2>
        <button className="btn-primary flex items-center space-x-2">
          <Plus className="w-4 h-4" />
          <span>Create Prize Pool</span>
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

      {/* Recent Prize Pools */}
      <div className="mb-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Recent Prize Pools</h3>
        <div className="space-y-3">
          {recentPrizes.map((prize) => (
            <div key={prize.id} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
              <div>
                <div className="font-medium text-gray-900">{prize.event}</div>
                <div className="text-sm text-gray-600">{prize.id} • {prize.winners} winners</div>
              </div>
              <div className="text-right">
                <div className="font-semibold text-gray-900">{prize.amount}</div>
                <div className={`text-sm px-2 py-1 rounded-full ${
                  prize.status === 'Active' 
                    ? 'bg-green-100 text-green-800' 
                    : 'bg-blue-100 text-blue-800'
                }`}>
                  {prize.status}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Quick Actions */}
      <div className="space-y-3">
        <button className="w-full btn-primary flex items-center justify-center space-x-2">
          <span>Create Prize Pool</span>
          <ArrowRight className="w-4 h-4" />
        </button>
        <button className="w-full btn-secondary flex items-center justify-center space-x-2">
          <span>View Winners</span>
          <Award className="w-4 h-4" />
        </button>
      </div>
    </div>
  )
}

export default HackathonPortal
