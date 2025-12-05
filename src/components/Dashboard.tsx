import { TrendingUp, Bot, Microscope, DollarSign, Activity, Zap } from 'lucide-react';

export default function Dashboard() {
  const stats = [
    { label: 'Total Portfolio', value: '$12,450.00', change: '+12.5%', icon: DollarSign, positive: true },
    { label: 'Active Bots', value: '3', change: '2 profitable', icon: Bot, positive: true },
    { label: 'DeSci Rewards', value: '$245.00', change: '+8.2%', icon: Microscope, positive: true },
    { label: 'Monthly ROI', value: '18.4%', change: '+3.1%', icon: TrendingUp, positive: true },
  ];

  const recentActivity = [
    { type: 'trade', desc: 'AI Bot #1 executed BTC cycle', amount: '+$125.00', time: '2 min ago', status: 'success' },
    { type: 'desci', desc: 'Compute contribution to Project Alpha', amount: '+15 tokens', time: '1 hour ago', status: 'success' },
    { type: 'trade', desc: 'AI Bot #2 executed ETH cycle', amount: '+$89.50', time: '3 hours ago', status: 'success' },
    { type: 'reward', desc: 'DeSci monthly rewards distributed', amount: '+$45.00', time: '1 day ago', status: 'success' },
  ];

  return (
    <div className="space-y-6 sm:space-y-8">
      {/* Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
        {stats.map((stat, i) => (
          <div key={i} className="glass-card p-4 sm:p-6 rounded-lg glow-border hover:shadow-glow transition-all duration-300">
            <div className="flex items-start justify-between mb-3 sm:mb-4">
              <div className="w-10 h-10 sm:w-12 sm:h-12 bg-primary/20 rounded-lg flex items-center justify-center">
                <stat.icon className="w-5 h-5 sm:w-6 sm:h-6 text-accent" />
              </div>
              <span className={`text-xs sm:text-sm font-medium ${stat.positive ? 'text-success' : 'text-error'}`}>
                {stat.change}
              </span>
            </div>
            <h3 className="text-xl sm:text-2xl font-bold mb-1">{stat.value}</h3>
            <p className="text-xs sm:text-sm text-text-secondary">{stat.label}</p>
          </div>
        ))}
      </div>

      {/* Quick Actions */}
      <div className="glass-card p-4 sm:p-6 rounded-lg">
        <h2 className="text-lg sm:text-xl font-bold mb-4 sm:mb-6 flex items-center gap-2">
          <Zap className="w-5 h-5 sm:w-6 sm:h-6 text-accent" />
          Quick Actions
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-4">
          <button className="btn-primary text-sm sm:text-base">
            <Bot className="w-4 h-4 sm:w-5 sm:h-5 inline mr-2" />
            Create Trading Bot
          </button>
          <button className="btn-secondary text-sm sm:text-base">
            <Microscope className="w-4 h-4 sm:w-5 sm:h-5 inline mr-2" />
            Browse DeSci Projects
          </button>
          <button className="btn-secondary text-sm sm:text-base">
            <TrendingUp className="w-4 h-4 sm:w-5 sm:h-5 inline mr-2" />
            View Analytics
          </button>
        </div>
      </div>

      {/* Recent Activity */}
      <div className="glass-card p-4 sm:p-6 rounded-lg">
        <h2 className="text-lg sm:text-xl font-bold mb-4 sm:mb-6 flex items-center gap-2">
          <Activity className="w-5 h-5 sm:w-6 sm:h-6 text-accent" />
          Recent Activity
        </h2>
        <div className="space-y-3 sm:space-y-4">
          {recentActivity.map((activity, i) => (
            <div key={i} className="flex flex-col sm:flex-row sm:items-center justify-between p-3 sm:p-4 bg-surface/50 rounded-lg border border-white/5 hover:border-accent/30 transition-all duration-200 gap-2 sm:gap-0">
              <div className="flex-1">
                <p className="text-sm sm:text-base font-medium mb-1">{activity.desc}</p>
                <p className="text-xs sm:text-sm text-text-secondary">{activity.time}</p>
              </div>
              <div className="flex items-center gap-3 sm:gap-4">
                <span className="text-sm sm:text-base font-semibold text-success">{activity.amount}</span>
                <span className="px-2 sm:px-3 py-1 bg-success/20 text-success text-xs rounded-full">
                  {activity.status}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}