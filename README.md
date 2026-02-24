<div align="center">

# ♠ BLACKACE

### Multiplayer 3-Card Poker — Play Anywhere, Anytime

<br/>

![Java](https://img.shields.io/badge/Backend-Spring%20Boot-6DB33F?style=for-the-badge&logo=spring&logoColor=white)
![React](https://img.shields.io/badge/Frontend-React-61DAFB?style=for-the-badge&logo=react&logoColor=black)
![WebSocket](https://img.shields.io/badge/Realtime-WebSocket-010101?style=for-the-badge&logo=socketdotio&logoColor=white)
![TailwindCSS](https://img.shields.io/badge/Styles-Tailwind%20CSS-38B2AC?style=for-the-badge&logo=tailwind-css&logoColor=white)
![License](https://img.shields.io/badge/License-MIT-yellow?style=for-the-badge)

**A real-time, multiplayer card game with smooth animations, responsive design, and free-tier deployment.**

[Live Demo](#deployment) · [Features](#features) · [Tech Stack](#tech-stack) · [Getting Started](#getting-started)

</div>

---

## 🎮 Features

- **Real-time Multiplayer** — Play live against a friend via WebSocket (STOMP over SockJS)
- **Room System** — Create a private room and share the 6-character code to invite your opponent
- **Teen Patti Rules** — Authentic 3-card poker with proper hand rankings and betting mechanics
- **Card Animations** — Smooth flip, deal, and reveal animations powered by Framer Motion
- **Responsive UI** — Beautiful felt-table design that works on desktop and mobile
- **Blind/Seen Play** — Choose to play blind or see your cards (affects bet multiplier)
- **Rematch System** — Instant rematch with running balances across rounds
- **Live Turn Indicator** — Glowing pulse effects show whose turn it is
- **Disconnect Handling** — Graceful opponent disconnect detection with auto-notification

## 🃏 Hand Rankings (High → Low)

| Rank | Hand | Description |
|------|------|-------------|
| 🥇 | **Trail** | Three of a Kind (e.g., K-K-K) |
| 🥈 | **Coloured Sequence** | Straight Flush (e.g., 7♠-8♠-9♠) |
| 🥉 | **Sequence** | Straight (e.g., 5♣-6♥-7♠) |
| 4 | **Colour** | Flush — 3 cards of same suit |
| 5 | **Pair** | Two cards of same rank |
| 6 | **High Card** | Highest card wins |

> **Special:** A-2-3 is the lowest valid sequence (not the highest).

## 🛠️ Tech Stack

| Layer | Technology |
|-------|-----------|
| **Frontend** | React 18, Vite 5, Tailwind CSS 3, Framer Motion |
| **Backend** | Java 17, Spring Boot 3.2, STOMP WebSocket, SockJS |
| **Deployment** | Vercel (frontend), Render.com (backend via Docker) |
| **Build** | Maven (backend), npm (frontend) |

## 📁 Project Structure

```
blackace/
├── backend/                    # Spring Boot backend
│   ├── src/main/java/com/cardgame/
│   │   ├── config/             # WebSocket, CORS configuration
│   │   ├── controller/         # STOMP message handlers
│   │   ├── game/               # Game room state & logic
│   │   ├── logic/              # Hand evaluator & rankings
│   │   ├── message/            # DTO records
│   │   └── model/              # Card, Deck, Hand, Player
│   ├── Dockerfile              # Multi-stage Docker build
│   └── pom.xml
├── frontend/                   # React + Vite frontend
│   ├── src/
│   │   ├── components/         # CardSlot, ActionPanel, PlayerInfo, etc.
│   │   ├── pages/              # Lobby, Waiting Room, Game Board
│   │   └── hooks/              # useGameSocket (STOMP client)
│   ├── public/cards/           # 52 card PNG assets
│   └── vercel.json
├── render.yaml                 # Render.com blueprint
└── README.md
```

## 🚀 Getting Started

### Prerequisites

- **Node.js** 18+ and npm
- **Java 17+** (for backend — or use Docker)

### Frontend (Local Dev)

```bash
cd frontend
npm install
npm run dev
```

Opens at `http://localhost:5173`

### Backend (Local Dev)

```bash
cd backend
./mvnw spring-boot:run        # Linux/Mac
mvnw.cmd spring-boot:run      # Windows
```

Starts at `http://localhost:8080`

### Backend (Docker)

```bash
cd backend
docker build -t blackace-backend .
docker run -p 8080:8080 blackace-backend
```

## 🌐 Deployment

### Frontend → Vercel (Free)

1. Push to GitHub
2. Import repo on [vercel.com](https://vercel.com)
3. Set **Root Directory** → `frontend`
4. Add environment variable: `VITE_WS_URL` = `https://your-backend.onrender.com/ws`
5. Deploy!

### Backend → Render.com (Free)

1. Push to GitHub
2. Go to [render.com](https://render.com) → **New Blueprint**
3. Connect repo — Render auto-detects `render.yaml`
4. Deploy!

> **Note:** Free-tier Render services spin down after inactivity. The first connection may take 30-60 seconds while the server wakes up.

## 🎯 How to Play

1. **Host** enters their name and creates a room
2. **Host** shares the 6-character room code with a friend
3. **Friend** enters their name, pastes the code, and joins
4. **Host** clicks "Start Game" — cards are dealt!
5. Each turn, you can:
   - **Bet** — Place chips (adjust multiplier with +/-)
   - **See** — Reveal your cards to yourself (increases min bet)
   - **Show** — Force a showdown and compare hands
   - **Pack** — Fold and forfeit the pot

## 👥 Team

<div align="center">

| | Name | Role |
|---|------|------|
| 🎯 | **Devrajsinh Gohil** | Developer |
| 🎯 | **Vedantsinh Vaghela** | Developer |
| 🎯 | **Jay Nasit** | Developer |

</div>

## 📄 License

This project is open source and available under the [MIT License](LICENSE).

---

<div align="center">

**♠ ♥ ♣ ♦**

*Built with passion for cards and code*

</div>
