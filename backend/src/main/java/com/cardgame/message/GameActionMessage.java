package com.cardgame.message;

public record GameActionMessage(String roomId, String action, int amount) {
    // action: "bet", "pack", "show", "see", "start", "rematch"
}
