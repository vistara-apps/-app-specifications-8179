import { useState } from 'react';
import { ConnectButton } from '@rainbow-me/rainbowkit';
import { useAccount } from 'wagmi';
import { 
  Bot, 
  Microscope, 
  Wallet, 
  TrendingUp, 
  Zap,
  Activity,
  DollarSign,
  Users
} from 'lucide-react';
import Dashboard from './components/Dashboard';
import TradingBots from './components/TradingBots';
import DeSci from './components/DeSci';
import Portfolio from './components/Portfolio';

type Tab = 'dashboard' | 'trading' | 'desci' | 'portfolio';

function App() {
  const { isConnected } = useAccount();
  const [activeTab, setActiveTab] = useState<Tab>('dashboard');

  const tabs = [
    { id: 'dashboard' as Tab, label: 'Dashboard', icon: Activity },
    { id: 'trading' as Tab, label: 'AI Trading', icon: Bot },
    { id: 'desci' as Tab, label: 'DeSci', icon: Microscope },
    { id: 'portfolio' as Tab, label: 'Portfolio', icon: Wallet },
  ];

  return (
    <div className="min-h-screen bg-bg">
      {/* Header */}
      <header className="glass-card border-b border-white/5 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16 sm:h-20">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 sm:w-12 sm:h-12 bg-gradient-to-br from-accent to-primary rounded-lg flex items-center justify-center shadow-glow">
                <Zap className="w-6 h-6 sm:w-7 sm:h-7 text-white" />
              </div>
              <div>
                <h1 className="text-lg sm:text-xl font-bold bg-gradient-to-r from-accent to-primary bg-clip-text text-transparent">
                  Abstract AI
                </h1>
                <p className="text-xs text-text-secondary hidden sm:block">Financial Suite</p>
              </div>
            </div>
            
            <ConnectButton />
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8">
        {!isConnected ? (
          <div className="flex flex-col items-center justify-center min-h-[60vh] text-center px-4">
            <div className="w-20 h-20 sm:w-24 sm:h-24 bg-gradient-to-br from-accent/20 to-primary/20 rounded-full flex items-center justify-center mb-6 animate-pulse-slow">
              <Zap className="w-10 h-10 sm:w-12 sm:h-12 text-accent" />
            </div>
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold mb-4">
              Welcome to Abstract AI Financial Suite
            </h2>
            <p className="text-text-secondary text-base sm:text-lg max-w-2xl mb-8">
              Automated, intelligent financial tools for passive income on Abstract Testnet.
              Connect your wallet to get started.
            </p>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 w-full max-w-4xl mt-8">
              {[
                { icon: Bot, label: 'AI Trading', desc: 'Automated cycles' },
                { icon: Microscope, label: 'DeSci', desc: 'Earn rewards' },
                { icon: TrendingUp, label: 'Analytics', desc: 'Real-time data' },
                { icon: Users, label: 'Community', desc: 'Join network' },
              ].map((feature, i) => (
                <div key={i} className="glass-card p-4 sm:p-6 rounded-lg glow-border hover:shadow-glow transition-all duration-300">
                  <feature.icon className="w-8 h-8 sm:w-10 sm:h-10 text-accent mb-3 mx-auto" />
                  <h3 className="font-semibold mb-1 text-sm sm:text-base">{feature.label}</h3>
                  <p className="text-xs sm:text-sm text-text-secondary">{feature.desc}</p>
                </div>
              ))}
            </div>
          </div>
        ) : (
          <>
            {/* Navigation Tabs */}
            <div className="glass-card rounded-lg p-2 mb-6 sm:mb-8 overflow-x-auto">
              <div className="flex gap-2 min-w-max sm:min-w-0">
                {tabs.map((tab) => (
                  <button
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id)}
                    className={`flex items-center gap-2 px-4 sm:px-6 py-2 sm:py-3 rounded-md transition-all duration-200 whitespace-nowrap ${
                      activeTab === tab.id
                        ? 'bg-primary text-white shadow-button'
                        : 'text-text-secondary hover:text-text hover:bg-surface/50'
                    }`}
                  >
                    <tab.icon className="w-4 h-4 sm:w-5 sm:h-5" />
                    <span className="text-sm sm:text-base font-medium">{tab.label}</span>
                  </button>
                ))}
              </div>
            </div>

            {/* Tab Content */}
            <div className="animate-in fade-in duration-300">
              {activeTab === 'dashboard' && <Dashboard />}
              {activeTab === 'trading' && <TradingBots />}
              {activeTab === 'desci' && <DeSci />}
              {activeTab === 'portfolio' && <Portfolio />}
            </div>
          </>
        )}
      </main>

      {/* Footer */}
      <footer className="glass-card border-t border-white/5 mt-12 sm:mt-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
            <p className="text-xs sm:text-sm text-text-secondary text-center sm:text-left">
              © 2024 Abstract AI Financial Suite. Built on Abstract Testnet.
            </p>
            <div className="flex items-center gap-4 sm:gap-6">
              <a href="https://docs.abs.xyz" target="_blank" rel="noopener noreferrer" className="text-xs sm:text-sm text-text-secondary hover:text-accent transition-colors">
                Docs
              </a>
              <a href="https://explorer.abs.xyz" target="_blank" rel="noopener noreferrer" className="text-xs sm:text-sm text-text-secondary hover:text-accent transition-colors">
                Explorer
              </a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;