import { Wallet, TrendingUp, ArrowUpRight, ArrowDownRight, DollarSign } from 'lucide-react';

export default function Portfolio() {
  const assets = [
    { symbol: 'ETH', name: 'Ethereum', balance: '2.45', value: '$4,850.00', change: '+5.2%', positive: true },
    { symbol: 'BTC', name: 'Bitcoin', balance: '0.15', value: '$6,450.00', change: '+3.8%', positive: true },
    { symbol: 'USDC', name: 'USD Coin', balance: '1,150.00', value: '$1,150.00', change: '0.0%', positive: true },
  ];

  const transactions = [
    { type: 'receive', desc: 'AI Bot #1 Profit', amount: '+$125.00', asset: 'USDC', time: '2 min ago', hash: '0x1234...5678' },
    { type: 'send', desc: 'DeSci Contribution', amount: '-$50.00', asset: 'ETH', time: '1 hour ago', hash: '0xabcd...ef01' },
    { type: 'receive', desc: 'DeSci Rewards', amount: '+$45.00', asset: 'USDC', time: '3 hours ago', hash: '0x9876...5432' },
    { type: 'receive', desc: 'AI Bot #2 Profit', amount: '+$89.50', asset: 'USDC', time: '5 hours ago', hash: '0xfedc...ba98' },
  ];

  return (
    <div className="space-y-6 sm:space-y-8">
      {/* Header */}
      <div>
        <h1 className="text-2xl sm:text-3xl font-bold mb-2">Portfolio</h1>
        <p className="text-sm sm:text-base text-text-secondary">
          Track your assets and transaction history
        </p>
      </div>

      {/* Total Balance */}
      <div className="glass-card p-6 sm:p-8 rounded-lg glow-border">
        <div className="flex items-center gap-3 mb-4">
          <div className="w-12 h-12 sm:w-14 sm:h-14 bg-primary/20 rounded-lg flex items-center justify-center">
            <Wallet className="w-6 h-6 sm:w-7 sm:h-7 text-accent" />
          </div>
          <div>
            <p className="text-xs sm:text-sm text-text-secondary">Total Portfolio Value</p>
            <h2 className="text-3xl sm:text-4xl font-bold">$12,450.00</h2>
          </div>
        </div>
        <div className="flex items-center gap-2 text-success">
          <TrendingUp className="w-4 h-4 sm:w-5 sm:h-5" />
          <span className="text-sm sm:text-base font-semibold">+12.5% ($1,380.00)</span>
          <span className="text-xs sm:text-sm text-text-secondary">Last 30 days</span>
        </div>
      </div>

      {/* Assets */}
      <div>
        <h2 className="text-lg sm:text-xl font-bold mb-4 sm:mb-6">Assets</h2>
        <div className="grid grid-cols-1 gap-3 sm:gap-4">
          {assets.map((asset) => (
            <div key={asset.symbol} className="glass-card p-4 sm:p-6 rounded-lg border border-white/10 hover:border-accent/30 transition-all duration-200">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3 sm:gap-4">
                  <div className="w-10 h-10 sm:w-12 sm:h-12 bg-primary/20 rounded-full flex items-center justify-center">
                    <DollarSign className="w-5 h-5 sm:w-6 sm:h-6 text-accent" />
                  </div>
                  <div>
                    <h3 className="text-base sm:text-lg font-bold">{asset.symbol}</h3>
                    <p className="text-xs sm:text-sm text-text-secondary">{asset.name}</p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="text-base sm:text-lg font-bold">{asset.value}</p>
                  <p className="text-xs sm:text-sm text-text-secondary">{asset.balance} {asset.symbol}</p>
                </div>
              </div>
              <div className="mt-3 sm:mt-4 pt-3 sm:pt-4 border-t border-white/10">
                <div className="flex items-center justify-between">
                  <span className="text-xs sm:text-sm text-text-secondary">24h Change</span>
                  <span className={`text-xs sm:text-sm font-semibold flex items-center gap-1 ${
                    asset.positive ? 'text-success' : 'text-error'
                  }`}>
                    {asset.positive ? <ArrowUpRight className="w-3 h-3 sm:w-4 sm:h-4" /> : <ArrowDownRight className="w-3 h-3 sm:w-4 sm:h-4" />}
                    {asset.change}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Recent Transactions */}
      <div>
        <h2 className="text-lg sm:text-xl font-bold mb-4 sm:mb-6">Recent Transactions</h2>
        <div className="glass-card rounded-lg overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-surface/50 border-b border-white/10">
                <tr>
                  <th className="text-left p-3 sm:p-4 text-xs sm:text-sm font-semibold text-text-secondary">Type</th>
                  <th className="text-left p-3 sm:p-4 text-xs sm:text-sm font-semibold text-text-secondary">Description</th>
                  <th className="text-right p-3 sm:p-4 text-xs sm:text-sm font-semibold text-text-secondary">Amount</th>
                  <th className="text-right p-3 sm:p-4 text-xs sm:text-sm font-semibold text-text-secondary hidden sm:table-cell">Time</th>
                </tr>
              </thead>
              <tbody>
                {transactions.map((tx, i) => (
                  <tr key={i} className="border-b border-white/5 hover:bg-surface/30 transition-colors">
                    <td className="p-3 sm:p-4">
                      <div className={`inline-flex items-center gap-2 px-2 sm:px-3 py-1 rounded-full text-xs ${
                        tx.type === 'receive' 
                          ? 'bg-success/20 text-success' 
                          : 'bg-warning/20 text-warning'
                      }`}>
                        {tx.type === 'receive' ? <ArrowDownRight className="w-3 h-3" /> : <ArrowUpRight className="w-3 h-3" />}
                        <span className="hidden sm:inline">{tx.type}</span>
                      </div>
                    </td>
                    <td className="p-3 sm:p-4">
                      <p className="text-xs sm:text-sm font-medium">{tx.desc}</p>
                      <p className="text-xs text-text-secondary mt-1 sm:hidden">{tx.time}</p>
                    </td>
                    <td className="p-3 sm:p-4 text-right">
                      <p className={`text-xs sm:text-sm font-semibold ${
                        tx.type === 'receive' ? 'text-success' : 'text-warning'
                      }`}>
                        {tx.amount}
                      </p>
                      <p className="text-xs text-text-secondary">{tx.asset}</p>
                    </td>
                    <td className="p-3 sm:p-4 text-right hidden sm:table-cell">
                      <p className="text-xs sm:text-sm text-text-secondary">{tx.time}</p>
                      <a 
                        href={`https://explorer.abs.xyz/tx/${tx.hash}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-xs text-accent hover:underline"
                      >
                        {tx.hash}
                      </a>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}