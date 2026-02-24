package com.cardgame.model;

import java.util.ArrayList;
import java.util.Collections;
import java.util.List;

public class Deck {
    private final List<Card> cards;
    private int dealIndex;

    public Deck() {
        cards = new ArrayList<>(52);
        for (Suit suit : Suit.values()) {
            for (Rank rank : Rank.values()) {
                cards.add(new Card(rank, suit));
            }
        }
        dealIndex = 0;
    }

    public void shuffle() {
        Collections.shuffle(cards);
        dealIndex = 0;
    }

    public Card deal() {
        if (dealIndex >= cards.size()) {
            throw new IllegalStateException("No more cards in the deck");
        }
        return cards.get(dealIndex++);
    }

    public Hand dealHand() {
        Card c1 = deal();
        Card c2 = deal();
        Card c3 = deal();
        return new Hand(c1, c2, c3);
    }

    public int remaining() {
        return cards.size() - dealIndex;
    }
}
