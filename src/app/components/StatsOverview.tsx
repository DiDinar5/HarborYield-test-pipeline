import { motion } from 'motion/react';
import { DollarSign, TrendingUp, Wallet, Users } from 'lucide-react';

export function StatsOverview() {
  const stats = [
    {
      label: 'Total Value Locked',
      value: '$4.35M',
      change: '+12.5%',
      icon: DollarSign,
      color: 'from-teal-500 to-cyan-600'
    },
    {
      label: 'Average APY',
      value: '9.2%',
      change: '+2.1%',
      icon: TrendingUp,
      color: 'from-purple-500 to-pink-600'
    },
    {
      label: 'Active Vaults',
      value: '3',
      change: 'Live',
      icon: Wallet,
      color: 'from-orange-500 to-red-600'
    },
    {
      label: 'Total Investors',
      value: '2,847',
      change: '+156',
      icon: Users,
      color: 'from-blue-500 to-indigo-600'
    }
  ];

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
      {stats.map((stat, index) => {
        const Icon = stat.icon;
        return (
          <motion.div
            key={stat.label}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
            className="bg-gradient-to-br from-gray-800/50 to-gray-900/50 border border-gray-700/50 rounded-xl p-6 backdrop-blur-sm hover:border-gray-600/50 transition-all"
          >
            <div className="flex items-center justify-between mb-4">
              <div className={`p-3 rounded-lg bg-gradient-to-br ${stat.color}`}>
                <Icon className="h-5 w-5 text-white" />
              </div>
              <span className="text-xs font-semibold text-green-400 bg-green-400/10 px-2 py-1 rounded">
                {stat.change}
              </span>
            </div>
            <p className="text-sm text-gray-400 mb-1">{stat.label}</p>
            <p className="text-2xl font-bold text-white">{stat.value}</p>
          </motion.div>
        );
      })}
    </div>
  );
}
