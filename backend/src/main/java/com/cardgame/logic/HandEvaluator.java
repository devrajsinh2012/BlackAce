package com.cardgame.logic;

import com.cardgame.model.Card;
import com.cardgame.model.Hand;

import java.util.Arrays;

/**
 * Evaluates Teen Patti / 3-card poker hands.
 *
 * Hand rankings (highest to lowest):
 *   5 - Trail        (three of a kind)
 *   4 - Coloured Sequence (straight flush)
 *   3 - Sequence     (straight / run)
 *   2 - Colour       (flush)
 *   1 - Pair
 *   0 - High Card
 */
public class HandEvaluator {

    public static final String[] HAND_NAMES = {
        "High Card", "Pair", "Colour", "Sequence", "Coloured Sequence", "Trail"
    };

    /**
     * Returns the hand rank (0-5) for the given hand.
     */
    public static int evaluate(Hand hand) {
        Card[] sorted = hand.getSorted();
        int v1 = sorted[0].getValue();
        int v2 = sorted[1].getValue();
        int v3 = sorted[2].getValue();

        boolean sameSuit = sorted[0].getSuit() == sorted[1].getSuit()
                        && sorted[1].getSuit() == sorted[2].getSuit();

        boolean isSequence = (v1 + 1 == v2 && v2 + 1 == v3);
        // Special case: A-2-3 wraps around
        if (v1 == 2 && v2 == 3 && v3 == 14) {
            isSequence = true;
        }

        boolean isTrail = (v1 == v2 && v2 == v3);

        if (isTrail) return 5;
        if (sameSuit && isSequence) return 4;
        if (isSequence) return 3;
        if (sameSuit) return 2;

        // Check pair
        if (v1 == v2 || v2 == v3 || v1 == v3) return 1;

        return 0;
    }

    /**
     * Returns the name of the hand type.
     */
    public static String getHandName(Hand hand) {
        return HAND_NAMES[evaluate(hand)];
    }

    /**
     * Compare two hands. Returns:
     *   positive if hand1 wins
     *   negative if hand2 wins
     *   0 if tie (shouldn't happen in practice)
     */
    public static int compare(Hand hand1, Hand hand2) {
        int rank1 = evaluate(hand1);
        int rank2 = evaluate(hand2);

        if (rank1 != rank2) {
            return Integer.compare(rank1, rank2);
        }

        // Same rank type — tiebreak
        Card[] s1 = hand1.getSorted();
        Card[] s2 = hand2.getSorted();

        switch (rank1) {
            case 5: // Trail — compare the value
                return Integer.compare(s1[0].getValue(), s2[0].getValue());

            case 4: // Coloured Sequence — compare highest card, handle A-2-3 wrap
            case 3: // Sequence
                int high1 = getSequenceHighCard(s1);
                int high2 = getSequenceHighCard(s2);
                return Integer.compare(high1, high2);

            case 2: // Colour — compare high card descending
            case 0: // High Card — compare high card descending
                for (int i = 2; i >= 0; i--) {
                    int cmp = Integer.compare(s1[i].getValue(), s2[i].getValue());
                    if (cmp != 0) return cmp;
                }
                return 0;

            case 1: // Pair — compare pair value, then kicker
                int pair1 = getPairValue(s1);
                int pair2 = getPairValue(s2);
                if (pair1 != pair2) return Integer.compare(pair1, pair2);
                int kick1 = getKickerValue(s1, pair1);
                int kick2 = getKickerValue(s2, pair2);
                return Integer.compare(kick1, kick2);

            default:
                return 0;
        }
    }

    private static int getSequenceHighCard(Card[] sorted) {
        // A-2-3 wrap: high card is 3 (not Ace)
        if (sorted[0].getValue() == 2 && sorted[1].getValue() == 3 && sorted[2].getValue() == 14) {
            return 3;
        }
        return sorted[2].getValue();
    }

    private static int getPairValue(Card[] sorted) {
        if (sorted[0].getValue() == sorted[1].getValue()) return sorted[0].getValue();
        if (sorted[1].getValue() == sorted[2].getValue()) return sorted[1].getValue();
        return sorted[0].getValue(); // shouldn't reach for a valid pair
    }

    private static int getKickerValue(Card[] sorted, int pairValue) {
        for (Card c : sorted) {
            if (c.getValue() != pairValue) return c.getValue();
        }
        return 0;
    }

    /**
     * Determine the winner. Returns "1" if player1 wins, "2" if player2 wins.
     */
    public static CompareResult determineWinner(Hand hand1, Hand hand2) {
        int cmp = compare(hand1, hand2);
        if (cmp == 0) {
            String handName = HAND_NAMES[evaluate(hand1)];
            return new CompareResult("draw", handName);
        }
        String winner = cmp > 0 ? "1" : "2";
        Hand winningHand = cmp > 0 ? hand1 : hand2;
        String handName = HAND_NAMES[evaluate(winningHand)];
        return new CompareResult(winner, handName);
    }

    public record CompareResult(String winner, String handName) {}
}
