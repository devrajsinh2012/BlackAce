import { useState } from 'react';
import { motion } from 'framer-motion';
import { Copy, Check, Users, Loader2, Play } from 'lucide-react';

export default function WaitingPage({ roomId, playerName, isHost, playerCount, onStart }) {
  const [copied, setCopied] = useState(false);

  const copyCode = async () => {
    try {
      await navigator.clipboard.writeText(roomId);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // fallback
      const input = document.createElement('input');
      input.value = roomId;
      document.body.appendChild(input);
      input.select();
      document.execCommand('copy');
      document.body.removeChild(input);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  const canStart = isHost && playerCount >= 2;

  return (
    <div className="min-h-screen flex items-center justify-center p-4">
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/3 left-1/4 w-96 h-96 bg-amber-500/5 rounded-full blur-3xl animate-pulse" />
      </div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="w-full max-w-md text-center"
      >
        <div className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-3xl p-8 shadow-2xl">
          <div className="w-16 h-16 mx-auto bg-gradient-to-br from-emerald-400 to-green-600 rounded-2xl flex items-center justify-center mb-6 shadow-lg shadow-green-500/20">
            <Users className="w-8 h-8 text-white" />
          </div>

          <h2 className="text-2xl font-bold mb-2">Room Created!</h2>
          <p className="text-gray-400 mb-6">Share this code with your opponent</p>

          {/* Room Code */}
          <div
            onClick={copyCode}
            className="bg-black/30 border border-white/10 rounded-2xl p-4 mb-6 cursor-pointer hover:border-amber-500/30 transition-colors group"
          >
            <p className="text-xs text-gray-500 mb-2">ROOM CODE</p>
            <div className="flex items-center justify-center gap-3">
              <span className="text-4xl font-mono font-bold tracking-[0.4em] text-amber-400">
                {roomId}
              </span>
              <motion.div whileTap={{ scale: 0.8 }}>
                {copied ? (
                  <Check className="w-6 h-6 text-green-400" />
                ) : (
                  <Copy className="w-6 h-6 text-gray-500 group-hover:text-white transition-colors" />
                )}
              </motion.div>
            </div>
            {copied && (
              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="text-green-400 text-sm mt-2"
              >
                Copied to clipboard!
              </motion.p>
            )}
          </div>

          {/* Player Info */}
          <div className="bg-white/5 rounded-xl p-4 mb-6">
            <div className="flex items-center justify-between">
              <span className="text-gray-400">Players</span>
              <span className="font-bold text-lg">{playerCount || 1} / 2</span>
            </div>
            <div className="mt-3 space-y-2">
              <div className="flex items-center gap-2 bg-white/5 rounded-lg px-3 py-2">
                <div className="w-8 h-8 rounded-full bg-gradient-to-br from-amber-400 to-yellow-600 flex items-center justify-center text-black font-bold text-sm">
                  {playerName?.[0]?.toUpperCase()}
                </div>
                <span>{playerName}</span>
                {isHost && <span className="ml-auto text-xs bg-amber-500/20 text-amber-400 px-2 py-0.5 rounded-full">Host</span>}
              </div>
              {playerCount < 2 && (
                <div className="flex items-center gap-2 bg-white/5 rounded-lg px-3 py-2 opacity-40">
                  <div className="w-8 h-8 rounded-full border-2 border-dashed border-gray-600 flex items-center justify-center">
                    <span className="text-gray-600 text-sm">?</span>
                  </div>
                  <span className="text-gray-500">Waiting for opponent...</span>
                </div>
              )}
            </div>
          </div>

          {/* Waiting spinner or Start button */}
          {canStart ? (
            <motion.button
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              onClick={onStart}
              className="w-full bg-gradient-to-r from-amber-500 to-yellow-600 text-black font-bold py-4 rounded-xl flex items-center justify-center gap-2 text-lg shadow-lg shadow-amber-500/20"
            >
              <Play className="w-6 h-6" />
              Start Game
            </motion.button>
          ) : (
            <div className="flex items-center justify-center gap-3 text-gray-400 py-4">
              <Loader2 className="w-5 h-5 animate-spin" />
              <span>Waiting for opponent to join...</span>
            </div>
          )}
        </div>
      </motion.div>
    </div>
  );
}
