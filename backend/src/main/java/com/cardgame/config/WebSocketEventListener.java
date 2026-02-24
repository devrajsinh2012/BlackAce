package com.cardgame.config;

import com.cardgame.game.GameRoom;
import com.cardgame.game.GameRoomManager;
import org.springframework.context.event.EventListener;
import org.springframework.messaging.simp.SimpMessagingTemplate;
import org.springframework.stereotype.Component;
import org.springframework.web.socket.messaging.SessionDisconnectEvent;

import java.util.Map;

@Component
public class WebSocketEventListener {

    private final GameRoomManager roomManager;
    private final SimpMessagingTemplate messagingTemplate;

    public WebSocketEventListener(GameRoomManager roomManager, SimpMessagingTemplate messagingTemplate) {
        this.roomManager = roomManager;
        this.messagingTemplate = messagingTemplate;
    }

    @EventListener
    public void handleSessionDisconnect(SessionDisconnectEvent event) {
        String sessionId = event.getSessionId();
        GameRoom room = roomManager.findRoomByPlayerId(sessionId);

        if (room != null) {
            // Notify the other player
            var opponent = room.getOpponent(sessionId);
            if (opponent != null) {
                messagingTemplate.convertAndSendToUser(
                    opponent.getId(),
                    "/queue/player-disconnected",
                    Map.of("message", "Your opponent has disconnected"),
                    createHeaders(opponent.getId())
                );
            }
            // Clean up the room
            roomManager.removeRoom(room.getRoomId());
        }
    }

    private org.springframework.messaging.MessageHeaders createHeaders(String sessionId) {
        var accessor = org.springframework.messaging.simp.SimpMessageHeaderAccessor.create();
        accessor.setSessionId(sessionId);
        accessor.setLeaveMutable(true);
        return accessor.getMessageHeaders();
    }
}
