import React from 'react'
import { Users, Trophy, Zap, Shield, Globe, Wallet } from 'lucide-react'
import Header from '../components/Header'
import EmployerDashboard from '../components/EmployerDashboard'
import HackathonPortal from '../components/HackathonPortal'
import Features from '../components/Features'

const LandingPage = () => {
  return (
    <div className="min-h-screen">
      <Header />
      
      {/* Hero Section */}
      <section className="py-20 px-4">
        <div className="max-w-6xl mx-auto text-center">
          <h1 className="text-5xl md:text-6xl font-bold text-gray-900 mb-6">
            Cross-Border Payroll & 
            <span className="text-primary-600"> Prize Distribution</span>
          </h1>
          <p className="text-xl text-gray-600 mb-8 max-w-3xl mx-auto">
            Pay global teams instantly with low fees. Distribute hackathon prizes transparently and fast. 
            Built on Aptos for speed, security, and cost efficiency.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button className="btn-primary text-lg px-8 py-3">
              Get Started
            </button>
            <button className="btn-secondary text-lg px-8 py-3">
              View Demo
            </button>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <Features />

      {/* Main Dashboard Sections */}
      <section className="py-20 px-4">
        <div className="max-w-6xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-12">
            <EmployerDashboard />
            <HackathonPortal />
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4 bg-primary-600">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl font-bold text-white mb-6">
            Ready to Transform Your Payroll?
          </h2>
          <p className="text-xl text-blue-100 mb-8">
            Join the future of global payments with instant, transparent, and cost-effective solutions.
          </p>
          <button className="bg-white text-primary-600 hover:bg-gray-100 font-medium py-3 px-8 rounded-lg text-lg transition-colors duration-200">
            Start Building
          </button>
        </div>
      </section>
    </div>
  )
}

export default LandingPage
