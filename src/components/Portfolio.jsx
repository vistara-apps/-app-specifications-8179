import { TrendingUp, TrendingDown, DollarSign, PieChart } from 'lucide-react'

export default function Portfolio() {
  const assets = [
    { symbol: 'ETH', name: 'Ethereum', balance: '12.5', value: '$23,450', change: '+5.2%', allocation: 45 },
    { symbol: 'BTC', name: 'Bitcoin', balance: '0.85', value: '$34,200', change: '+3.8%', allocation: 35 },
    { symbol: 'USDT', name: 'Tether', balance: '15,000', value: '$15,000', change: '0.0%', allocation: 15 },
    { symbol: 'MATIC', name: 'Polygon', balance: '8,500', value: '$5,100', change: '-2.1%', allocation: 5 },
  ]

  const transactions = [
    { type: 'deposit', asset: 'ETH', amount: '2.5', value: '$4,690', time: '2 hours ago', status: 'confirmed' },
    { type: 'trade', asset: 'BTC/USDT', amount: '0.15', value: '$6,030', time: '5 hours ago', status: 'confirmed' },
    { type: 'reward', asset: 'USDT', amount: '156', value: '$156', time: '1 day ago', status: 'confirmed' },
    { type: 'withdrawal', asset: 'MATIC', amount: '1,200', value: '$720', time: '2 days ago', status: 'confirmed' },
  ]

  return (
    <div className="space-y-8">
      {/* Header */}
      <div>
        <h2 className="text-3xl font-bold mb-2">Portfolio</h2>
        <p className="text-cyber-text-secondary">
          Track your assets and transaction history
        </p>
      </div>

      {/* Total Value */}
      <div className="cyber-card bg-gradient-to-br from-cyber-accent/10 via-cyber-blue/10 to-cyber-purple/10 border border-cyber-accent/30">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div>
            <p className="text-cyber-text-secondary mb-2">Total Portfolio Value</p>
            <h3 className="text-4xl md:text-5xl font-bold mb-2">$77,750</h3>
            <div className="flex items-center gap-2">
              <TrendingUp className="text-cyber-accent" size={20} />
              <span className="text-cyber-accent font-semibold">+$3,421 (4.6%)</span>
              <span className="text-cyber-text-secondary text-sm">Last 24h</span>
            </div>
          </div>
          <div className="flex gap-3">
            <button className="cyber-button text-cyber-dark">
              Deposit
            </button>
            <button className="px-6 py-3 rounded-lg border border-cyber-primary/30 hover:bg-cyber-surface transition-all font-semibold">
              Withdraw
            </button>
          </div>
        </div>
      </div>

      {/* Quick Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="cyber-card">
          <div className="flex items-center gap-3 mb-2">
            <DollarSign className="text-cyber-accent" size={20} />
            <p className="text-cyber-text-secondary text-sm">Trading Profit</p>
          </div>
          <p className="text-2xl font-bold text-cyber-accent">+$5,257</p>
        </div>
        <div className="cyber-card">
          <div className="flex items-center gap-3 mb-2">
            <DollarSign className="text-cyber-purple" size={20} />
            <p className="text-cyber-text-secondary text-sm">DeSci Rewards</p>
          </div>
          <p className="text-2xl font-bold text-cyber-purple">+$325</p>
        </div>
        <div className="cyber-card">
          <div className="flex items-center gap-3 mb-2">
            <PieChart className="text-cyber-blue" size={20} />
            <p className="text-cyber-text-secondary text-sm">Assets</p>
          </div>
          <p className="text-2xl font-bold">4</p>
        </div>
        <div className="cyber-card">
          <div className="flex items-center gap-3 mb-2">
            <TrendingUp className="text-cyber-accent" size={20} />
            <p className="text-cyber-text-secondary text-sm">24h Change</p>
          </div>
          <p className="text-2xl font-bold text-cyber-accent">+4.6%</p>
        </div>
      </div>

      {/* Assets */}
      <div>
        <h3 className="text-xl font-bold mb-4">Your Assets</h3>
        <div className="space-y-3">
          {assets.map((asset, idx) => (
            <div key={idx} className="cyber-card hover:shadow-cyber-glow transition-all">
              <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                <div className="flex items-center gap-4 flex-1">
                  <div className="w-12 h-12 rounded-full bg-gradient-to-br from-cyber-accent to-cyber-blue flex items-center justify-center font-bold">
                    {asset.symbol.slice(0, 2)}
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-1">
                      <h4 className="font-bold text-lg">{asset.symbol}</h4>
                      <span className="text-cyber-text-secondary text-sm">{asset.name}</span>
                    </div>
                    <div className="flex items-center gap-4">
                      <p className="text-cyber-text-secondary text-sm">
                        {asset.balance} {asset.symbol}
                      </p>
                      <div className="w-full max-w-xs bg-cyber-dark rounded-full h-2">
                        <div 
                          className="bg-gradient-to-r from-cyber-accent to-cyber-blue h-2 rounded-full"
                          style={{ width: `${asset.allocation}%` }}
                        ></div>
                      </div>
                      <span className="text-xs text-cyber-text-secondary">{asset.allocation}%</span>
                    </div>
                  </div>
                </div>
                <div className="text-right">
                  <p className="font-bold text-lg mb-1">{asset.value}</p>
                  <p className={`text-sm font-semibold ${
                    asset.change.startsWith('+') ? 'text-cyber-accent' : 
                    asset.change.startsWith('-') ? 'text-cyber-error' : 
                    'text-cyber-text-secondary'
                  }`}>
                    {asset.change}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Transaction History */}
      <div>
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-xl font-bold">Recent Transactions</h3>
          <button className="text-cyber-accent hover:text-cyber-accent/80 text-sm font-semibold">
            View All →
          </button>
        </div>
        <div className="space-y-3">
          {transactions.map((tx, idx) => (
            <div key={idx} className="cyber-card hover:bg-cyber-dark/50 transition-all">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-4">
                  <div className={`w-10 h-10 rounded-full flex items-center justify-center ${
                    tx.type === 'deposit' ? 'bg-cyber-accent/20' :
                    tx.type === 'trade' ? 'bg-cyber-blue/20' :
                    tx.type === 'reward' ? 'bg-cyber-purple/20' :
                    'bg-cyber-warning/20'
                  }`}>
                    {tx.type === 'deposit' ? '↓' : 
                     tx.type === 'trade' ? '↔' :
                     tx.type === 'reward' ? '★' : '↑'}
                  </div>
                  <div>
                    <p className="font-semibold capitalize">{tx.type}</p>
                    <p className="text-sm text-cyber-text-secondary">{tx.asset}</p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="font-semibold">{tx.amount} {tx.asset.split('/')[0]}</p>
                  <p className="text-sm text-cyber-text-secondary">{tx.value}</p>
                </div>
                <div className="text-right hidden sm:block">
                  <p className="text-sm text-cyber-text-secondary">{tx.time}</p>
                  <span className="inline-block px-2 py-1 rounded text-xs bg-cyber-accent/20 text-cyber-accent">
                    {tx.status}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}