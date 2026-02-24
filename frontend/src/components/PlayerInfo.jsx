import { motion } from 'framer-motion';
import { User, Eye, EyeOff } from 'lucide-react';

export default function PlayerInfo({ player, isCurrentTurn, isOpponent }) {
  const name = player?.name;
  const balance = player?.balance;
  const isSeen = player?.seen;
  const packed = player?.packed;
  return (
    <motion.div
      className={`relative flex items-center gap-3 px-5 py-3 rounded-2xl border backdrop-blur-md transition-all duration-300 ${
        isCurrentTurn
          ? 'border-amber-400/60 bg-amber-500/10 pulse-turn'
          : 'border-white/10 bg-white/5'
      } ${packed ? 'opacity-50' : ''}`}
      initial={{ opacity: 0, x: isOpponent ? 20 : -20 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.5 }}
    >
      <div className={`w-12 h-12 rounded-full flex items-center justify-center ${
        isOpponent ? 'bg-red-500/20 border border-red-500/40' : 'bg-emerald-500/20 border border-emerald-500/40'
      }`}>
        <User className={`w-6 h-6 ${isOpponent ? 'text-red-400' : 'text-emerald-400'}`} />
      </div>

      <div className="flex flex-col">
        <div className="flex items-center gap-2">
          <span className="font-bold text-white text-sm tracking-wide">{name || 'Player'}</span>
          {packed && (
            <span className="text-xs bg-red-500/20 text-red-400 px-2 py-0.5 rounded-full border border-red-500/30">
              PACKED
            </span>
          )}
        </div>
        <div className="flex items-center gap-3 mt-0.5">
          <span className={`text-lg font-mono font-bold ${
            balance > 500 ? 'text-emerald-400' : balance > 200 ? 'text-amber-400' : 'text-red-400'
          }`}>
            ₹{balance?.toLocaleString() || 0}
          </span>
          {!isOpponent && (
            <span className="flex items-center gap-1 text-xs text-gray-400">
              {isSeen ? <Eye className="w-3 h-3" /> : <EyeOff className="w-3 h-3" />}
              {isSeen ? 'Seen' : 'Blind'}
            </span>
          )}
        </div>
      </div>

      {isCurrentTurn && (
        <motion.div
          className="absolute -top-1 -right-1 w-3 h-3 rounded-full bg-amber-400"
          animate={{ scale: [1, 1.3, 1] }}
          transition={{ repeat: Infinity, duration: 1.5 }}
        />
      )}
    </motion.div>
  );
}
