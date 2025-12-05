import { useState } from 'react';
import { Microscope, Cpu, Database, TrendingUp, Users, Award } from 'lucide-react';

interface DeSciProject {
  id: string;
  name: string;
  description: string;
  category: string;
  participants: number;
  rewardRate: string;
  totalRewards: string;
  status: 'active' | 'completed';
}

export default function DeSci() {
  const [projects] = useState<DeSciProject[]>([
    {
      id: '1',
      name: 'Protein Folding AI',
      description: 'Contribute compute power to train AI models for protein structure prediction',
      category: 'Computational Biology',
      participants: 1247,
      rewardRate: '0.05 tokens/hour',
      totalRewards: '$12,450',
      status: 'active'
    },
    {
      id: '2',
      name: 'Climate Data Analysis',
      description: 'Share anonymized environmental data to improve climate change models',
      category: 'Environmental Science',
      participants: 892,
      rewardRate: '0.03 tokens/MB',
      totalRewards: '$8,920',
      status: 'active'
    },
    {
      id: '3',
      name: 'Drug Discovery ML',
      description: 'Train machine learning models for novel drug compound identification',
      category: 'Pharmaceutical Research',
      participants: 2103,
      rewardRate: '0.08 tokens/hour',
      totalRewards: '$21,030',
      status: 'active'
    },
  ]);

  const [myContributions] = useState({
    totalEarned: '$245.00',
    computeHours: 156,
    dataShared: '2.4 GB',
    activeProjects: 2
  });

  return (
    <div className="space-y-6 sm:space-y-8">
      {/* Header */}
      <div>
        <h1 className="text-2xl sm:text-3xl font-bold mb-2">DeSci Contributions</h1>
        <p className="text-sm sm:text-base text-text-secondary">
          Contribute to scientific research and earn rewards
        </p>
      </div>

      {/* My Contributions Stats */}
      <div className="glass-card p-4 sm:p-6 rounded-lg glow-border">
        <h2 className="text-lg sm:text-xl font-bold mb-4 sm:mb-6 flex items-center gap-2">
          <Award className="w-5 h-5 sm:w-6 sm:h-6 text-accent" />
          My Contributions
        </h2>
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
          <div>
            <p className="text-xs sm:text-sm text-text-secondary mb-1">Total Earned</p>
            <p className="text-xl sm:text-2xl font-bold text-success">{myContributions.totalEarned}</p>
          </div>
          <div>
            <p className="text-xs sm:text-sm text-text-secondary mb-1">Compute Hours</p>
            <p className="text-xl sm:text-2xl font-bold">{myContributions.computeHours}</p>
          </div>
          <div>
            <p className="text-xs sm:text-sm text-text-secondary mb-1">Data Shared</p>
            <p className="text-xl sm:text-2xl font-bold">{myContributions.dataShared}</p>
          </div>
          <div>
            <p className="text-xs sm:text-sm text-text-secondary mb-1">Active Projects</p>
            <p className="text-xl sm:text-2xl font-bold">{myContributions.activeProjects}</p>
          </div>
        </div>
      </div>

      {/* Available Projects */}
      <div>
        <h2 className="text-lg sm:text-xl font-bold mb-4 sm:mb-6">Available Projects</h2>
        <div className="grid grid-cols-1 gap-4 sm:gap-6">
          {projects.map((project) => (
            <div key={project.id} className="glass-card p-4 sm:p-6 rounded-lg border border-white/10 hover:border-accent/30 transition-all duration-200">
              <div className="flex flex-col lg:flex-row lg:items-start justify-between gap-4 mb-4">
                <div className="flex items-start gap-3 sm:gap-4 flex-1">
                  <div className="w-12 h-12 sm:w-14 sm:h-14 bg-primary/20 rounded-lg flex items-center justify-center flex-shrink-0">
                    <Microscope className="w-6 h-6 sm:w-7 sm:h-7 text-accent" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <h3 className="text-base sm:text-lg font-bold mb-1">{project.name}</h3>
                    <p className="text-xs sm:text-sm text-text-secondary mb-2">{project.category}</p>
                    <p className="text-xs sm:text-sm text-text-secondary">{project.description}</p>
                  </div>
                </div>
                <button className="btn-primary w-full lg:w-auto text-sm sm:text-base whitespace-nowrap">
                  Contribute Now
                </button>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-4 pt-4 border-t border-white/10">
                <div className="flex items-center gap-2">
                  <Users className="w-4 h-4 text-text-secondary" />
                  <div>
                    <p className="text-xs text-text-secondary">Participants</p>
                    <p className="text-sm font-semibold">{project.participants.toLocaleString()}</p>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <TrendingUp className="w-4 h-4 text-text-secondary" />
                  <div>
                    <p className="text-xs text-text-secondary">Reward Rate</p>
                    <p className="text-sm font-semibold">{project.rewardRate}</p>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <Award className="w-4 h-4 text-text-secondary" />
                  <div>
                    <p className="text-xs text-text-secondary">Total Rewards</p>
                    <p className="text-sm font-semibold text-success">{project.totalRewards}</p>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <div className={`w-2 h-2 rounded-full ${
                    project.status === 'active' ? 'bg-success' : 'bg-text-secondary'
                  }`} />
                  <div>
                    <p className="text-xs text-text-secondary">Status</p>
                    <p className="text-sm font-semibold capitalize">{project.status}</p>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Contribution Types */}
      <div className="glass-card p-4 sm:p-6 rounded-lg">
        <h2 className="text-lg sm:text-xl font-bold mb-4 sm:mb-6">How to Contribute</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6">
          <div className="bg-surface/50 p-4 sm:p-6 rounded-lg border border-white/10">
            <Cpu className="w-8 h-8 sm:w-10 sm:h-10 text-accent mb-3 sm:mb-4" />
            <h3 className="text-base sm:text-lg font-bold mb-2">Share Compute Power</h3>
            <p className="text-xs sm:text-sm text-text-secondary mb-4">
              Contribute your device's idle processing power to train AI models and run simulations.
            </p>
            <ul className="text-xs sm:text-sm text-text-secondary space-y-2">
              <li>• Earn rewards per compute hour</li>
              <li>• Runs in background</li>
              <li>• Minimal impact on performance</li>
            </ul>
          </div>
          <div className="bg-surface/50 p-4 sm:p-6 rounded-lg border border-white/10">
            <Database className="w-8 h-8 sm:w-10 sm:h-10 text-accent mb-3 sm:mb-4" />
            <h3 className="text-base sm:text-lg font-bold mb-2">Share Data</h3>
            <p className="text-xs sm:text-sm text-text-secondary mb-4">
              Contribute anonymized data to scientific research projects while maintaining privacy.
            </p>
            <ul className="text-xs sm:text-sm text-text-secondary space-y-2">
              <li>• Earn rewards per data unit</li>
              <li>• Full anonymization</li>
              <li>• You control what to share</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}