import React, { useState } from 'react';
import { Navigation } from '@/app/components/Navigation';
import { VaultCard } from '@/app/components/VaultCard';
import { DepositModal } from '@/app/components/DepositModal';
import { YieldChart } from '@/app/components/YieldChart';
import { StatsOverview } from '@/app/components/StatsOverview';
import { AnimatedBackground } from '@/app/components/AnimatedBackground';
import { ScrollToTop } from '@/app/components/ScrollToTop';
import { vaultData, RWAVault } from '@/lib/mockData';
import { motion } from 'motion/react';
import { Sparkles } from 'lucide-react';

export default function App() {
  const [activeTab, setActiveTab] = useState('home');
  const [selectedVault, setSelectedVault] = useState<RWAVault | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const handleDeposit = (vault: RWAVault) => {
    setSelectedVault(vault);
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setSelectedVault(null);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#0a0f1a] via-[#0f1419] to-[#0a0f1a]">
      <AnimatedBackground />
      <Navigation activeTab={activeTab} onTabChange={setActiveTab} />

      <main className="container mx-auto px-4 py-8">
        {/* Hero Section */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-12"
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-teal-500/10 border border-teal-500/30 mb-6">
            <Sparkles className="h-4 w-4 text-teal-400" />
            <span className="text-sm font-semibold text-teal-400">Real World Asset Dashboard</span>
          </div>
          <h1 className="text-4xl md:text-6xl font-bold text-white mb-4 bg-gradient-to-r from-white via-gray-100 to-gray-400 bg-clip-text text-transparent">
            Invest in Tokenized RWAs
          </h1>
          <p className="text-xl text-gray-400 max-w-2xl mx-auto">
            Access yield-generating real-world assets through blockchain technology.
            Transparent, secure, and compliant.
          </p>
        </motion.div>

        {/* Stats Overview */}
        <StatsOverview />

        {/* Vaults Section */}
        <div className="mb-12">
          <div className="flex flex-col md:flex-row md:items-center justify-between mb-6 gap-4">
            <div>
              <h2 className="text-3xl font-bold text-white mb-2">Active Vaults</h2>
              <p className="text-gray-400">Explore our curated selection of RWA investment opportunities</p>
            </div>
            <div className="flex flex-wrap gap-2">
              <button className="px-4 py-2 rounded-lg bg-gray-800/50 border border-gray-700 text-gray-300 hover:bg-gray-800 transition-colors text-sm">
                All Assets
              </button>
              <button className="px-4 py-2 rounded-lg bg-gray-800/50 border border-gray-700 text-gray-300 hover:bg-gray-800 transition-colors text-sm">
                Real Estate
              </button>
              <button className="px-4 py-2 rounded-lg bg-gray-800/50 border border-gray-700 text-gray-300 hover:bg-gray-800 transition-colors text-sm">
                Equity
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {vaultData.map((vault, index) => (
              <motion.div
                key={vault.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 + index * 0.1 }}
              >
                <VaultCard vault={vault} onDeposit={handleDeposit} />
              </motion.div>
            ))}
          </div>
        </div>

        {/* Yield Chart */}
        <YieldChart />

        {/* Features Section */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
          className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-6"
        >
          <div className="bg-gradient-to-br from-gray-800/30 to-gray-900/30 border border-gray-700/50 rounded-xl p-6 backdrop-blur-sm">
            <div className="w-12 h-12 rounded-lg bg-teal-500/20 flex items-center justify-center mb-4">
              <span className="text-2xl">🔒</span>
            </div>
            <h3 className="text-xl font-bold text-white mb-2">Secure & Compliant</h3>
            <p className="text-gray-400">
              All assets are fully regulated and insured, providing peace of mind for your investments.
            </p>
          </div>

          <div className="bg-gradient-to-br from-gray-800/30 to-gray-900/30 border border-gray-700/50 rounded-xl p-6 backdrop-blur-sm">
            <div className="w-12 h-12 rounded-lg bg-purple-500/20 flex items-center justify-center mb-4">
              <span className="text-2xl">⚡</span>
            </div>
            <h3 className="text-xl font-bold text-white mb-2">Instant Liquidity</h3>
            <p className="text-gray-400">
              Trade tokenized assets 24/7 on our P2P marketplace with instant settlement.
            </p>
          </div>

          <div className="bg-gradient-to-br from-gray-800/30 to-gray-900/30 border border-gray-700/50 rounded-xl p-6 backdrop-blur-sm">
            <div className="w-12 h-12 rounded-lg bg-orange-500/20 flex items-center justify-center mb-4">
              <span className="text-2xl">📊</span>
            </div>
            <h3 className="text-xl font-bold text-white mb-2">Transparent Returns</h3>
            <p className="text-gray-400">
              Real-time tracking of your portfolio performance and yield generation.
            </p>
          </div>
        </motion.div>

        {/* Footer */}
        <footer className="mt-16 pt-8 border-t border-gray-800">
          <div className="text-center text-gray-500 text-sm">
            <p>© 2025 HarborYield. All rights reserved.</p>
            <p className="mt-2">
              This is a demo dashboard. No real transactions or investments are processed.
            </p>
          </div>
        </footer>
      </main>

      {/* Deposit Modal */}
      <DepositModal
        vault={selectedVault}
        isOpen={isModalOpen}
        onClose={handleCloseModal}
      />

      {/* Scroll to Top Button */}
      <ScrollToTop />
    </div>
  );
}