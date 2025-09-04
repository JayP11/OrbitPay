import React from 'react'
import { Users, Trophy, Zap, Shield, Globe, Wallet } from 'lucide-react'

const Features = () => {
  const features = [
    {
      icon: <Users className="w-8 h-8" />,
      title: "Batch Payouts",
      description: "Pay hundreds of employees or winners in a single transaction with sub-second confirmation."
    },
    {
      icon: <Trophy className="w-8 h-8" />,
      title: "Prize Distribution",
      description: "Transparent hackathon prize pools with instant claims and Merkle proof verification."
    },
    {
      icon: <Zap className="w-8 h-8" />,
      title: "Real-time Streaming",
      description: "Stream salaries in real-time with pause, resume, and vesting capabilities."
    },
    {
      icon: <Globe className="w-8 h-8" />,
      title: "Auto-FX Conversion",
      description: "Automatic currency conversion using Aptos DEX liquidity for best execution."
    },
    {
      icon: <Shield className="w-8 h-8" />,
      title: "Bank-grade Security",
      description: "Built on Aptos with role-based access control and audit trails."
    },
    {
      icon: <Wallet className="w-8 h-8" />,
      title: "Mobile-first UX",
      description: "Clean, intuitive interface optimized for mobile and desktop experiences."
    }
  ]

  return (
    <section id="features" className="py-20 px-4 bg-white">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">
            Why Choose OrbitPay?
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Built for the future of work with cutting-edge blockchain technology and user-centric design.
          </p>
        </div>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <div key={index} className="card text-center">
              <div className="text-primary-600 mb-4 flex justify-center">
                {feature.icon}
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-3">
                {feature.title}
              </h3>
              <p className="text-gray-600">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Features
