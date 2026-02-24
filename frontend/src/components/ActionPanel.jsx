import { useState } from 'react';
import { motion } from 'framer-motion';
import { Eye, Flag, Swords, Plus, Minus, DollarSign } from 'lucide-react';

export default function ActionPanel({ onBet, onSee, onPack, onShow, hasSeen, currentBet: baseBet, balance }) {
  const [betMultiplier, setBetMultiplier] = useState(1);

  const currentBet = baseBet || 10;
  const adjustedBet = currentBet * betMultiplier;
  const canAffordBet = adjustedBet <= (balance || 0);

  const handleBet = () => {
    onBet(adjustedBet);
    setBetMultiplier(1);
  };

  const handleSee = () => {
    onSee();
  };

  const handlePack = () => {
    if (window.confirm('Are you sure you want to pack (fold)?')) {
      onPack();
    }
  };

  const handleShow = () => {
    onShow();
  };

  const increaseBet = () => {
    const newBet = currentBet * (betMultiplier + 1);
    if (newBet <= (balance || 0)) {
      setBetMultiplier(prev => prev + 1);
    }
  };

  const decreaseBet = () => {
    if (betMultiplier > 1) {
      setBetMultiplier(prev => prev - 1);
    }
  };

  return (
    <motion.div
      className="flex flex-col items-center gap-4"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
    >
      {/* Bet controls */}
      <div className="flex items-center gap-3">
        <motion.button
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
          onClick={decreaseBet}
          disabled={betMultiplier <= 1}
          className="w-10 h-10 rounded-full bg-white/10 border border-white/20 flex items-center justify-center text-white hover:bg-white/20 disabled:opacity-30 disabled:cursor-not-allowed transition-all"
        >
          <Minus className="w-4 h-4" />
        </motion.button>

        <div className="flex items-center gap-1 px-5 py-2.5 rounded-xl bg-gradient-to-r from-amber-500/20 to-orange-500/20 border border-amber-500/30 min-w-[120px] justify-center">
          <DollarSign className="w-4 h-4 text-amber-400" />
          <span className="text-xl font-bold font-mono text-amber-300">{adjustedBet}</span>
        </div>

        <motion.button
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
          onClick={increaseBet}
          disabled={!canAffordBet}
          className="w-10 h-10 rounded-full bg-white/10 border border-white/20 flex items-center justify-center text-white hover:bg-white/20 disabled:opacity-30 disabled:cursor-not-allowed transition-all"
        >
          <Plus className="w-4 h-4" />
        </motion.button>
      </div>

      {/* Action buttons */}
      <div className="flex flex-wrap items-center justify-center gap-3">
        <motion.button
          whileHover={{ scale: 1.05, y: -2 }}
          whileTap={{ scale: 0.95 }}
          onClick={handleBet}
          disabled={!canAffordBet}
          className="btn-game px-6 py-3 rounded-xl bg-gradient-to-r from-orange-500 to-amber-500 text-white font-bold text-sm tracking-wide shadow-lg shadow-orange-500/20 hover:shadow-orange-500/40 disabled:opacity-30 disabled:cursor-not-allowed disabled:hover:shadow-none transition-all flex items-center gap-2"
        >
          <DollarSign className="w-4 h-4" />
          BET
        </motion.button>

        {!hasSeen && (
          <motion.button
            whileHover={{ scale: 1.05, y: -2 }}
            whileTap={{ scale: 0.95 }}
            onClick={handleSee}
            className="btn-game px-6 py-3 rounded-xl bg-gradient-to-r from-blue-500 to-cyan-500 text-white font-bold text-sm tracking-wide shadow-lg shadow-blue-500/20 hover:shadow-blue-500/40 disabled:opacity-30 disabled:cursor-not-allowed transition-all flex items-center gap-2"
          >
            <Eye className="w-4 h-4" />
            SEE
          </motion.button>
        )}

        <motion.button
          whileHover={{ scale: 1.05, y: -2 }}
          whileTap={{ scale: 0.95 }}
          onClick={handleShow}
          className="btn-game px-6 py-3 rounded-xl bg-gradient-to-r from-purple-500 to-pink-500 text-white font-bold text-sm tracking-wide shadow-lg shadow-purple-500/20 hover:shadow-purple-500/40 disabled:opacity-30 disabled:cursor-not-allowed transition-all flex items-center gap-2"
        >
          <Swords className="w-4 h-4" />
          SHOW
        </motion.button>

        <motion.button
          whileHover={{ scale: 1.05, y: -2 }}
          whileTap={{ scale: 0.95 }}
          onClick={handlePack}
          className="btn-game px-6 py-3 rounded-xl bg-gradient-to-r from-gray-600 to-gray-700 text-white font-bold text-sm tracking-wide shadow-lg hover:shadow-gray-500/40 disabled:opacity-30 disabled:cursor-not-allowed transition-all flex items-center gap-2 border border-red-500/20"
        >
          <Flag className="w-4 h-4 text-red-400" />
          PACK
        </motion.button>
      </div>
    </motion.div>
  );
}
