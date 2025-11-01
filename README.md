# CourtIQ Full-Stack Assessment

This is a full-stack demo application built for the CourtIQ take-home assessment. It simulates a video platform where users can manage a token wallet and spend those tokens to persistently unlock premium, multi-tier analysis for different videos.

The application features a mock login, a video catalog, a dedicated wallet page, and separate video detail pages. All purchases are saved on the backend, so unlocked content remains unlocked even after a page refresh.

## ✨ Core Features

* **Persistent Unlocks:** Unlocked analysis (both "Basic" and "Deep") is saved to the backend (`users.json`). The user's permissions are fetched on login and persist across sessions.
* **Multi-Tier Redemption:** Each video offers two different unlockable products ("Basic Analysis" and "Deep Analysis"), each with its own token cost.
* **Dedicated Wallet Page:** A central page to:
    * View current token balance.
    * Buy new tokens (with a confirmation modal).
    * View a complete, sorted transaction history for all purchases and spends.
* **Dynamic API Handling:** The frontend automatically detects if it's running on `localhost` or in a cloud environment (like GitHub Codespaces) and sets the correct backend API URL with no code changes needed.
* **Fully Dockerized:** The entire application (frontend and backend) can be built and run with a single command.

## 🛠️ Tech Stack

* **Backend:** Node.js, Express.js
* **Frontend:** React (Vite), Axios
* **Database:** Mock JSON files for users, videos, features, and transactions.
* **Containerization:** Docker & Docker Compose

---

## 🏃 How to Run

There are two ways to run this project. The Docker method is recommended as it's the simplest.

### Option 1: Run with Docker (Recommended)

This method builds and runs both the frontend and backend in isolated containers. You must have **Docker Desktop** installed and running.

1.  Open your terminal in the main project root folder (the one containing `docker-compose.yml`).
2.  Run the following command:
    ```bash
    docker compose up --build
    ```
    *(Note: If `docker compose` fails, you may have an older version. Try `docker-compose up --build` with a hyphen.)*

3.  Once both services are running, you can access the app in your browser:
    * **Frontend App:** `http://localhost:5173`

### Option 2: Run Manually (No Docker)

This method requires you to run two separate terminals.

#### Terminal 1: Start the Backend

```bash
# Navigate to the backend folder
cd backend

# Install dependencies
npm install

# Start the server
npm run dev
```


## 📐 System Design & Data Flow

This project is built with a decoupled frontend/backend architecture. The `App.jsx` component on the frontend acts as a central router and state manager, fetching all necessary data on login and passing it down to child components.

### 1. User Interaction Flow

1.  **Login:** The user lands on a mock **Login Page**. When they click "Log In," the `handleLogin` event in `App.jsx` is triggered.
2.  **Data Fetching:** `App.jsx` calls two backend endpoints in parallel:
    * `GET /api/user/user-123/profile` (to get balance and `unlockedFeatures`)
    * `GET /api/videos` (to get the list of all videos)
3.  **State Update:** `App.jsx` saves this data to its internal state and navigates the user to the **Home Page**.
4.  **Navigation:**
    * On the **Home Page**, the user sees their balance and a list of videos.
    * Clicking "Buy Tokens" navigates to the **Wallet Page**.
    * Clicking "Watch" on a video navigates to the **Video Page** for that specific item.
5.  **Redemption (Video Page):**
    * The page checks the `unlockedFeatures` list (passed down from `App.jsx`) to see if the "Basic" or "Deep" analysis for this video is already purchased.
    * If **not**, it shows an "Unlock" button.
    * When clicked, it calls `POST /api/user/user-123/unlock-feature` with the `featureId` (e.g., `vid-001-basic`).
    * The backend validates the purchase, deducts the tokens, and saves the `featureId` to `users.json`.
    * The backend responds with the new balance and the *entire* updated list of unlocked features.
    * `App.jsx` receives this new list and updates its state, causing the `VideoPage` to re-render and show the unlocked dummy data.
6.  **Persistence:** Because the unlocked list is fetched from the backend on login, all purchases are persistent, even after a page refresh.

### 2. Database Schema (JSON Files)

* **`users.json`**: Stores user data, balance, and the list of unlocked feature IDs.
    ```json
    [
      {
        "id": "user-123",
        "name": "Danial Asyraff",
        "tokenBalance": 50,
        "unlockedFeatures": [
          "vid-002-basic"
        ]
      }
    ]
    ```
* **`videos.json`**: Stores the core metadata for each video.
    ```json
    [
      { 
        "id": "vid-001", 
        "title": "Futsal Match Highlights: Team A vs B", 
        "duration": "05:30" 
      }
    ]
    ```
* **`features.json`**: Stores the "products" that can be sold. The `id` links them to a video.
    ```json
    [
      { 
        "id": "vid-001-basic", 
        "name": "Basic Analysis: Team A vs B", 
        "tokenCost": 5 
      },
      { 
        "id": "vid-001-deep", 
        "name": "Deep Analysis: Team A vs B", 
        "tokenCost": 15 
      }
    ]
    ```
* **`transactions.json`**: A log of all 'buy' and 'spend' actions.
    ```json
    [
      {
        "id": "a1b2c3d4-...",
        "userId": "user-123",
        "type": "spend",
        "amount": 5,
        "feature": "Basic Analysis: Team A vs B",
        "timestamp": "2025-10-31T12:00:00.000Z"
      }
    ]
    ```

---