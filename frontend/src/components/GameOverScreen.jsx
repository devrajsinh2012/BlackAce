import { motion, AnimatePresence } from 'framer-motion';
import { Trophy, Frown, RotateCcw, LogOut } from 'lucide-react';

const cardCodeToImage = (code) => `/cards/${code}.png`;

export default function GameOverScreen({ gameState, myId, onRematch, onLeave }) {
  const winner = gameState.winner;
  const isWinner = winner === myId;
  const isDraw = winner === 'draw';

  const myPlayer = gameState.players?.find(p => p.id === myId);
  const opponent = gameState.players?.find(p => p.id !== myId);

  const title = isDraw ? "IT'S A DRAW!" : isWinner ? 'YOU WIN!' : 'YOU LOSE';
  const subtitle = isDraw
    ? 'Both hands are equal'
    : isWinner
      ? `You won ₹${gameState.winAmount || 0}!`
      : `${opponent?.name || 'Opponent'} wins the round`;

  const Icon = isDraw ? RotateCcw : isWinner ? Trophy : Frown;
  const iconColor = isDraw ? 'text-blue-400' : isWinner ? 'text-yellow-400' : 'text-red-400';
  const bgGlow = isDraw
    ? 'from-blue-900/40'
    : isWinner
      ? 'from-yellow-900/40'
      : 'from-red-900/40';

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 z-50 flex items-center justify-center"
        style={{ background: 'rgba(0,0,0,0.8)', backdropFilter: 'blur(8px)' }}
      >
        <motion.div
          initial={{ scale: 0.7, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ type: 'spring', stiffness: 200, damping: 20 }}
          className={`bg-gradient-to-b ${bgGlow} to-gray-900/95 border border-white/10 rounded-3xl p-8 max-w-md w-full mx-4 text-center shadow-2xl`}
        >
          <motion.div
            animate={{ rotate: [0, -10, 10, -5, 5, 0], scale: [1, 1.2, 1] }}
            transition={{ duration: 0.8, delay: 0.3 }}
          >
            <Icon className={`w-20 h-20 mx-auto mb-4 ${iconColor}`} />
          </motion.div>

          <h2 className="text-4xl font-black mb-2 tracking-tight">{title}</h2>
          <p className="text-gray-300 text-lg mb-6">{subtitle}</p>

          {/* Show hands */}
          {myPlayer?.hand && (
            <div className="mb-6 space-y-4">
              <div>
                <p className="text-sm text-gray-400 mb-2">Your Hand</p>
                <div className="flex justify-center gap-2">
                  {myPlayer.hand.map((card, i) => (
                    <motion.img
                      key={i}
                      src={cardCodeToImage(card)}
                      alt={card}
                      className="w-16 h-24 rounded-lg shadow-lg"
                      initial={{ y: 30, opacity: 0 }}
                      animate={{ y: 0, opacity: 1 }}
                      transition={{ delay: 0.5 + i * 0.1 }}
                    />
                  ))}
                </div>
              </div>
              {opponent?.hand && (
                <div>
                  <p className="text-sm text-gray-400 mb-2">{opponent.name || 'Opponent'}'s Hand</p>
                  <div className="flex justify-center gap-2">
                    {opponent.hand.map((card, i) => (
                      <motion.img
                        key={i}
                        src={cardCodeToImage(card)}
                        alt={card}
                        className="w-16 h-24 rounded-lg shadow-lg"
                        initial={{ y: 30, opacity: 0 }}
                        animate={{ y: 0, opacity: 1 }}
                        transition={{ delay: 0.8 + i * 0.1 }}
                      />
                    ))}
                  </div>
                </div>
              )}
            </div>
          )}

          {/* Balances */}
          <div className="flex justify-around mb-8 text-sm">
            <div className="bg-white/5 rounded-xl px-4 py-2">
              <p className="text-gray-400">Your Balance</p>
              <p className="text-xl font-bold text-green-400">₹{myPlayer?.balance ?? '—'}</p>
            </div>
            <div className="bg-white/5 rounded-xl px-4 py-2">
              <p className="text-gray-400">{opponent?.name || 'Opponent'}</p>
              <p className="text-xl font-bold text-green-400">₹{opponent?.balance ?? '—'}</p>
            </div>
          </div>

          {/* Actions */}
          <div className="flex gap-3">
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={onRematch}
              className="flex-1 bg-gradient-to-r from-amber-500 to-yellow-500 text-black font-bold py-3 px-6 rounded-xl flex items-center justify-center gap-2 shadow-lg"
            >
              <RotateCcw className="w-5 h-5" />
              Rematch
            </motion.button>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={onLeave}
              className="flex-1 bg-white/10 hover:bg-white/20 border border-white/10 text-white font-bold py-3 px-6 rounded-xl flex items-center justify-center gap-2"
            >
              <LogOut className="w-5 h-5" />
              Leave
            </motion.button>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}
