package com.cardgame.game;

import com.cardgame.model.Player;
import org.springframework.stereotype.Component;

import java.util.Map;
import java.util.UUID;
import java.util.concurrent.ConcurrentHashMap;

@Component
public class GameRoomManager {
    private final Map<String, GameRoom> rooms = new ConcurrentHashMap<>();

    /** Create a new room with a 6-char code */
    public GameRoom createRoom(String playerId, String playerName) {
        String roomId = generateRoomId();
        GameRoom room = new GameRoom(roomId);
        Player host = new Player(playerId, playerName);
        room.setHost(host);
        rooms.put(roomId, room);
        return room;
    }

    /** Join an existing room */
    public GameRoom joinRoom(String roomId, String playerId, String playerName) {
        GameRoom room = rooms.get(roomId);
        if (room == null) return null;
        if (room.isFull()) return null;

        Player joiner = new Player(playerId, playerName);
        room.setJoiner(joiner);
        return room;
    }

    public GameRoom getRoom(String roomId) {
        return rooms.get(roomId);
    }

    public void removeRoom(String roomId) {
        rooms.remove(roomId);
    }

    /** Find room by player session id */
    public GameRoom findRoomByPlayerId(String playerId) {
        for (GameRoom room : rooms.values()) {
            if (room.getPlayerById(playerId) != null) {
                return room;
            }
        }
        return null;
    }

    private String generateRoomId() {
        // 6-char uppercase code
        return UUID.randomUUID().toString().substring(0, 6).toUpperCase();
    }
}
