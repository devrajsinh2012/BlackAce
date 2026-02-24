package com.cardgame.model;

public class Player {
    private String id;
    private String name;
    private int balance;
    private Hand hand;
    private boolean seen;
    private boolean packed;

    public Player(String id, String name) {
        this.id = id;
        this.name = name;
        this.balance = 1000;
        this.seen = false;
        this.packed = false;
    }

    // Getters and setters
    public String getId() { return id; }
    public void setId(String id) { this.id = id; }

    public String getName() { return name; }
    public void setName(String name) { this.name = name; }

    public int getBalance() { return balance; }
    public void setBalance(int balance) { this.balance = balance; }

    public Hand getHand() { return hand; }
    public void setHand(Hand hand) { this.hand = hand; }

    public boolean isSeen() { return seen; }
    public void setSeen(boolean seen) { this.seen = seen; }

    public boolean isPacked() { return packed; }
    public void setPacked(boolean packed) { this.packed = packed; }

    public void deductBalance(int amount) {
        this.balance -= amount;
    }
}
