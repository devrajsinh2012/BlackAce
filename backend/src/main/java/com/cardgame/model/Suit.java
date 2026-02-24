package com.cardgame.model;

public enum Suit {
    HEARTS("H", "Hearts", "♥"),
    SPADES("S", "Spades", "♠"),
    CLUBS("C", "Clubs", "♣"),
    DIAMONDS("D", "Diamonds", "♦");

    private final String code;
    private final String displayName;
    private final String symbol;

    Suit(String code, String displayName, String symbol) {
        this.code = code;
        this.displayName = displayName;
        this.symbol = symbol;
    }

    public String getCode() { return code; }
    public String getDisplayName() { return displayName; }
    public String getSymbol() { return symbol; }

    public static Suit fromCode(String code) {
        for (Suit s : values()) {
            if (s.code.equals(code)) return s;
        }
        throw new IllegalArgumentException("Unknown suit code: " + code);
    }
}
