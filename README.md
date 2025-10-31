# CourtIQ Full-Stack Assessment

This is a full-stack demo application built for the CourtIQ take-home assessment. It simulates a video platform where users can manage a token wallet and spend tokens to persistently unlock premium analysis for different videos.

The application features a mock login, a video catalog, a wallet page with transaction history, and a video detail page where users can redeem tokens for two different tiers of analysis (Basic and Deep).

## ✨ Core Features

* **Persistent Unlocks:** Unlocked analysis is saved to the backend (`users.json`). The user's permissions stay even after a page refresh or logging back in.
* **Token Wallet:** A dedicated wallet page where users can:
    * See their current balance.
    * Buy new tokens (with a confirmation modal).
    * View a complete, sorted transaction history for all purchases and spends.
* **Multi-Tier Redemption:** The video page features two separate unlockable products ("Basic Analysis" and "Deep Analysis"), each with its own cost and dummy data (statistics and a heatmap).
* **Clean Architecture:**
    * **Frontend:** A multi-page React app where `App.jsx` acts as a central router and state manager.
    * **Backend:** A simple Express server that manages data by reading from and writing to JSON files.
    * **Separated Data:** Video metadata (`videos.json`) is kept separate from the purchasable products (`features.json`).

## 🛠️ Tech Stack

* **Backend:** Node.js, Express.js
* **Frontend:** React (Vite), Axios
* **Database:** Mock JSON files for users, videos, features, and transactions.

---

## 🏃 How to Run

You will need two terminals to run this project: one for the backend and one for the frontend.

### 1. Run the Backend Server
```bash
# Go to the backend directory
cd backend

# Install dependencies
npm install

# Start the server (runs on http://localhost:5001)
npm run dev