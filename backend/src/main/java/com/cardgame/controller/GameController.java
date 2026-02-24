package com.cardgame.controller;

import com.cardgame.game.GamePhase;
import com.cardgame.game.GameRoom;
import com.cardgame.game.GameRoomManager;
import com.cardgame.message.CreateRoomMessage;
import com.cardgame.message.GameActionMessage;
import com.cardgame.message.JoinRoomMessage;
import org.springframework.messaging.handler.annotation.MessageMapping;
import org.springframework.messaging.handler.annotation.Payload;
import org.springframework.messaging.simp.SimpMessageHeaderAccessor;
import org.springframework.messaging.simp.SimpMessagingTemplate;
import org.springframework.stereotype.Controller;

import java.util.Map;

@Controller
public class GameController {

    private final GameRoomManager roomManager;
    private final SimpMessagingTemplate messagingTemplate;

    public GameController(GameRoomManager roomManager, SimpMessagingTemplate messagingTemplate) {
        this.roomManager = roomManager;
        this.messagingTemplate = messagingTemplate;
    }

    @MessageMapping("/create-room")
    public void createRoom(@Payload CreateRoomMessage msg, SimpMessageHeaderAccessor headerAccessor) {
        String sessionId = headerAccessor.getSessionId();
        GameRoom room = roomManager.createRoom(sessionId, msg.playerName());

        // Send room info back to creator via their personal queue
        messagingTemplate.convertAndSendToUser(
            sessionId,
            "/queue/room-created",
            Map.of("roomId", room.getRoomId(), "playerId", sessionId),
            createHeaders(sessionId)
        );
    }

    @MessageMapping("/join-room")
    public void joinRoom(@Payload JoinRoomMessage msg, SimpMessageHeaderAccessor headerAccessor) {
        String sessionId = headerAccessor.getSessionId();
        GameRoom room = roomManager.joinRoom(msg.roomId().toUpperCase(), sessionId, msg.playerName());

        if (room == null) {
            messagingTemplate.convertAndSendToUser(
                sessionId,
                "/queue/error",
                Map.of("message", "Room not found or already full"),
                createHeaders(sessionId)
            );
            return;
        }

        // Notify joiner
        messagingTemplate.convertAndSendToUser(
            sessionId,
            "/queue/room-joined",
            Map.of("roomId", room.getRoomId(), "playerId", sessionId),
            createHeaders(sessionId)
        );

        // Broadcast updated state to both players
        broadcastState(room);
    }

    @MessageMapping("/game-action")
    public void handleAction(@Payload GameActionMessage msg, SimpMessageHeaderAccessor headerAccessor) {
        String sessionId = headerAccessor.getSessionId();
        GameRoom room = roomManager.getRoom(msg.roomId());

        if (room == null) return;

        switch (msg.action()) {
            case "start" -> {
                // Only host can start
                if (room.getHost().getId().equals(sessionId) && room.isFull()) {
                    room.startGame();
                    broadcastState(room);
                }
            }
            case "bet" -> {
                if (room.getCurrentTurn().equals(sessionId) && room.getPhase() == GamePhase.PLAYING) {
                    int betAmount = msg.amount() > 0 ? msg.amount() : room.getCurrentBet();
                    // Validate bet
                    var player = room.getPlayerById(sessionId);
                    if (betAmount > player.getBalance()) return;
                    room.placeBet(sessionId, betAmount);
                    broadcastState(room);
                }
            }
            case "pack" -> {
                if (room.getPhase() == GamePhase.PLAYING) {
                    room.pack(sessionId);
                    broadcastState(room);
                }
            }
            case "show" -> {
                if (room.getPhase() == GamePhase.PLAYING) {
                    room.show(sessionId);
                    broadcastState(room);
                }
            }
            case "see" -> {
                room.seeCards(sessionId);
                broadcastState(room);
            }
            case "rematch" -> {
                if (room.getPhase() == GamePhase.FINISHED && room.isFull()) {
                    room.rematch();
                    broadcastState(room);
                }
            }
        }
    }

    /** Send personalized state to each player in the room */
    private void broadcastState(GameRoom room) {
        if (room.getHost() != null) {
            String hostId = room.getHost().getId();
            messagingTemplate.convertAndSendToUser(
                hostId,
                "/queue/game-state",
                room.toStateForPlayer(hostId),
                createHeaders(hostId)
            );
        }
        if (room.getJoiner() != null) {
            String joinerId = room.getJoiner().getId();
            messagingTemplate.convertAndSendToUser(
                joinerId,
                "/queue/game-state",
                room.toStateForPlayer(joinerId),
                createHeaders(joinerId)
            );
        }
    }

    private org.springframework.messaging.MessageHeaders createHeaders(String sessionId) {
        SimpMessageHeaderAccessor accessor = SimpMessageHeaderAccessor.create();
        accessor.setSessionId(sessionId);
        accessor.setLeaveMutable(true);
        return accessor.getMessageHeaders();
    }
}
