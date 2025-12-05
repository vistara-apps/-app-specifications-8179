import { useState } from 'react'
import { Cpu, Database, Zap, Award } from 'lucide-react'

export default function DeSci() {
  const [contributions, setContributions] = useState([
    {
      id: 1,
      project: 'Protein Folding Research',
      type: 'compute',
      contributed: '47.2 hrs',
      earned: '$156.80',
      status: 'active',
      progress: 68,
    },
    {
      id: 2,
      project: 'Climate Data Analysis',
      type: 'data',
      contributed: '2.3 GB',
      earned: '$89.50',
      status: 'completed',
      progress: 100,
    },
    {
      id: 3,
      project: 'AI Model Training',
      type: 'compute',
      contributed: '23.8 hrs',
      earned: '$78.90',
      status: 'active',
      progress: 45,
    },
  ])

  const availableProjects = [
    {
      id: 4,
      name: 'Cancer Research AI',
      type: 'compute',
      reward: '$3.50/hr',
      participants: 1247,
      description: 'Help train AI models for early cancer detection',
    },
    {
      id: 5,
      name: 'Ocean Microplastics Study',
      type: 'data',
      reward: '$45/GB',
      participants: 892,
      description: 'Contribute environmental sensor data',
    },
    {
      id: 6,
      name: 'Quantum Computing Research',
      type: 'compute',
      reward: '$5.00/hr',
      participants: 2341,
      description: 'Support quantum algorithm development',
    },
  ]

  return (
    <div className="space-y-8">
      {/* Header */}
      <div>
        <h2 className="text-3xl font-bold mb-2">DeSci Contributions</h2>
        <p className="text-cyber-text-secondary">
          Contribute to scientific research and earn rewards
        </p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="cyber-card bg-gradient-to-br from-cyber-purple/10 to-transparent">
          <div className="flex items-center gap-3 mb-2">
            <Cpu className="text-cyber-purple" size={24} />
            <p className="text-cyber-text-secondary text-sm">Total Compute</p>
          </div>
          <p className="text-2xl font-bold">71 hrs</p>
        </div>
        <div className="cyber-card bg-gradient-to-br from-cyber-blue/10 to-transparent">
          <div className="flex items-center gap-3 mb-2">
            <Database className="text-cyber-blue" size={24} />
            <p className="text-cyber-text-secondary text-sm">Data Shared</p>
          </div>
          <p className="text-2xl font-bold">2.3 GB</p>
        </div>
        <div className="cyber-card bg-gradient-to-br from-cyber-accent/10 to-transparent">
          <div className="flex items-center gap-3 mb-2">
            <Zap className="text-cyber-accent" size={24} />
            <p className="text-cyber-text-secondary text-sm">Total Earned</p>
          </div>
          <p className="text-2xl font-bold text-cyber-accent">$325.20</p>
        </div>
        <div className="cyber-card bg-gradient-to-br from-cyber-warning/10 to-transparent">
          <div className="flex items-center gap-3 mb-2">
            <Award className="text-cyber-warning" size={24} />
            <p className="text-cyber-text-secondary text-sm">Active Projects</p>
          </div>
          <p className="text-2xl font-bold">2</p>
        </div>
      </div>

      {/* Active Contributions */}
      <div>
        <h3 className="text-xl font-bold mb-4">Your Contributions</h3>
        <div className="space-y-4">
          {contributions.map(contrib => (
            <div key={contrib.id} className="cyber-card hover:shadow-cyber-glow-purple transition-all">
              <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6">
                <div className="flex items-start gap-4 flex-1 w-full">
                  <div className={`w-12 h-12 rounded-lg flex items-center justify-center ${
                    contrib.type === 'compute' 
                      ? 'bg-cyber-purple/20' 
                      : 'bg-cyber-blue/20'
                  }`}>
                    {contrib.type === 'compute' ? (
                      <Cpu className="text-cyber-purple" />
                    ) : (
                      <Database className="text-cyber-blue" />
                    )}
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-2">
                      <h4 className="text-lg font-bold">{contrib.project}</h4>
                      <span className={`px-3 py-1 rounded-full text-xs font-semibold ${
                        contrib.status === 'active' 
                          ? 'bg-cyber-accent/20 text-cyber-accent' 
                          : 'bg-cyber-blue/20 text-cyber-blue'
                      }`}>
                        {contrib.status}
                      </span>
                    </div>
                    <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 mb-3">
                      <div>
                        <p className="text-xs text-cyber-text-secondary mb-1">Contributed</p>
                        <p className="font-semibold">{contrib.contributed}</p>
                      </div>
                      <div>
                        <p className="text-xs text-cyber-text-secondary mb-1">Earned</p>
                        <p className="font-semibold text-cyber-accent">{contrib.earned}</p>
                      </div>
                      <div>
                        <p className="text-xs text-cyber-text-secondary mb-1">Progress</p>
                        <p className="font-semibold">{contrib.progress}%</p>
                      </div>
                    </div>
                    <div className="w-full bg-cyber-dark rounded-full h-2">
                      <div 
                        className="bg-gradient-to-r from-cyber-purple to-cyber-accent h-2 rounded-full transition-all"
                        style={{ width: `${contrib.progress}%` }}
                      ></div>
                    </div>
                  </div>
                </div>
                <div className="flex gap-3 w-full lg:w-auto">
                  {contrib.status === 'active' && (
                    <button className="flex-1 lg:flex-none px-6 py-3 rounded-lg bg-cyber-warning/20 text-cyber-warning hover:bg-cyber-warning/30 transition-all font-semibold">
                      Pause
                    </button>
                  )}
                  <button className="flex-1 lg:flex-none px-6 py-3 rounded-lg border border-cyber-primary/30 hover:bg-cyber-surface transition-all font-semibold">
                    Details
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Available Projects */}
      <div>
        <h3 className="text-xl font-bold mb-4">Available Projects</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {availableProjects.map(project => (
            <div key={project.id} className="cyber-card hover:shadow-cyber-glow-purple transition-all cursor-pointer group">
              <div className={`w-12 h-12 rounded-lg flex items-center justify-center mb-4 ${
                project.type === 'compute' 
                  ? 'bg-cyber-purple/20' 
                  : 'bg-cyber-blue/20'
              }`}>
                {project.type === 'compute' ? (
                  <Cpu className="text-cyber-purple" size={24} />
                ) : (
                  <Database className="text-cyber-blue" size={24} />
                )}
              </div>
              <h4 className="text-lg font-bold mb-2">{project.name}</h4>
              <p className="text-cyber-text-secondary text-sm mb-4">{project.description}</p>
              <div className="flex items-center justify-between mb-4">
                <div>
                  <p className="text-xs text-cyber-text-secondary">Reward Rate</p>
                  <p className="font-bold text-cyber-accent">{project.reward}</p>
                </div>
                <div className="text-right">
                  <p className="text-xs text-cyber-text-secondary">Participants</p>
                  <p className="font-semibold">{project.participants.toLocaleString()}</p>
                </div>
              </div>
              <button className="w-full cyber-button text-cyber-dark group-hover:shadow-cyber-glow transition-all">
                Join Project
              </button>
            </div>
          ))}
        </div>
      </div>

      {/* Info Banner */}
      <div className="cyber-card bg-gradient-to-r from-cyber-purple/10 via-cyber-blue/10 to-cyber-accent/10 border border-cyber-purple/30">
        <div className="flex items-start gap-4">
          <div className="w-12 h-12 rounded-full bg-cyber-purple/20 flex items-center justify-center flex-shrink-0">
            <Zap className="text-cyber-purple" size={24} />
          </div>
          <div>
            <h4 className="font-bold mb-2">How DeSci Contributions Work</h4>
            <p className="text-cyber-text-secondary text-sm mb-3">
              Share your unused computing power or contribute valuable data to scientific research projects. 
              Earn rewards automatically based on your contribution level. All transactions are gasless via Abstract Global Wallet.
            </p>
            <button className="text-cyber-purple font-semibold hover:underline text-sm">
              Learn More →
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}