import { Wallet, Menu, X } from 'lucide-react'
import { useState } from 'react'

export default function Header({ walletConnected, walletAddress, onConnect, onDisconnect, activeTab, setActiveTab }) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  const tabs = [
    { id: 'dashboard', label: 'Dashboard', icon: '📊' },
    { id: 'trading', label: 'AI Trading', icon: '🤖' },
    { id: 'desci', label: 'DeSci', icon: '🔬' },
    { id: 'portfolio', label: 'Portfolio', icon: '💰' },
  ]

  return (
    <header className="border-b border-cyber-primary/20 bg-cyber-surface/50 backdrop-blur-lg sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-cyber-accent to-cyber-blue flex items-center justify-center shadow-cyber-glow">
              <span className="text-2xl">⚡</span>
            </div>
            <div>
              <h1 className="text-xl font-bold bg-gradient-to-r from-cyber-accent to-cyber-blue bg-clip-text text-transparent">
                Abstract AI
              </h1>
              <p className="text-xs text-cyber-text-secondary hidden sm:block">Financial Suite</p>
            </div>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-2">
            {walletConnected && tabs.map(tab => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`px-4 py-2 rounded-lg transition-all ${
                  activeTab === tab.id
                    ? 'bg-cyber-primary text-cyber-dark font-semibold shadow-cyber-glow'
                    : 'text-cyber-text-secondary hover:text-cyber-text hover:bg-cyber-surface'
                }`}
              >
                <span className="mr-2">{tab.icon}</span>
                {tab.label}
              </button>
            ))}
          </nav>

          {/* Wallet Button */}
          <div className="flex items-center gap-4">
            {walletConnected ? (
              <div className="flex items-center gap-3">
                <div className="hidden sm:flex items-center gap-2 px-4 py-2 rounded-lg bg-cyber-surface border border-cyber-primary/30">
                  <div className="w-2 h-2 rounded-full bg-cyber-accent animate-pulse"></div>
                  <span className="text-sm font-mono">
                    {walletAddress.slice(0, 6)}...{walletAddress.slice(-4)}
                  </span>
                </div>
                <button
                  onClick={onDisconnect}
                  className="px-4 py-2 rounded-lg bg-cyber-error/20 text-cyber-error hover:bg-cyber-error/30 transition-all"
                >
                  Disconnect
                </button>
              </div>
            ) : (
              <button
                onClick={onConnect}
                className="cyber-button text-cyber-dark flex items-center gap-2"
              >
                <Wallet size={18} />
                <span className="hidden sm:inline">Connect Wallet</span>
              </button>
            )}

            {/* Mobile Menu Button */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden p-2 rounded-lg hover:bg-cyber-surface"
            >
              {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {mobileMenuOpen && walletConnected && (
          <nav className="md:hidden py-4 border-t border-cyber-primary/20">
            {tabs.map(tab => (
              <button
                key={tab.id}
                onClick={() => {
                  setActiveTab(tab.id)
                  setMobileMenuOpen(false)
                }}
                className={`w-full text-left px-4 py-3 rounded-lg transition-all mb-2 ${
                  activeTab === tab.id
                    ? 'bg-cyber-primary text-cyber-dark font-semibold'
                    : 'text-cyber-text-secondary hover:bg-cyber-surface'
                }`}
              >
                <span className="mr-3">{tab.icon}</span>
                {tab.label}
              </button>
            ))}
          </nav>
        )}
      </div>
    </header>
  )
}