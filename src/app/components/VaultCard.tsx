import { motion } from 'motion/react';
import { TrendingUp, MapPin, Lock, DollarSign } from 'lucide-react';
import { RWAVault } from '@/lib/mockData';
import { ImageWithFallback } from '@/app/components/figma/ImageWithFallback';

interface VaultCardProps {
  vault: RWAVault;
  onDeposit: (vault: RWAVault) => void;
}

export function VaultCard({ vault, onDeposit }: VaultCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      whileHover={{ y: -8, transition: { duration: 0.2 } }}
      className="group relative overflow-hidden rounded-2xl bg-gradient-to-br from-gray-800/50 to-gray-900/50 border border-gray-700/50 backdrop-blur-sm hover:border-teal-500/50 transition-all"
    >
      {/* Image */}
      <div className="relative h-48 overflow-hidden">
        <ImageWithFallback
          src={vault.image}
          alt={vault.name}
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-gray-900 via-gray-900/50 to-transparent" />
        
        {/* APY Badge */}
        <div className="absolute top-4 right-4 px-3 py-1.5 rounded-full bg-teal-500/90 backdrop-blur-sm">
          <div className="flex items-center gap-1">
            <TrendingUp className="h-3 w-3 text-white" />
            <span className="text-sm font-bold text-white">{vault.apy}% APY</span>
          </div>
        </div>

        {/* Type Badge */}
        <div className="absolute top-4 left-4 px-3 py-1 rounded-full bg-gray-900/80 backdrop-blur-sm border border-gray-700">
          <span className="text-xs font-semibold text-gray-300">{vault.type}</span>
        </div>
      </div>

      {/* Content */}
      <div className="p-6 space-y-4">
        <div>
          <h3 className="text-xl font-bold text-white mb-2">{vault.name}</h3>
          <div className="flex items-center gap-1 text-gray-400 text-sm">
            <MapPin className="h-3 w-3" />
            <span>{vault.location}</span>
          </div>
        </div>

        <p className="text-sm text-gray-400 line-clamp-2">{vault.description}</p>

        {/* Stats */}
        <div className="grid grid-cols-2 gap-4 pt-4 border-t border-gray-700/50">
          <div>
            <div className="flex items-center gap-1 text-gray-500 text-xs mb-1">
              <DollarSign className="h-3 w-3" />
              <span>TVL</span>
            </div>
            <p className="text-lg font-bold text-white">{vault.tvl}</p>
          </div>
          <div>
            <div className="flex items-center gap-1 text-gray-500 text-xs mb-1">
              <Lock className="h-3 w-3" />
              <span>Lock Period</span>
            </div>
            <p className="text-sm font-semibold text-gray-300">{vault.lockPeriod}</p>
          </div>
        </div>

        {/* Deposit Button */}
        <button
          onClick={() => onDeposit(vault)}
          className="w-full py-3 rounded-lg bg-gradient-to-r from-teal-500 to-cyan-600 text-white font-semibold hover:opacity-90 transition-opacity group-hover:shadow-lg group-hover:shadow-teal-500/50"
        >
          Deposit
        </button>

        <div className="flex items-center justify-between text-xs text-gray-500">
          <span>Min. Investment: ${vault.minInvestment}</span>
          <span className="px-2 py-0.5 rounded bg-green-500/20 text-green-400 font-medium">
            {vault.status}
          </span>
        </div>
      </div>
    </motion.div>
  );
}