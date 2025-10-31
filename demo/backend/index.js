import express from 'express';
import cors from 'cors';
import fs from 'fs/promises';
import path from 'path';
import { randomUUID } from 'crypto';

// --- File Paths (Unchanged) ---
const USERS_FILE = path.join(process.cwd(), 'data', 'users.json');
const FEATURES_FILE = path.join(process.cwd(), 'data', 'features.json');
const TRANSACTIONS_FILE = path.join(process.cwd(), 'data', 'transactions.json');
const VIDEOS_FILE = path.join(process.cwd(), 'data', 'videos.json');

// --- Helper Functions (Unchanged) ---
const readData = async (filePath) => {
     try {
         const data = await fs.readFile(filePath, 'utf8');
         if (!data) { return []; }
         return JSON.parse(data);
     } catch (err) {
         console.error(`Error reading file from ${filePath}:`, err);
         throw err;
     }
};

const writeData = async (filePath, data) => {
     try {
         await fs.writeFile(filePath, JSON.stringify(data, null, 2), 'utf8');
     } catch (err) {
         console.error(`Error writing file to ${filePath}:`, err);
         throw err;
     }
};

// --- App Setup ---
const app = express();
const PORT = process.env.PORT || 5001;

// 👇 NEW: Specific CORS Configuration
const corsOptions = {
  origin: function (origin, callback) {
    // Allow requests from any localhost or github.dev subdomain
    if (!origin || origin.startsWith('http://localhost') || origin.endsWith('.app.github.dev')) {
      callback(null, true);
    } else {
      callback(new Error('Not allowed by CORS'));
    }
  }
};
app.use(cors(corsOptions));
// --- End of NEW CORS Config ---

app.use(express.json()); // Allow to read JSON from request bodies

// --- API Endpoints ---

// 1. GET User Profile (Unchanged)
app.get('/api/user/:userId/profile', async (req, res) => {
     try {
         const { userId } = req.params;
         const users = await readData(USERS_FILE);
         const user = users.find(u => u.id === userId);
         if (!user) return res.status(404).json({ message: 'User not found' });
    
         res.json({ 
            balance: user.tokenBalance,
            unlockedFeatures: user.unlockedFeatures || []
         });
     } catch (err) {
         res.status(500).json({ message: 'Error fetching user profile' });
     }
});

// 2. GET Videos (Unchanged)
app.get('/api/videos', async (req, res) => {
     try {
         const videos = await readData(VIDEOS_FILE);
         res.json(videos);
     } catch (err) {
         res.status(500).json({ message: 'Error fetching videos' });
     }
});

// 3. POST Buy Tokens (Unchanged)
app.post('/api/user/:userId/buy-tokens', async (req, res) => {
  // (Your existing code for this is fine)
     try {
         const { userId } = req.params;
         const { amount } = req.body;
         if (typeof amount !== 'number' || amount <= 0) {
            return res.status(400).json({ message: 'Invalid amount' });
         }
         const users = await readData(USERS_FILE);
         let userFound = false;
         let newBalance = 0;
         const updatedUsers = users.map(user => {
            if (user.id === userId) {
              userFound = true;
              user.tokenBalance += amount;
              newBalance = user.tokenBalance;
            }
            return user;
         });
         if (!userFound) return res.status(404).json({ message: 'User not found' });
         await writeData(USERS_FILE, updatedUsers);
         try {
            const transactions = await readData(TRANSACTIONS_FILE);
            const newTransaction = {
                   id: randomUUID(), userId: userId, type: 'buy',
                   amount: amount, feature: 'Token Purchase',
                   timestamp: new Date().toISOString()
            };
            transactions.push(newTransaction);
            await writeData(TRANSACTIONS_FILE, transactions);
         } catch(err) {
            console.error("Error logging transaction: ", err);
         }
         res.json({ newBalance: newBalance });
     } catch (err) {
         console.error("Error saving user balance: ", err);
         res.status(500).json({ message: 'Error purchasing tokens' });
     }
});

// 4. POST Unlock Feature (Unchanged)
app.post('/api/user/:userId/unlock-feature', async (req, res) => {
  // (Your existing code for this is fine)
     try {
         const { userId } = req.params;
         const { featureId } = req.body;
         if (!featureId) return res.status(400).json({ message: 'Feature ID is required' });

         const [users, features] = await Promise.all([readData(USERS_FILE), readData(FEATURES_FILE)]);
         const user = users.find(u => u.id === userId);
         const feature = features.find(f => f.id === featureId);

         if (!user) return res.status(404).json({ message: 'User not found' });
         if (!feature) return res.status(404).json({ message: 'Feature not found' });

         if (user.unlockedFeatures && user.unlockedFeatures.includes(featureId)) {
            return res.status(400).json({ message: 'Feature already unlocked' });
         }
         if (user.tokenBalance >= feature.tokenCost) {
            let newBalance = 0;
            const updatedUsers = users.map(u => {
              if (u.id === userId) {
                   u.tokenBalance -= feature.tokenCost;
content
                   if (!u.unlockedFeatures) u.unlockedFeatures = [];
                   u.unlockedFeatures.push(featureId);
                   newBalance = u.tokenBalance;
              }
              return u;
            });
            await writeData(USERS_FILE, updatedUsers);
            try {
              const transactions = await readData(TRANSACTIONS_FILE);
              const newTransaction = {
                       id: randomUUID(), userId: userId, type: 'spend',
                       amount: feature.tokenCost, feature: feature.name,
                       timestamp: new Date().toISOString()
              };
              transactions.push(newTransaction);
              await writeData(TRANSACTIONS_FILE, transactions);
            } catch(err) {
              console.error("Error logging transaction: ", err);
            }
            res.json({ 
              success: true, message: 'Feature unlocked!', 
              newBalance: newBalance,
              unlockedFeatures: user.unlockedFeatures 
            });
         } else {
            res.status(400).json({ 
              success: false, message: 'Insufficient funds', 
              balance: user.tokenBalance 
            });
         }
     } catch (err) {
         console.error("Unlock feature error: ", err);
         res.status(500).json({ message: 'Error unlocking feature' });
     }
});

// 5. 👇 NEW: Added the missing transactions endpoint
app.get('/api/user/:userId/transactions', async (req, res) => {
     try {
         const { userId } = req.params;
         const transactions = await readData(TRANSACTIONS_FILE);

         const userTransactions = transactions
         .filter(t => t.userId === userId)
         .sort((a, b) => new Date(b.timestamp) - new Date(a.timestamp));

         res.json(userTransactions); // Send the array directly
         } catch (err) {
         res.status(500).json({ message: 'Error fetching transactions' });
     }
});


// --- Start Server ---
app.listen(PORT, () => {
     console.log(`Backend is running on http://localhost:${PORT}`);
});