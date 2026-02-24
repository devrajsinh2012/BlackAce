import { useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import CardSlot from '../components/CardSlot';
import PlayerInfo from '../components/PlayerInfo';
import PoolDisplay from '../components/PoolDisplay';
import TurnIndicator from '../components/TurnIndicator';
import ActionPanel from '../components/ActionPanel';
import GameOverScreen from '../components/GameOverScreen';

export default function GamePage({ gameState, myId, roomId, onAction }) {
  const myPlayer = useMemo(
    () => gameState.players?.find(p => p.id === myId),
    [gameState, myId]
  );
  const opponent = useMemo(
    () => gameState.players?.find(p => p.id !== myId),
    [gameState, myId]
  );

  const isMyTurn = gameState.currentTurn === myId;
  const isFinished = gameState.phase === 'FINISHED';

  const handleBet = (amount) => onAction('bet', amount);
  const handleSee = () => onAction('see');
  const handlePack = () => onAction('pack');
  const handleShow = () => onAction('show');
  const handleRematch = () => onAction('rematch');
  const handleLeave = () => window.location.reload();

  return (
    <div className="min-h-screen felt-bg flex flex-col relative overflow-hidden">
      {/* Table border glow */}
      <div className="absolute inset-4 border-2 border-amber-400/10 rounded-[40px] pointer-events-none" />
      <div className="absolute inset-6 border border-amber-400/5 rounded-[36px] pointer-events-none" />

      {/* Opponent area */}
      <div className="flex-none p-4 pt-6">
        <div className="flex flex-col items-center gap-3">
          <PlayerInfo
            player={opponent}
            isCurrentTurn={gameState.currentTurn === opponent?.id}
            isOpponent
          />
          {/* Opponent cards - always face down unless game over */}
          <div className="flex gap-2 justify-center">
            {(opponent?.hand || [null, null, null]).map((card, i) => (
              <motion.div
                key={i}
                initial={{ y: -50, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: i * 0.1 }}
              >
                <CardSlot
                  card={isFinished ? card : null}
                  faceUp={isFinished && !!card}
                  size="sm"
                />
              </motion.div>
            ))}
          </div>
        </div>
      </div>

      {/* Center - Pool & Turn indicator */}
      <div className="flex-1 flex flex-col items-center justify-center gap-4">
        <AnimatePresence>
          {!isFinished && (
            <TurnIndicator isMyTurn={isMyTurn} />
          )}
        </AnimatePresence>
        <PoolDisplay pool={gameState.pool || 0} currentBet={gameState.currentBet || 0} />
        {gameState.message && (
          <motion.p
            key={gameState.message}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-amber-200/70 text-sm text-center max-w-xs"
          >
            {gameState.message}
          </motion.p>
        )}
      </div>

      {/* My cards */}
      <div className="flex-none pb-2">
        <div className="flex gap-3 justify-center mb-4">
          {(myPlayer?.hand || [null, null, null]).map((card, i) => (
            <motion.div
              key={i}
              initial={{ y: 50, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.3 + i * 0.15, type: 'spring' }}
            >
              <CardSlot
                card={card}
                faceUp={!!card && (myPlayer?.seen || isFinished)}
                size="lg"
              />
            </motion.div>
          ))}
        </div>

        {/* My info */}
        <div className="flex justify-center mb-3">
          <PlayerInfo
            player={myPlayer}
            isCurrentTurn={isMyTurn}
          />
        </div>

        {/* Actions */}
        {!isFinished && isMyTurn && myPlayer && !myPlayer.packed && (
          <ActionPanel
            onBet={handleBet}
            onSee={handleSee}
            onPack={handlePack}
            onShow={handleShow}
            hasSeen={myPlayer?.seen}
            currentBet={gameState.currentBet || 10}
            minBet={gameState.currentBet || 10}
            maxBet={(gameState.currentBet || 10) * 2}
            balance={myPlayer?.balance || 0}
          />
        )}

        {!isFinished && !isMyTurn && !myPlayer?.packed && (
          <div className="text-center py-4 text-gray-400 text-sm">
            Waiting for opponent's move...
          </div>
        )}

        {myPlayer?.packed && !isFinished && (
          <div className="text-center py-4 text-red-400 text-sm font-medium">
            You packed. Waiting for round to end...
          </div>
        )}
      </div>

      {/* Game Over Overlay */}
      <AnimatePresence>
        {isFinished && (
          <GameOverScreen
            gameState={gameState}
            myId={myId}
            onRematch={handleRematch}
            onLeave={handleLeave}
          />
        )}
      </AnimatePresence>
    </div>
  );
}
