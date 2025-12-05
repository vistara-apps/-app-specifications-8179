import { useState } from 'react'
import Header from './components/Header'
import Dashboard from './components/Dashboard'
import TradingBots from './components/TradingBots'
import DeSci from './components/DeSci'
import Portfolio from './components/Portfolio'

function App() {
  const [activeTab, setActiveTab] = useState('dashboard')
  const [walletConnected, setWalletConnected] = useState(false)
  const [walletAddress, setWalletAddress] = useState('')

  const handleConnect = () => {
    // Simulate AGW connection
    const mockAddress = '0x71b6EC9f0b8EC369F8f1A61a63439d3378aAe834'
    setWalletAddress(mockAddress)
    setWalletConnected(true)
  }

  const handleDisconnect = () => {
    setWalletAddress('')
    setWalletConnected(false)
  }

  return (
    <div className="min-h-screen bg-cyber-dark">
      <Header 
        walletConnected={walletConnected}
        walletAddress={walletAddress}
        onConnect={handleConnect}
        onDisconnect={handleDisconnect}
        activeTab={activeTab}
        setActiveTab={setActiveTab}
      />
      
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {!walletConnected ? (
          <div className="flex flex-col items-center justify-center min-h-[60vh] text-center">
            <div className="cyber-card max-w-md w-full">
              <div className="w-20 h-20 mx-auto mb-6 rounded-full bg-gradient-to-br from-cyber-accent to-cyber-blue flex items-center justify-center animate-pulse-slow">
                <svg className="w-10 h-10 text-cyber-dark" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                </svg>
              </div>
              <h2 className="text-3xl font-bold mb-4 bg-gradient-to-r from-cyber-accent to-cyber-blue bg-clip-text text-transparent">
                Connect Your Wallet
              </h2>
              <p className="text-cyber-text-secondary mb-8">
                Connect with Abstract Global Wallet to access AI-powered trading and DeSci features
              </p>
              <button 
                onClick={handleConnect}
                className="cyber-button w-full text-cyber-dark font-semibold"
              >
                Connect with AGW
              </button>
              <div className="mt-6 flex items-center justify-center gap-4 text-sm text-cyber-text-secondary">
                <span className="flex items-center gap-2">
                  <div className="w-2 h-2 rounded-full bg-cyber-accent animate-pulse"></div>
                  Gasless Transactions
                </span>
                <span className="flex items-center gap-2">
                  <div className="w-2 h-2 rounded-full bg-cyber-blue animate-pulse"></div>
                  Social Login
                </span>
              </div>
            </div>
          </div>
        ) : (
          <>
            {activeTab === 'dashboard' && <Dashboard />}
            {activeTab === 'trading' && <TradingBots />}
            {activeTab === 'desci' && <DeSci />}
            {activeTab === 'portfolio' && <Portfolio />}
          </>
        )}
      </main>
    </div>
  )
}

export default App