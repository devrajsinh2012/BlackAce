import { motion } from 'framer-motion';
import { Timer, Hourglass } from 'lucide-react';

export default function TurnIndicator({ isMyTurn }) {
  const isYourTurn = isMyTurn;

  return (
    <motion.div
      className={`inline-flex items-center gap-2 px-5 py-2.5 rounded-full font-bold text-sm tracking-wide border backdrop-blur-md ${
        isYourTurn
          ? 'bg-emerald-500/15 border-emerald-400/40 text-emerald-300'
          : 'bg-white/5 border-white/10 text-gray-400'
      }`}
      initial={{ opacity: 0, y: -10 }}
      animate={{ opacity: 1, y: 0 }}
      key={isYourTurn ? 'your-turn' : 'opponent-turn'}
    >
      {isYourTurn ? (
        <>
          <motion.div
            animate={{ rotate: 360 }}
            transition={{ repeat: Infinity, duration: 3, ease: 'linear' }}
          >
            <Timer className="w-4 h-4" />
          </motion.div>
          <span>YOUR TURN</span>
        </>
      ) : (
        <>
          <Hourglass className="w-4 h-4" />
          <span>OPPONENT&apos;S TURN</span>
        </>
      )}
    </motion.div>
  );
}
