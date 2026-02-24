import { motion } from 'framer-motion';

export default function CardSlot({ card, faceUp, onClick, index = 0, size = 'md' }) {
  const imageSrc = card ? `/cards/${card}.png` : null;

  const sizeClasses = {
    sm: 'w-14 h-20',
    md: 'w-20 h-28',
    lg: 'w-24 h-36',
  };

  return (
    <motion.div
      className={`card-container cursor-pointer select-none ${sizeClasses[size] || sizeClasses.md}`}
      initial={{ opacity: 0, y: 30, rotateY: 0 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.15, duration: 0.4, ease: 'easeOut' }}
      onClick={onClick}
      whileHover={{ y: -8, scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
    >
      <div className={`card-inner ${faceUp ? 'flipped' : ''}`}>
        {/* Back of card */}
        <div className="card-back rounded-xl border-2 border-blue-500/50 shadow-lg overflow-hidden">
          <img
            src="/card_back.png"
            alt="card back"
            className="w-full h-full object-cover"
            draggable={false}
          />
        </div>

        {/* Front of card */}
        <div className="card-front rounded-xl overflow-hidden shadow-xl border-2 border-white/20">
          {imageSrc ? (
            <img
              src={imageSrc}
              alt={card}
              className="w-full h-full object-cover"
              draggable={false}
            />
          ) : (
            <div className="w-full h-full bg-gray-700 flex items-center justify-center text-gray-400">
              ?
            </div>
          )}
        </div>
      </div>
    </motion.div>
  );
}
