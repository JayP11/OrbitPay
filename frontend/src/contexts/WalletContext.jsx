import React, { createContext, useContext } from 'react'
import { useWallet as useAptosWallet } from '@aptos-labs/wallet-adapter-react'

const WalletContext = createContext()

export const useWallet = () => {
  const context = useContext(WalletContext)
  if (!context) {
    throw new Error('useWallet must be used within a WalletProvider')
  }
  return context
}

export const WalletProvider = ({ children }) => {
  const { connect, disconnect, account, connected } = useAptosWallet()

  const connectWallet = async () => {
    try {
      console.log('Attempting to connect wallet...')
      await connect()
      console.log('Wallet connected successfully')
    } catch (error) {
      console.error('Failed to connect wallet:', error)
      alert('Failed to connect wallet. Please make sure you have a wallet installed.')
    }
  }

  const disconnectWallet = async () => {
    try {
      await disconnect()
    } catch (error) {
      console.error('Failed to disconnect wallet:', error)
    }
  }

  const value = {
    connected,
    account,
    connectWallet,
    disconnectWallet
  }

  return (
    <WalletContext.Provider value={value}>
      {children}
    </WalletContext.Provider>
  )
}
