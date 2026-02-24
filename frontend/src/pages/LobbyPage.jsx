import { useState } from 'react';
import { motion } from 'framer-motion';
import { Crown, Gamepad2, Users, ArrowRight } from 'lucide-react';

export default function LobbyPage({ onHost, onJoin }) {
  const [name, setName] = useState('');
  const [mode, setMode] = useState(null); // 'host' | 'join'
  const [roomCode, setRoomCode] = useState('');

  const handleSubmit = () => {
    if (!name.trim()) return;
    if (mode === 'host') {
      onHost(name.trim());
    } else if (mode === 'join' && roomCode.trim()) {
      onJoin(name.trim(), roomCode.trim().toUpperCase());
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-4">
      {/* Ambient background effects */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-20 left-20 w-96 h-96 bg-amber-500/5 rounded-full blur-3xl" />
        <div className="absolute bottom-20 right-20 w-96 h-96 bg-green-500/5 rounded-full blur-3xl" />
      </div>

      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="relative w-full max-w-md"
      >
        {/* Logo */}
        <div className="text-center mb-8">
          <motion.div
            animate={{ rotateY: [0, 360] }}
            transition={{ duration: 3, repeat: Infinity, repeatDelay: 5 }}
            className="inline-block"
          >
            <div className="w-20 h-20 mx-auto bg-gradient-to-br from-amber-400 to-yellow-600 rounded-2xl flex items-center justify-center shadow-lg shadow-amber-500/20 mb-4">
              <Crown className="w-10 h-10 text-black" />
            </div>
          </motion.div>
          <h1 className="text-4xl font-black tracking-tight bg-gradient-to-r from-amber-200 via-yellow-400 to-amber-200 bg-clip-text text-transparent">
            BLACKACE
          </h1>
          <p className="text-gray-400 mt-1">3-Card Poker • Multiplayer</p>
        </div>

        {/* Card */}
        <div className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-3xl p-6 shadow-2xl">
          {/* Name Input */}
          <div className="mb-6">
            <label className="block text-sm text-gray-400 mb-2 font-medium">Your Name</label>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Enter your name..."
              maxLength={15}
              className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:border-amber-500/50 focus:ring-1 focus:ring-amber-500/30 transition-all"
            />
          </div>

          {/* Mode Selection */}
          {!mode && (
            <motion.div layout className="grid grid-cols-2 gap-3">
              <motion.button
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
                onClick={() => setMode('host')}
                disabled={!name.trim()}
                className="bg-gradient-to-br from-amber-500 to-yellow-600 text-black font-bold py-4 px-4 rounded-xl flex flex-col items-center gap-2 disabled:opacity-40 disabled:cursor-not-allowed shadow-lg shadow-amber-500/20"
              >
                <Gamepad2 className="w-7 h-7" />
                <span>Host Game</span>
              </motion.button>
              <motion.button
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
                onClick={() => setMode('join')}
                disabled={!name.trim()}
                className="bg-gradient-to-br from-emerald-500 to-green-600 text-white font-bold py-4 px-4 rounded-xl flex flex-col items-center gap-2 disabled:opacity-40 disabled:cursor-not-allowed shadow-lg shadow-emerald-500/20"
              >
                <Users className="w-7 h-7" />
                <span>Join Game</span>
              </motion.button>
            </motion.div>
          )}

          {/* Join Mode - Room Code */}
          {mode === 'join' && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              className="space-y-4"
            >
              <div>
                <label className="block text-sm text-gray-400 mb-2 font-medium">Room Code</label>
                <input
                  type="text"
                  value={roomCode}
                  onChange={(e) => setRoomCode(e.target.value.toUpperCase())}
                  placeholder="Enter 6-char code..."
                  maxLength={6}
                  className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white text-center text-2xl tracking-[0.5em] font-mono placeholder-gray-500 placeholder:text-base placeholder:tracking-normal focus:outline-none focus:border-emerald-500/50 focus:ring-1 focus:ring-emerald-500/30 transition-all"
                />
              </div>
              <div className="flex gap-3">
                <button
                  onClick={() => { setMode(null); setRoomCode(''); }}
                  className="flex-1 bg-white/5 hover:bg-white/10 border border-white/10 text-white font-medium py-3 rounded-xl transition-colors"
                >
                  Back
                </button>
                <motion.button
                  whileHover={{ scale: 1.03 }}
                  whileTap={{ scale: 0.97 }}
                  onClick={handleSubmit}
                  disabled={roomCode.length < 6}
                  className="flex-1 bg-gradient-to-r from-emerald-500 to-green-600 text-white font-bold py-3 rounded-xl flex items-center justify-center gap-2 disabled:opacity-40 disabled:cursor-not-allowed shadow-lg"
                >
                  Join <ArrowRight className="w-5 h-5" />
                </motion.button>
              </div>
            </motion.div>
          )}

          {/* Host Mode - Confirm  */}
          {mode === 'host' && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              className="space-y-4"
            >
              <p className="text-gray-400 text-center text-sm">
                Create a new room and share the code with a friend
              </p>
              <div className="flex gap-3">
                <button
                  onClick={() => setMode(null)}
                  className="flex-1 bg-white/5 hover:bg-white/10 border border-white/10 text-white font-medium py-3 rounded-xl transition-colors"
                >
                  Back
                </button>
                <motion.button
                  whileHover={{ scale: 1.03 }}
                  whileTap={{ scale: 0.97 }}
                  onClick={handleSubmit}
                  className="flex-1 bg-gradient-to-r from-amber-500 to-yellow-600 text-black font-bold py-3 rounded-xl flex items-center justify-center gap-2 shadow-lg"
                >
                  Create Room <ArrowRight className="w-5 h-5" />
                </motion.button>
              </div>
            </motion.div>
          )}
        </div>

        <p className="text-center text-gray-600 text-xs mt-6">
          Blackace • ♠ ♥ ♣ ♦
        </p>
      </motion.div>
    </div>
  );
}
