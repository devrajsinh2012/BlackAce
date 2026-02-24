package com.cardgame.model;

import java.util.Objects;

public class Card implements Comparable<Card> {
    private final Rank rank;
    private final Suit suit;

    public Card(Rank rank, Suit suit) {
        this.rank = rank;
        this.suit = suit;
    }

    public Rank getRank() { return rank; }
    public Suit getSuit() { return suit; }
    public int getValue() { return rank.getValue(); }

    /** Returns the 2-char code like "AH", "0S", "KD" matching ALLCards filenames */
    public String getCode() {
        return rank.getCode() + suit.getCode();
    }

    /** Parse a 2-char code like "AH" into a Card */
    public static Card fromCode(String code) {
        if (code == null || code.length() != 2) {
            throw new IllegalArgumentException("Invalid card code: " + code);
        }
        Rank rank = Rank.fromCode(String.valueOf(code.charAt(0)));
        Suit suit = Suit.fromCode(String.valueOf(code.charAt(1)));
        return new Card(rank, suit);
    }

    @Override
    public int compareTo(Card other) {
        return Integer.compare(this.getValue(), other.getValue());
    }

    @Override
    public boolean equals(Object o) {
        if (this == o) return true;
        if (o == null || getClass() != o.getClass()) return false;
        Card card = (Card) o;
        return rank == card.rank && suit == card.suit;
    }

    @Override
    public int hashCode() {
        return Objects.hash(rank, suit);
    }

    @Override
    public String toString() {
        return rank.getCode() + suit.getSymbol();
    }
}
