import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, Wallet, Info } from 'lucide-react';
import { RWAVault } from '@/lib/mockData';

interface DepositModalProps {
  vault: RWAVault | null;
  isOpen: boolean;
  onClose: () => void;
}

export function DepositModal({ vault, isOpen, onClose }: DepositModalProps) {
  const [amount, setAmount] = useState('');
  const [walletConnected, setWalletConnected] = useState(false);

  if (!vault) return null;

  const handleDeposit = () => {
    if (!walletConnected) {
      alert('Please connect your wallet first');
      return;
    }
    if (!amount || parseFloat(amount) < vault.minInvestment) {
      alert(`Minimum investment is $${vault.minInvestment}`);
      return;
    }
    alert(`Depositing $${amount} to ${vault.name}. This is a demo - no real transaction.`);
    onClose();
    setAmount('');
  };

  const handleConnectWallet = () => {
    // Simulate wallet connection
    setTimeout(() => {
      setWalletConnected(true);
      alert('Wallet connected! (Demo mode - MetaMask/Rainbow Kit)');
    }, 500);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50"
          />

          {/* Modal */}
          <div className="fixed inset-0 flex items-center justify-center z-50 p-4">
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              className="bg-gradient-to-br from-gray-800 to-gray-900 rounded-2xl border border-gray-700 p-6 w-full max-w-md relative"
            >
              {/* Close Button */}
              <button
                onClick={onClose}
                className="absolute top-4 right-4 p-2 rounded-lg hover:bg-gray-700/50 text-gray-400 hover:text-white transition-colors"
              >
                <X className="h-5 w-5" />
              </button>

              {/* Header */}
              <div className="mb-6">
                <h2 className="text-2xl font-bold text-white mb-2">Deposit to Vault</h2>
                <p className="text-gray-400">{vault.name}</p>
              </div>

              {/* Vault Info */}
              <div className="bg-gray-900/50 rounded-lg p-4 mb-6 border border-gray-700/50">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <p className="text-xs text-gray-500 mb-1">APY</p>
                    <p className="text-lg font-bold text-teal-400">{vault.apy}%</p>
                  </div>
                  <div>
                    <p className="text-xs text-gray-500 mb-1">TVL</p>
                    <p className="text-lg font-bold text-white">{vault.tvl}</p>
                  </div>
                  <div>
                    <p className="text-xs text-gray-500 mb-1">Min. Investment</p>
                    <p className="text-sm font-semibold text-gray-300">${vault.minInvestment}</p>
                  </div>
                  <div>
                    <p className="text-xs text-gray-500 mb-1">Lock Period</p>
                    <p className="text-sm font-semibold text-gray-300">{vault.lockPeriod}</p>
                  </div>
                </div>
              </div>

              {/* Amount Input */}
              <div className="mb-6">
                <label className="block text-sm font-semibold text-gray-300 mb-2">
                  Deposit Amount (USD)
                </label>
                <div className="relative">
                  <span className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500 font-semibold">
                    $
                  </span>
                  <input
                    type="number"
                    value={amount}
                    onChange={(e) => setAmount(e.target.value)}
                    placeholder="0.00"
                    min={vault.minInvestment}
                    className="w-full pl-8 pr-4 py-3 bg-gray-900/50 border border-gray-700 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:border-teal-500 focus:ring-2 focus:ring-teal-500/20 transition-all"
                  />
                </div>
                <div className="mt-2 flex items-center gap-1 text-xs text-gray-500">
                  <Info className="h-3 w-3" />
                  <span>Minimum: ${vault.minInvestment}</span>
                </div>
              </div>

              {/* Quick Amounts */}
              <div className="grid grid-cols-4 gap-2 mb-6">
                {[vault.minInvestment, 2500, 5000, 10000].map((quickAmount) => (
                  <button
                    key={quickAmount}
                    onClick={() => setAmount(quickAmount.toString())}
                    className="px-3 py-2 rounded-lg bg-gray-700/50 hover:bg-gray-700 text-sm font-medium text-gray-300 hover:text-white transition-colors"
                  >
                    ${quickAmount >= 1000 ? `${quickAmount / 1000}k` : quickAmount}
                  </button>
                ))}
              </div>

              {/* Wallet Status */}
              {!walletConnected ? (
                <button
                  onClick={handleConnectWallet}
                  className="w-full py-3 rounded-lg bg-gradient-to-r from-purple-500 to-pink-600 text-white font-semibold hover:opacity-90 transition-opacity flex items-center justify-center gap-2 mb-4"
                >
                  <Wallet className="h-5 w-5" />
                  Connect Wallet
                </button>
              ) : (
                <div className="mb-4 p-3 rounded-lg bg-green-500/20 border border-green-500/50 flex items-center gap-2">
                  <div className="h-2 w-2 rounded-full bg-green-500 animate-pulse" />
                  <span className="text-sm font-medium text-green-400">Wallet Connected</span>
                </div>
              )}

              {/* Deposit Button */}
              <button
                onClick={handleDeposit}
                disabled={!walletConnected || !amount}
                className="w-full py-3 rounded-lg bg-gradient-to-r from-teal-500 to-cyan-600 text-white font-semibold hover:opacity-90 transition-opacity disabled:opacity-50 disabled:cursor-not-allowed"
              >
                Confirm Deposit
              </button>

              {/* Disclaimer */}
              <p className="mt-4 text-xs text-gray-500 text-center">
                This is a demo. No real transactions will be processed.
              </p>
            </motion.div>
          </div>
        </>
      )}
    </AnimatePresence>
  );
}
