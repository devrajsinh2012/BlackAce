import { motion } from 'framer-motion';
import { Coins } from 'lucide-react';

export default function PoolDisplay({ pool, currentBet }) {
  return (
    <motion.div
      className="flex flex-col items-center gap-2"
      initial={{ scale: 0.8, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      transition={{ duration: 0.5, ease: 'easeOut' }}
    >
      <div className="relative">
        <motion.div
          className="w-28 h-28 rounded-full bg-gradient-to-br from-amber-600 via-amber-500 to-yellow-400 flex items-center justify-center border-4 border-amber-300/50 shadow-2xl"
          animate={{
            boxShadow: [
              '0 0 20px rgba(251, 191, 36, 0.3)',
              '0 0 40px rgba(251, 191, 36, 0.5)',
              '0 0 20px rgba(251, 191, 36, 0.3)',
            ]
          }}
          transition={{ repeat: Infinity, duration: 2 }}
        >
          <div className="flex flex-col items-center">
            <Coins className="w-6 h-6 text-amber-900 mb-1" />
            <span className="text-2xl font-black text-amber-900 font-mono">
              ₹{pool?.toLocaleString() || 0}
            </span>
          </div>
        </motion.div>
        <div className="absolute inset-[-4px] rounded-full border-2 border-amber-400/20 pointer-events-none" />
      </div>

      <div className="flex flex-col items-center gap-1">
        <span className="text-xs font-semibold text-amber-300/70 uppercase tracking-widest">Pool</span>
        <div className="flex items-center gap-2 px-3 py-1 rounded-full bg-white/5 border border-white/10">
          <span className="text-xs text-gray-400">Current Bet:</span>
          <span className="text-sm font-bold text-white font-mono">₹{currentBet || 0}</span>
        </div>
      </div>
    </motion.div>
  );
}
