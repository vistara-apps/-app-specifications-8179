import { TrendingUp, Activity, Zap, Users } from 'lucide-react'

export default function Dashboard() {
  const stats = [
    { label: 'Total Value Locked', value: '$124,567', change: '+12.5%', icon: TrendingUp, color: 'cyber-accent' },
    { label: 'Active Trading Bots', value: '3', change: '+1', icon: Activity, color: 'cyber-blue' },
    { label: 'DeSci Contributions', value: '47.2 hrs', change: '+8.3 hrs', icon: Zap, color: 'cyber-purple' },
    { label: 'Total Rewards', value: '$3,421', change: '+$234', icon: Users, color: 'cyber-accent' },
  ]

  const recentActivity = [
    { type: 'trade', desc: 'AI Bot executed ETH/USDT trade', time: '2 min ago', profit: '+$45.23' },
    { type: 'desci', desc: 'Contributed 2.5 hrs to Protein Folding', time: '1 hour ago', reward: '+$12.50' },
    { type: 'trade', desc: 'AI Bot executed BTC/USDT trade', time: '3 hours ago', profit: '+$89.12' },
    { type: 'reward', desc: 'Weekly DeSci rewards distributed', time: '1 day ago', reward: '+$156.00' },
  ]

  return (
    <div className="space-y-8">
      {/* Hero Section */}
      <div className="cyber-card bg-gradient-to-br from-cyber-surface via-cyber-surface to-cyber-primary/10 border border-cyber-primary/20">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div>
            <h2 className="text-3xl md:text-4xl font-bold mb-2 bg-gradient-to-r from-cyber-accent to-cyber-blue bg-clip-text text-transparent">
              Welcome to Abstract AI
            </h2>
            <p className="text-cyber-text-secondary text-lg">
              Your intelligent gateway to passive DeFi income
            </p>
          </div>
          <div className="flex gap-3">
            <button className="cyber-button text-cyber-dark">
              Deploy New Bot
            </button>
            <button className="px-6 py-3 rounded-lg border border-cyber-primary/30 hover:bg-cyber-surface transition-all">
              View Analytics
            </button>
          </div>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
        {stats.map((stat, idx) => (
          <div key={idx} className="cyber-card hover:shadow-cyber-glow transition-all cursor-pointer group">
            <div className="flex items-start justify-between mb-4">
              <div className={`p-3 rounded-lg bg-${stat.color}/10`}>
                <stat.icon className={`text-${stat.color}`} size={24} />
              </div>
              <span className={`text-sm font-semibold ${stat.change.startsWith('+') ? 'text-cyber-accent' : 'text-cyber-error'}`}>
                {stat.change}
              </span>
            </div>
            <p className="text-cyber-text-secondary text-sm mb-1">{stat.label}</p>
            <p className="text-2xl md:text-3xl font-bold">{stat.value}</p>
          </div>
        ))}
      </div>

      {/* Recent Activity */}
      <div className="cyber-card">
        <div className="flex items-center justify-between mb-6">
          <h3 className="text-xl font-bold">Recent Activity</h3>
          <button className="text-cyber-accent hover:text-cyber-accent/80 text-sm font-semibold">
            View All →
          </button>
        </div>
        <div className="space-y-4">
          {recentActivity.map((activity, idx) => (
            <div key={idx} className="flex items-center justify-between p-4 rounded-lg bg-cyber-dark/50 hover:bg-cyber-dark transition-all">
              <div className="flex items-center gap-4">
                <div className={`w-10 h-10 rounded-full flex items-center justify-center ${
                  activity.type === 'trade' ? 'bg-cyber-blue/20' :
                  activity.type === 'desci' ? 'bg-cyber-purple/20' :
                  'bg-cyber-accent/20'
                }`}>
                  {activity.type === 'trade' ? '🤖' : activity.type === 'desci' ? '🔬' : '💰'}
                </div>
                <div>
                  <p className="font-semibold">{activity.desc}</p>
                  <p className="text-sm text-cyber-text-secondary">{activity.time}</p>
                </div>
              </div>
              <div className="text-right">
                <p className={`font-bold ${(activity.profit || activity.reward).startsWith('+') ? 'text-cyber-accent' : 'text-cyber-error'}`}>
                  {activity.profit || activity.reward}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Quick Actions */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-6">
        <div className="cyber-card bg-gradient-to-br from-cyber-blue/10 to-transparent border border-cyber-blue/20 hover:shadow-cyber-glow-blue transition-all cursor-pointer">
          <div className="text-4xl mb-4">🤖</div>
          <h4 className="text-lg font-bold mb-2">Deploy AI Trading Bot</h4>
          <p className="text-cyber-text-secondary text-sm mb-4">
            Launch automated trading strategies with 2% max risk
          </p>
          <button className="text-cyber-blue font-semibold hover:underline">
            Get Started →
          </button>
        </div>

        <div className="cyber-card bg-gradient-to-br from-cyber-purple/10 to-transparent border border-cyber-purple/20 hover:shadow-cyber-glow-purple transition-all cursor-pointer">
          <div className="text-4xl mb-4">🔬</div>
          <h4 className="text-lg font-bold mb-2">Contribute to DeSci</h4>
          <p className="text-cyber-text-secondary text-sm mb-4">
            Share compute power and earn rewards for scientific research
          </p>
          <button className="text-cyber-purple font-semibold hover:underline">
            Explore Projects →
          </button>
        </div>

        <div className="cyber-card bg-gradient-to-br from-cyber-accent/10 to-transparent border border-cyber-accent/20 hover:shadow-cyber-glow transition-all cursor-pointer">
          <div className="text-4xl mb-4">💰</div>
          <h4 className="text-lg font-bold mb-2">Claim Rewards</h4>
          <p className="text-cyber-text-secondary text-sm mb-4">
            Withdraw your earned rewards from trading and DeSci
          </p>
          <button className="text-cyber-accent font-semibold hover:underline">
            Claim Now →
          </button>
        </div>
      </div>
    </div>
  )
}