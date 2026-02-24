package com.cardgame.model;

import java.util.Arrays;
import java.util.List;

public class Hand {
    private final Card[] cards;

    public Hand(Card c1, Card c2, Card c3) {
        this.cards = new Card[]{c1, c2, c3};
    }

    public Card[] getCards() {
        return cards;
    }

    public Card getCard(int index) {
        return cards[index];
    }

    /** Returns cards sorted by value ascending */
    public Card[] getSorted() {
        Card[] sorted = cards.clone();
        Arrays.sort(sorted);
        return sorted;
    }

    public List<String> getCardCodes() {
        return Arrays.stream(cards).map(Card::getCode).toList();
    }

    @Override
    public String toString() {
        return "[" + cards[0] + ", " + cards[1] + ", " + cards[2] + "]";
    }
}
