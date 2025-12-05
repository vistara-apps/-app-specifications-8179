import { useState } from 'react';
import { Bot, Play, Pause, Settings, TrendingUp, AlertCircle, Plus } from 'lucide-react';

interface TradingBot {
  id: string;
  name: string;
  strategy: string;
  status: 'active' | 'paused' | 'stopped';
  allocation: string;
  profit: string;
  profitPercent: string;
  trades: number;
  winRate: string;
}

export default function TradingBots() {
  const [bots, setBots] = useState<TradingBot[]>([
    {
      id: '1',
      name: 'BTC Cycle Master',
      strategy: 'Mean Reversion',
      status: 'active',
      allocation: '$5,000',
      profit: '+$625.00',
      profitPercent: '+12.5%',
      trades: 47,
      winRate: '68%'
    },
    {
      id: '2',
      name: 'ETH Momentum',
      strategy: 'Trend Following',
      status: 'active',
      allocation: '$3,500',
      profit: '+$420.00',
      profitPercent: '+12.0%',
      trades: 32,
      winRate: '72%'
    },
    {
      id: '3',
      name: 'Multi-Asset Arbitrage',
      strategy: 'Arbitrage',
      status: 'paused',
      allocation: '$2,000',
      profit: '+$180.00',
      profitPercent: '+9.0%',
      trades: 18,
      winRate: '61%'
    },
  ]);

  const [showCreateModal, setShowCreateModal] = useState(false);

  const toggleBotStatus = (id: string) => {
    setBots(bots.map(bot => {
      if (bot.id === id) {
        return {
          ...bot,
          status: bot.status === 'active' ? 'paused' : 'active'
        };
      }
      return bot;
    }));
  };

  return (
    <div className="space-y-6 sm:space-y-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold mb-2">AI Trading Bots</h1>
          <p className="text-sm sm:text-base text-text-secondary">
            Automated trading strategies powered by AI
          </p>
        </div>
        <button 
          onClick={() => setShowCreateModal(true)}
          className="btn-primary w-full sm:w-auto text-sm sm:text-base"
        >
          <Plus className="w-4 h-4 sm:w-5 sm:h-5 inline mr-2" />
          Create New Bot
        </button>
      </div>

      {/* Performance Overview */}
      <div className="glass-card p-4 sm:p-6 rounded-lg glow-border">
        <h2 className="text-lg sm:text-xl font-bold mb-4 sm:mb-6 flex items-center gap-2">
          <TrendingUp className="w-5 h-5 sm:w-6 sm:h-6 text-accent" />
          Overall Performance
        </h2>
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
          <div>
            <p className="text-xs sm:text-sm text-text-secondary mb-1">Total Allocated</p>
            <p className="text-xl sm:text-2xl font-bold">$10,500</p>
          </div>
          <div>
            <p className="text-xs sm:text-sm text-text-secondary mb-1">Total Profit</p>
            <p className="text-xl sm:text-2xl font-bold text-success">+$1,225</p>
          </div>
          <div>
            <p className="text-xs sm:text-sm text-text-secondary mb-1">Avg Win Rate</p>
            <p className="text-xl sm:text-2xl font-bold">67%</p>
          </div>
          <div>
            <p className="text-xs sm:text-sm text-text-secondary mb-1">Active Bots</p>
            <p className="text-xl sm:text-2xl font-bold">2/3</p>
          </div>
        </div>
      </div>

      {/* Bots List */}
      <div className="grid grid-cols-1 gap-4 sm:gap-6">
        {bots.map((bot) => (
          <div key={bot.id} className="glass-card p-4 sm:p-6 rounded-lg border border-white/10 hover:border-accent/30 transition-all duration-200">
            <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 mb-4 sm:mb-6">
              <div className="flex items-start gap-3 sm:gap-4">
                <div className={`w-12 h-12 sm:w-14 sm:h-14 rounded-lg flex items-center justify-center ${
                  bot.status === 'active' ? 'bg-success/20' : 'bg-surface'
                }`}>
                  <Bot className={`w-6 h-6 sm:w-7 sm:h-7 ${
                    bot.status === 'active' ? 'text-success' : 'text-text-secondary'
                  }`} />
                </div>
                <div>
                  <h3 className="text-base sm:text-lg font-bold mb-1">{bot.name}</h3>
                  <p className="text-xs sm:text-sm text-text-secondary">{bot.strategy} Strategy</p>
                  <span className={`inline-block mt-2 px-2 sm:px-3 py-1 rounded-full text-xs ${
                    bot.status === 'active' 
                      ? 'bg-success/20 text-success' 
                      : 'bg-warning/20 text-warning'
                  }`}>
                    {bot.status.charAt(0).toUpperCase() + bot.status.slice(1)}
                  </span>
                </div>
              </div>
              
              <div className="flex gap-2 sm:gap-3">
                <button
                  onClick={() => toggleBotStatus(bot.id)}
                  className="btn-secondary flex-1 sm:flex-none text-sm sm:text-base"
                >
                  {bot.status === 'active' ? (
                    <>
                      <Pause className="w-4 h-4 sm:w-5 sm:h-5 inline mr-2" />
                      Pause
                    </>
                  ) : (
                    <>
                      <Play className="w-4 h-4 sm:w-5 sm:h-5 inline mr-2" />
                      Resume
                    </>
                  )}
                </button>
                <button className="btn-secondary px-3 sm:px-4">
                  <Settings className="w-4 h-4 sm:w-5 sm:h-5" />
                </button>
              </div>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-4">
              <div className="bg-surface/50 p-3 sm:p-4 rounded-lg">
                <p className="text-xs text-text-secondary mb-1">Allocation</p>
                <p className="text-sm sm:text-base font-semibold">{bot.allocation}</p>
              </div>
              <div className="bg-surface/50 p-3 sm:p-4 rounded-lg">
                <p className="text-xs text-text-secondary mb-1">Profit</p>
                <p className="text-sm sm:text-base font-semibold text-success">{bot.profit}</p>
                <p className="text-xs text-success">{bot.profitPercent}</p>
              </div>
              <div className="bg-surface/50 p-3 sm:p-4 rounded-lg">
                <p className="text-xs text-text-secondary mb-1">Trades</p>
                <p className="text-sm sm:text-base font-semibold">{bot.trades}</p>
              </div>
              <div className="bg-surface/50 p-3 sm:p-4 rounded-lg">
                <p className="text-xs text-text-secondary mb-1">Win Rate</p>
                <p className="text-sm sm:text-base font-semibold">{bot.winRate}</p>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Info Banner */}
      <div className="glass-card p-4 sm:p-6 rounded-lg border border-accent/30 bg-accent/5">
        <div className="flex items-start gap-3 sm:gap-4">
          <AlertCircle className="w-5 h-5 sm:w-6 sm:h-6 text-accent flex-shrink-0 mt-0.5" />
          <div>
            <h3 className="font-semibold mb-2 text-sm sm:text-base">Gasless Trading on Abstract</h3>
            <p className="text-xs sm:text-sm text-text-secondary">
              All bot transactions are executed gaslessly through Abstract Global Wallet's account abstraction. 
              You never need to worry about gas fees or transaction management.
            </p>
          </div>
        </div>
      </div>

      {/* Create Bot Modal */}
      {showCreateModal && (
        <div className="fixed inset-0 bg-black/80 backdrop-blur-sm flex items-center justify-center z-50 p-4">
          <div className="glass-card p-6 sm:p-8 rounded-lg max-w-md w-full">
            <h2 className="text-xl sm:text-2xl font-bold mb-6">Create Trading Bot</h2>
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium mb-2">Bot Name</label>
                <input 
                  type="text" 
                  placeholder="My Trading Bot"
                  className="w-full bg-surface border border-white/10 rounded-lg px-4 py-3 text-sm focus:outline-none focus:border-accent"
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-2">Strategy</label>
                <select className="w-full bg-surface border border-white/10 rounded-lg px-4 py-3 text-sm focus:outline-none focus:border-accent">
                  <option>Mean Reversion</option>
                  <option>Trend Following</option>
                  <option>Arbitrage</option>
                  <option>Market Making</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium mb-2">Allocation ($)</label>
                <input 
                  type="number" 
                  placeholder="1000"
                  className="w-full bg-surface border border-white/10 rounded-lg px-4 py-3 text-sm focus:outline-none focus:border-accent"
                />
              </div>
              <div className="flex gap-3 pt-4">
                <button 
                  onClick={() => setShowCreateModal(false)}
                  className="btn-secondary flex-1"
                >
                  Cancel
                </button>
                <button 
                  onClick={() => setShowCreateModal(false)}
                  className="btn-primary flex-1"
                >
                  Create Bot
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}