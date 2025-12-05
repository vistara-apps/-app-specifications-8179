import { useState } from 'react'
import { Play, Pause, Settings, TrendingUp, AlertCircle } from 'lucide-react'

export default function TradingBots() {
  const [bots, setBots] = useState([
    {
      id: 1,
      name: 'Conservative ETH Bot',
      status: 'active',
      strategy: 'Mean Reversion',
      allocated: '$25,000',
      profit: '+$1,234',
      profitPercent: '+4.94%',
      trades: 47,
      winRate: '68%',
      risk: 'Low',
    },
    {
      id: 2,
      name: 'BTC Momentum Trader',
      status: 'active',
      strategy: 'Trend Following',
      allocated: '$50,000',
      profit: '+$3,456',
      profitPercent: '+6.91%',
      trades: 89,
      winRate: '72%',
      risk: 'Medium',
    },
    {
      id: 3,
      name: 'Altcoin Scalper',
      status: 'paused',
      strategy: 'Scalping',
      allocated: '$15,000',
      profit: '+$567',
      profitPercent: '+3.78%',
      trades: 234,
      winRate: '64%',
      risk: 'Medium',
    },
  ])

  const [showCreateModal, setShowCreateModal] = useState(false)

  const toggleBotStatus = (id) => {
    setBots(bots.map(bot => 
      bot.id === id 
        ? { ...bot, status: bot.status === 'active' ? 'paused' : 'active' }
        : bot
    ))
  }

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-3xl font-bold mb-2">AI Trading Bots</h2>
          <p className="text-cyber-text-secondary">
            Automated strategies with 2% max risk per trade
          </p>
        </div>
        <button 
          onClick={() => setShowCreateModal(true)}
          className="cyber-button text-cyber-dark"
        >
          + Deploy New Bot
        </button>
      </div>

      {/* Performance Overview */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="cyber-card bg-gradient-to-br from-cyber-accent/10 to-transparent">
          <p className="text-cyber-text-secondary text-sm mb-1">Total Allocated</p>
          <p className="text-2xl font-bold">$90,000</p>
        </div>
        <div className="cyber-card bg-gradient-to-br from-cyber-blue/10 to-transparent">
          <p className="text-cyber-text-secondary text-sm mb-1">Total Profit</p>
          <p className="text-2xl font-bold text-cyber-accent">+$5,257</p>
        </div>
        <div className="cyber-card bg-gradient-to-br from-cyber-purple/10 to-transparent">
          <p className="text-cyber-text-secondary text-sm mb-1">Active Bots</p>
          <p className="text-2xl font-bold">2 / 3</p>
        </div>
        <div className="cyber-card bg-gradient-to-br from-cyber-accent/10 to-transparent">
          <p className="text-cyber-text-secondary text-sm mb-1">Avg Win Rate</p>
          <p className="text-2xl font-bold">68%</p>
        </div>
      </div>

      {/* Bots List */}
      <div className="space-y-4">
        {bots.map(bot => (
          <div key={bot.id} className="cyber-card hover:shadow-cyber-glow transition-all">
            <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6">
              <div className="flex items-start gap-4 flex-1">
                <div className={`w-12 h-12 rounded-lg flex items-center justify-center ${
                  bot.status === 'active' 
                    ? 'bg-cyber-accent/20 animate-pulse-slow' 
                    : 'bg-cyber-text-secondary/20'
                }`}>
                  <TrendingUp className={bot.status === 'active' ? 'text-cyber-accent' : 'text-cyber-text-secondary'} />
                </div>
                <div className="flex-1">
                  <div className="flex items-center gap-3 mb-2">
                    <h3 className="text-xl font-bold">{bot.name}</h3>
                    <span className={`px-3 py-1 rounded-full text-xs font-semibold ${
                      bot.status === 'active' 
                        ? 'bg-cyber-accent/20 text-cyber-accent' 
                        : 'bg-cyber-text-secondary/20 text-cyber-text-secondary'
                    }`}>
                      {bot.status}
                    </span>
                    <span className={`px-3 py-1 rounded-full text-xs font-semibold ${
                      bot.risk === 'Low' 
                        ? 'bg-cyber-accent/20 text-cyber-accent' 
                        : 'bg-cyber-warning/20 text-cyber-warning'
                    }`}>
                      {bot.risk} Risk
                    </span>
                  </div>
                  <p className="text-cyber-text-secondary mb-3">Strategy: {bot.strategy}</p>
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                    <div>
                      <p className="text-xs text-cyber-text-secondary mb-1">Allocated</p>
                      <p className="font-semibold">{bot.allocated}</p>
                    </div>
                    <div>
                      <p className="text-xs text-cyber-text-secondary mb-1">Profit</p>
                      <p className="font-semibold text-cyber-accent">{bot.profit}</p>
                    </div>
                    <div>
                      <p className="text-xs text-cyber-text-secondary mb-1">Trades</p>
                      <p className="font-semibold">{bot.trades}</p>
                    </div>
                    <div>
                      <p className="text-xs text-cyber-text-secondary mb-1">Win Rate</p>
                      <p className="font-semibold">{bot.winRate}</p>
                    </div>
                  </div>
                </div>
              </div>
              <div className="flex items-center gap-3 w-full lg:w-auto">
                <button
                  onClick={() => toggleBotStatus(bot.id)}
                  className={`flex-1 lg:flex-none px-6 py-3 rounded-lg font-semibold transition-all ${
                    bot.status === 'active'
                      ? 'bg-cyber-warning/20 text-cyber-warning hover:bg-cyber-warning/30'
                      : 'cyber-button text-cyber-dark'
                  }`}
                >
                  {bot.status === 'active' ? (
                    <><Pause size={18} className="inline mr-2" />Pause</>
                  ) : (
                    <><Play size={18} className="inline mr-2" />Activate</>
                  )}
                </button>
                <button className="p-3 rounded-lg border border-cyber-primary/30 hover:bg-cyber-surface transition-all">
                  <Settings size={20} />
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Risk Warning */}
      <div className="cyber-card bg-cyber-warning/10 border border-cyber-warning/30">
        <div className="flex items-start gap-4">
          <AlertCircle className="text-cyber-warning flex-shrink-0 mt-1" size={24} />
          <div>
            <h4 className="font-bold text-cyber-warning mb-2">Risk Management Active</h4>
            <p className="text-cyber-text-secondary text-sm">
              All bots are limited to 2% maximum risk per trade. Automated stop-loss and take-profit orders are active. 
              Your capital is protected by smart contract-enforced risk limits.
            </p>
          </div>
        </div>
      </div>

      {/* Create Bot Modal */}
      {showCreateModal && (
        <div className="fixed inset-0 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4 z-50">
          <div className="cyber-card max-w-2xl w-full">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-2xl font-bold">Deploy New Trading Bot</h3>
              <button 
                onClick={() => setShowCreateModal(false)}
                className="p-2 hover:bg-cyber-surface rounded-lg transition-all"
              >
                ✕
              </button>
            </div>
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-semibold mb-2">Bot Name</label>
                <input type="text" className="cyber-input" placeholder="e.g., ETH Scalper" />
              </div>
              <div>
                <label className="block text-sm font-semibold mb-2">Strategy</label>
                <select className="cyber-input">
                  <option>Mean Reversion</option>
                  <option>Trend Following</option>
                  <option>Scalping</option>
                  <option>Arbitrage</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-semibold mb-2">Allocation Amount</label>
                <input type="number" className="cyber-input" placeholder="0.00" />
              </div>
              <div>
                <label className="block text-sm font-semibold mb-2">Risk Level</label>
                <select className="cyber-input">
                  <option>Low (0.5% per trade)</option>
                  <option>Medium (1% per trade)</option>
                  <option>High (2% per trade)</option>
                </select>
              </div>
              <div className="flex gap-3 pt-4">
                <button className="cyber-button text-cyber-dark flex-1">
                  Deploy Bot
                </button>
                <button 
                  onClick={() => setShowCreateModal(false)}
                  className="flex-1 px-6 py-3 rounded-lg border border-cyber-primary/30 hover:bg-cyber-surface transition-all"
                >
                  Cancel
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}