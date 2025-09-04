import React from 'react'
import { useWallet as useAptosWallet } from '@aptos-labs/wallet-adapter-react'

const WalletTest = () => {
  const { connect, disconnect, account, connected, wallets } = useAptosWallet()

  return (
    <div className="p-4 bg-gray-100 rounded-lg m-4">
      <h3 className="font-bold mb-2">Wallet Debug Info:</h3>
      <p>Connected: {connected ? 'Yes' : 'No'}</p>
      <p>Account: {account?.address || 'None'}</p>
      <p>Available Wallets: {wallets?.length || 0}</p>
      <button 
        onClick={() => connect()}
        className="bg-blue-500 text-white px-4 py-2 rounded mt-2"
      >
        Test Connect
      </button>
    </div>
  )
}

export default WalletTest
