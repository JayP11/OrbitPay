import React from 'react'
import { Menu } from 'lucide-react'
import SimpleWallet from './SimpleWallet'

const Header = () => {
  return (
    <header className="bg-white shadow-sm border-b border-gray-200">
      <div className="max-w-6xl mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <div className="w-8 h-8 bg-primary-600 rounded-lg flex items-center justify-center">
              <span className="text-white font-bold text-sm">O</span>
            </div>
            <span className="text-xl font-bold text-gray-900">OrbitPay</span>
          </div>
          
          <nav className="hidden md:flex items-center space-x-8">
            <a href="#features" className="text-gray-600 hover:text-gray-900">Features</a>
            <a href="#payroll" className="text-gray-600 hover:text-gray-900">Payroll</a>
            <a href="#prizes" className="text-gray-600 hover:text-gray-900">Prizes</a>
            <a href="#docs" className="text-gray-600 hover:text-gray-900">Docs</a>
          </nav>
          
          <div className="flex items-center space-x-4">
            <SimpleWallet />
            <button className="md:hidden">
              <Menu className="w-6 h-6" />
            </button>
          </div>
        </div>
      </div>
    </header>
  )
}

export default Header
