package com.cardgame.game;

import com.cardgame.logic.HandEvaluator;
import com.cardgame.model.Deck;
import com.cardgame.model.Hand;
import com.cardgame.model.Player;

import java.util.ArrayList;
import java.util.HashMap;
import java.util.List;
import java.util.Map;

public class GameRoom {
    private final String roomId;
    private Player host;
    private Player joiner;
    private Deck deck;
    private int pool;
    private int currentBet;
    private String currentTurn; // host player id or joiner player id
    private GamePhase phase;
    private String winner;
    private String winHandName;
    private int winAmount;
    private int roundNumber;

    public GameRoom(String roomId) {
        this.roomId = roomId;
        this.pool = 0;
        this.currentBet = 10;
        this.phase = GamePhase.WAITING;
        this.roundNumber = 0;
    }

    public String getRoomId() { return roomId; }

    public Player getHost() { return host; }
    public void setHost(Player host) { this.host = host; }

    public Player getJoiner() { return joiner; }
    public void setJoiner(Player joiner) { this.joiner = joiner; }

    public int getPool() { return pool; }
    public void setPool(int pool) { this.pool = pool; }

    public int getCurrentBet() { return currentBet; }
    public void setCurrentBet(int currentBet) { this.currentBet = currentBet; }

    public String getCurrentTurn() { return currentTurn; }
    public void setCurrentTurn(String currentTurn) { this.currentTurn = currentTurn; }

    public GamePhase getPhase() { return phase; }
    public void setPhase(GamePhase phase) { this.phase = phase; }

    public String getWinner() { return winner; }
    public void setWinner(String winner) { this.winner = winner; }

    public String getWinHandName() { return winHandName; }
    public void setWinHandName(String winHandName) { this.winHandName = winHandName; }

    public int getRoundNumber() { return roundNumber; }

    public boolean isFull() {
        return host != null && joiner != null;
    }

    public Player getPlayerById(String playerId) {
        if (host != null && host.getId().equals(playerId)) return host;
        if (joiner != null && joiner.getId().equals(playerId)) return joiner;
        return null;
    }

    public Player getOpponent(String playerId) {
        if (host != null && host.getId().equals(playerId)) return joiner;
        if (joiner != null && joiner.getId().equals(playerId)) return host;
        return null;
    }

    /** Deal cards and start the game */
    public void startGame() {
        this.deck = new Deck();
        this.deck.shuffle();

        this.host.setHand(deck.dealHand());
        this.joiner.setHand(deck.dealHand());

        this.host.setSeen(false);
        this.host.setPacked(false);
        this.joiner.setSeen(false);
        this.joiner.setPacked(false);

        this.pool = 0;
        this.currentBet = 10;
        this.currentTurn = host.getId();
        this.phase = GamePhase.PLAYING;
        this.winner = null;
        this.winHandName = null;
        this.winAmount = 0;
        this.roundNumber++;
    }

    /** Reset for rematch — keep players, continue with current balances */
    public void rematch() {
        startGame();
    }

    /** Place a bet */
    public void placeBet(String playerId, int betAmount) {
        Player player = getPlayerById(playerId);
        if (player == null || !currentTurn.equals(playerId)) return;
        if (phase != GamePhase.PLAYING) return;

        player.deductBalance(betAmount);
        this.pool += betAmount;
        this.currentBet = betAmount;

        // Switch turn
        this.currentTurn = getOpponent(playerId).getId();
    }

    /** Player folds */
    public void pack(String playerId) {
        Player player = getPlayerById(playerId);
        Player opponent = getOpponent(playerId);
        if (player == null) return;

        player.setPacked(true);
        this.winner = opponent.getId();
        this.winHandName = "Opponent Packed";
        this.winAmount = pool;
        opponent.setBalance(opponent.getBalance() + pool);
        this.pool = 0;
        this.phase = GamePhase.FINISHED;
    }

    /** Show cards and determine winner */
    public void show(String playerId) {
        if (phase != GamePhase.PLAYING) return;
        if (!currentTurn.equals(playerId)) return;

        HandEvaluator.CompareResult result = HandEvaluator.determineWinner(
            host.getHand(), joiner.getHand()
        );

        if (result.winner().equals("draw")) {
            // Split pot on draw
            int half = pool / 2;
            host.setBalance(host.getBalance() + half);
            joiner.setBalance(joiner.getBalance() + (pool - half));
            this.winner = "draw";
            this.winHandName = result.handName() + " (Draw)";
            this.winAmount = half;
        } else {
            Player winningPlayer = result.winner().equals("1") ? host : joiner;
            this.winner = winningPlayer.getId();
            this.winHandName = result.handName();
            this.winAmount = pool;
            winningPlayer.setBalance(winningPlayer.getBalance() + pool);
        }
        this.pool = 0;
        this.phase = GamePhase.FINISHED;
    }

    /** Player sees their cards */
    public void seeCards(String playerId) {
        Player player = getPlayerById(playerId);
        if (player != null && phase == GamePhase.PLAYING) {
            player.setSeen(true);
        }
    }

    /** Build state update map customized per player (hides opponent cards) */
    public Map<String, Object> toStateForPlayer(String playerId) {
        Map<String, Object> state = new HashMap<>();
        state.put("roomId", roomId);
        state.put("phase", phase.name());
        state.put("pool", pool);
        state.put("currentBet", currentBet);
        state.put("currentTurn", currentTurn);
        state.put("winner", winner);
        state.put("winHandName", winHandName);
        state.put("winAmount", winAmount);
        state.put("roundNumber", roundNumber);

        Player me = getPlayerById(playerId);
        Player opp = getOpponent(playerId);

        List<Map<String, Object>> players = new ArrayList<>();

        if (me != null) {
            Map<String, Object> meInfo = new HashMap<>();
            meInfo.put("id", me.getId());
            meInfo.put("name", me.getName());
            meInfo.put("balance", me.getBalance());
            meInfo.put("seen", me.isSeen());
            meInfo.put("packed", me.isPacked());
            if (me.getHand() != null) {
                meInfo.put("hand", me.getHand().getCardCodes());
            }
            players.add(meInfo);
        }

        if (opp != null) {
            Map<String, Object> oppInfo = new HashMap<>();
            oppInfo.put("id", opp.getId());
            oppInfo.put("name", opp.getName());
            oppInfo.put("balance", opp.getBalance());
            oppInfo.put("seen", opp.isSeen());
            oppInfo.put("packed", opp.isPacked());
            // Only show opponent cards when game is finished (show)
            if (phase == GamePhase.FINISHED && opp.getHand() != null) {
                oppInfo.put("hand", opp.getHand().getCardCodes());
            }
            players.add(oppInfo);
        }

        state.put("players", players);

        return state;
    }
}
