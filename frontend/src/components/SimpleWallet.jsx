import React, { useState } from 'react'
import { Wallet, User, LogOut, Lock } from 'lucide-react'

const SimpleWallet = () => {
  const [connected, setConnected] = useState(false)
  const [account, setAccount] = useState(null)
  const [isConnecting, setIsConnecting] = useState(false)

  const connectWallet = async () => {
    setIsConnecting(true)
    
    try {
      console.log('=== WALLET CONNECTION DEBUG ===')
      console.log('window.aptos exists:', !!window.aptos)
      console.log('window.martian exists:', !!window.martian)
      console.log('window.pontem exists:', !!window.pontem)
      
      // Check if window.aptos exists (Petra wallet)
      if (window.aptos) {
        console.log('Found Petra wallet, attempting to connect...')
        console.log('Before connect - wallet state:', window.aptos)
        
        const response = await window.aptos.connect()
        console.log('Connection response:', response)
        
        setAccount(response.address)
        setConnected(true)
        console.log('Connected to Petra wallet:', response.address)
        setIsConnecting(false)
        return
      }

      // Check if window.martian exists (Martian wallet)
      if (window.martian) {
        console.log('Found Martian wallet, attempting to connect...')
        console.log('Before connect - wallet state:', window.martian)
        
        const response = await window.martian.connect()
        console.log('Connection response:', response)
        
        setAccount(response.address)
        setConnected(true)
        console.log('Connected to Martian wallet:', response.address)
        setIsConnecting(false)
        return
      }

      // Check if window.pontem exists (Pontem wallet)
      if (window.pontem) {
        console.log('Found Pontem wallet, attempting to connect...')
        console.log('Before connect - wallet state:', window.pontem)
        
        const response = await window.pontem.connect()
        console.log('Connection response:', response)
        
        setAccount(response.address)
        setConnected(true)
        console.log('Connected to Pontem wallet:', response.address)
        setIsConnecting(false)
        return
      }

      // No wallet found
      alert('No Aptos wallet found! Please install Petra, Martian, or Pontem wallet extension.')
      setIsConnecting(false)
      
    } catch (error) {
      console.error('Failed to connect wallet:', error)
      console.error('Error details:', {
        message: error.message,
        code: error.code,
        stack: error.stack
      })
      
      // Check if it's a locked wallet error
      if (error.message && error.message.includes('locked')) {
        alert('Your wallet is locked! Please unlock your wallet first, then try connecting again.')
      } else if (error.message && error.message.includes('User rejected')) {
        alert('Connection was cancelled. Please try again if you want to connect.')
      } else {
        alert('Failed to connect wallet: ' + error.message)
      }
      
      setIsConnecting(false)
    }
  }

  const disconnectWallet = () => {
    setConnected(false)
    setAccount(null)
    console.log('Wallet disconnected')
  }

  const formatAddress = (address) => {
    if (!address) return ''
    return `${address.slice(0, 6)}...${address.slice(-4)}`
  }

  return (
    <div className="flex items-center space-x-4">
      {connected ? (
        <div className="flex items-center space-x-3">
          <div className="flex items-center space-x-2 bg-green-50 px-3 py-2 rounded-lg">
            <User className="w-4 h-4 text-green-600" />
            <span className="text-sm font-medium text-green-800">
              {formatAddress(account)}
            </span>
          </div>
          <button 
            onClick={disconnectWallet}
            className="flex items-center space-x-2 btn-secondary"
          >
            <LogOut className="w-4 h-4" />
            <span>Disconnect</span>
          </button>
        </div>
      ) : (
        <button 
          onClick={connectWallet}
          disabled={isConnecting}
          className={`flex items-center space-x-2 ${isConnecting ? 'btn-secondary' : 'btn-primary'}`}
        >
          {isConnecting ? (
            <>
              <Lock className="w-4 h-4 animate-spin" />
              <span>Connecting...</span>
            </>
          ) : (
            <>
              <Wallet className="w-4 h-4" />
              <span>Connect Wallet</span>
            </>
          )}
        </button>
      )}
    </div>
  )
}

export default SimpleWallet
