import { useState } from 'react';
import { Wallet, CheckCircle, AlertCircle } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export function WalletButton() {
  const [isConnected, setIsConnected] = useState(false);
  const [showMenu, setShowMenu] = useState(false);
  const [isConnecting, setIsConnecting] = useState(false);

  const handleConnect = async () => {
    setIsConnecting(true);
    setShowMenu(false);
    
    // Simulate wallet connection
    setTimeout(() => {
      setIsConnected(true);
      setIsConnecting(false);
    }, 1500);
  };

  const handleDisconnect = () => {
    setIsConnected(false);
    setShowMenu(false);
  };

  const walletAddress = '0x742d...5c89';

  return (
    <div className="relative">
      {!isConnected ? (
        <button
          onClick={handleConnect}
          disabled={isConnecting}
          className="relative px-4 py-2 rounded-lg bg-gradient-to-r from-teal-500 to-cyan-600 text-white font-semibold hover:opacity-90 transition-opacity disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2"
        >
          {isConnecting ? (
            <>
              <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
              <span>Connecting...</span>
            </>
          ) : (
            <>
              <Wallet className="h-4 w-4" />
              <span>Connect Wallet</span>
            </>
          )}
        </button>
      ) : (
        <>
          <button
            onClick={() => setShowMenu(!showMenu)}
            className="px-4 py-2 rounded-lg bg-green-500/20 border border-green-500/50 text-green-400 font-semibold hover:bg-green-500/30 transition-colors flex items-center gap-2"
          >
            <CheckCircle className="h-4 w-4" />
            <span className="hidden sm:inline">{walletAddress}</span>
            <span className="sm:hidden">Connected</span>
          </button>

          <AnimatePresence>
            {showMenu && (
              <motion.div
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                className="absolute right-0 top-full mt-2 w-64 bg-gray-800 border border-gray-700 rounded-lg shadow-xl overflow-hidden z-50"
              >
                <div className="p-4 border-b border-gray-700">
                  <div className="flex items-center gap-2 mb-2">
                    <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
                    <span className="text-sm font-semibold text-gray-300">Connected</span>
                  </div>
                  <p className="text-xs text-gray-500 font-mono">{walletAddress}</p>
                  <div className="mt-2 pt-2 border-t border-gray-700/50">
                    <p className="text-xs text-gray-500">Balance</p>
                    <p className="font-bold text-white">0.00 ETH</p>
                  </div>
                </div>
                <div className="p-2">
                  <button
                    onClick={handleDisconnect}
                    className="w-full px-3 py-2 rounded-lg hover:bg-gray-700 text-sm font-medium text-red-400 hover:text-red-300 transition-colors flex items-center gap-2"
                  >
                    <AlertCircle className="h-4 w-4" />
                    <span>Disconnect</span>
                  </button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </>
      )}
    </div>
  );
}
