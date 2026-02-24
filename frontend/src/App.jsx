import { useState, useCallback, useRef } from 'react';
import LobbyPage from './pages/LobbyPage';
import WaitingPage from './pages/WaitingPage';
import GamePage from './pages/GamePage';
import useGameSocket from './hooks/useGameSocket';
import { motion, AnimatePresence } from 'framer-motion';
import { Loader2, WifiOff } from 'lucide-react';

export default function App() {
  const [page, setPage] = useState('lobby'); // lobby | waiting | game
  const [myId, setMyId] = useState(null);
  const [roomId, setRoomId] = useState(null);
  const [playerName, setPlayerName] = useState('');
  const [isHost, setIsHost] = useState(false);
  const [playerCount, setPlayerCount] = useState(1);
  const [gameState, setGameState] = useState(null);
  const [error, setError] = useState(null);
  const [connecting, setConnecting] = useState(false);
  const [disconnected, setDisconnected] = useState(false);

  const pageRef = useRef(page);
  pageRef.current = page;

  const handleRoomCreated = useCallback((data) => {
    setMyId(data.playerId);
    setRoomId(data.roomId);
    setIsHost(true);
    setPlayerCount(1);
    setPage('waiting');
  }, []);

  const handleRoomJoined = useCallback((data) => {
    setMyId(data.playerId);
    setRoomId(data.roomId);
    setIsHost(false);
    setPage('waiting');
  }, []);

  const handleGameState = useCallback((data) => {
    setGameState(data);
    if (data.players && data.players.length) {
      setPlayerCount(data.players.length);
    }
    if (data.phase === 'PLAYING' || data.phase === 'FINISHED') {
      setPage('game');
    }
    if (data.phase === 'WAITING' && pageRef.current === 'game') {
      setPage('waiting');
    }
  }, []);

  const handleError = useCallback((data) => {
    setError(data.message || 'Something went wrong');
    setTimeout(() => setError(null), 4000);
  }, []);

  const handleDisconnected = useCallback(() => {
    setDisconnected(true);
  }, []);

  const { connect, createRoom, joinRoom, sendAction } = useGameSocket({
    onRoomCreated: handleRoomCreated,
    onRoomJoined: handleRoomJoined,
    onGameState: handleGameState,
    onError: handleError,
    onDisconnected: handleDisconnected,
  });

  const handleHost = async (name) => {
    setPlayerName(name);
    setConnecting(true);
    try {
      await connect();
      createRoom(name);
    } catch (err) {
      setError('Failed to connect to server. Please try again.');
      setTimeout(() => setError(null), 4000);
    }
    setConnecting(false);
  };

  const handleJoin = async (name, code) => {
    setPlayerName(name);
    setConnecting(true);
    try {
      await connect();
      joinRoom(code, name);
    } catch (err) {
      setError('Failed to connect to server. Please try again.');
      setTimeout(() => setError(null), 4000);
    }
    setConnecting(false);
  };

  const handleStart = () => {
    if (roomId) sendAction(roomId, 'start');
  };

  const handleGameAction = (action, amount) => {
    if (roomId) sendAction(roomId, action, amount);
  };

  return (
    <div className="relative">
      {/* Error Toast */}
      <AnimatePresence>
        {error && (
          <motion.div
            initial={{ opacity: 0, y: -50 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -50 }}
            className="fixed top-4 left-1/2 -translate-x-1/2 z-[100] bg-red-500/90 backdrop-blur text-white px-6 py-3 rounded-xl shadow-lg max-w-sm text-center text-sm font-medium"
          >
            {error}
          </motion.div>
        )}
      </AnimatePresence>

      {/* Connecting Overlay */}
      <AnimatePresence>
        {connecting && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[90] bg-black/60 backdrop-blur-sm flex items-center justify-center"
          >
            <div className="text-center">
              <Loader2 className="w-12 h-12 text-amber-400 animate-spin mx-auto mb-4" />
              <p className="text-white text-lg font-medium">Connecting to server...</p>
              <p className="text-gray-400 text-sm mt-1">This may take a moment on free tier</p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Disconnect Overlay */}
      <AnimatePresence>
        {disconnected && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[90] bg-black/70 backdrop-blur-sm flex items-center justify-center"
          >
            <div className="text-center bg-white/5 backdrop-blur border border-white/10 rounded-2xl p-8 max-w-sm mx-4">
              <WifiOff className="w-12 h-12 text-red-400 mx-auto mb-4" />
              <h3 className="text-xl font-bold mb-2">Opponent Disconnected</h3>
              <p className="text-gray-400 mb-6">Your opponent has left the game.</p>
              <button
                onClick={() => window.location.reload()}
                className="bg-gradient-to-r from-amber-500 to-yellow-600 text-black font-bold py-3 px-8 rounded-xl"
              >
                Back to Lobby
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Pages */}
      {page === 'lobby' && (
        <LobbyPage onHost={handleHost} onJoin={handleJoin} />
      )}
      {page === 'waiting' && (
        <WaitingPage
          roomId={roomId}
          playerName={playerName}
          isHost={isHost}
          playerCount={playerCount}
          onStart={handleStart}
        />
      )}
      {page === 'game' && gameState && (
        <GamePage
          gameState={gameState}
          myId={myId}
          roomId={roomId}
          onAction={handleGameAction}
        />
      )}
    </div>
  );
}
