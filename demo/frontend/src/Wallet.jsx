import React, { useState, useEffect } from 'react';
import { buyTokens, getTransactions } from './api.js';

function Wallet({ initialBalance, onBalanceUpdate, onGoHome }) {
  // --- State ---
  const [isLoading, setIsLoading] = useState(false);
  const [message, setMessage] = useState({ type: '', text: '' });
  const [balance, setBalance] = useState(initialBalance);
  const [transactions, setTransactions] = useState([]);
  
  // 👇 New state to manage the modal
  const [isModalOpen, setIsModalOpen] = useState(false);

  // --- Effect to load transactions ---
  useEffect(() => {
    const fetchHistory = async () => {
      try {
        const history = await getTransactions();
        setTransactions(history);
      } catch (err) {
        console.error("Could not load transaction history.");
      }
    };
    fetchHistory();
  }, []);

  // --- Handlers ---

  // This is the *actual* function that buys tokens
  const confirmBuyTokens = async () => {
    setIsModalOpen(false); // Close the modal
    setIsLoading(true);
    setMessage({ type: '', text: '' }); // Clear old messages

    try {
      const newBalance = await buyTokens(50);
      setBalance(newBalance);
      onBalanceUpdate(newBalance);
      setMessage({ type: 'success', text: 'Successfully bought 50 tokens!' });

      const history = await getTransactions();
      setTransactions(history);
    } catch (err) {
      setMessage({ type: 'error', text: 'Error buying tokens.' });
    }
    setIsLoading(false);
  };

  // This function just opens the modal
  const handleBuyClick = () => {
    setMessage({ type: '', text: '' }); // Clear any old messages
    setIsModalOpen(true);
  };

  return (
    <div className="app-container">
      <button 
        onClick={onGoHome} 
        className="btn-back" 
        style={{ marginBottom: '1.5rem'}}
      >
        &larr; Back to Home
      </button>

      {/* --- Wallet Section --- */}
      <div className="header">
        <h2>My Token Wallet</h2>
        <div className="balance">
          Balance: <span>{balance} Tokens</span>
        </div>
      </div>

      {message.text && (
        <div className={`message ${message.type}`}>
          {message.text}
        </div>
      )}

      <div className="actions">
        <h3>Buy Tokens</h3>
        <p>Purchase 50 tokens to add to your balance.</p>
        {/* 👇 This button now just opens the modal */}
        <button onClick={handleBuyClick} disabled={isLoading}>
          {isLoading ? 'Processing...' : 'Buy +50 Tokens'}
        </button>
      </div>

      {/* --- Transaction History Section --- */}
      <div className="transactions" style={{borderTop: '1px solid #e9ecef', paddingTop: '1.5rem'}}>
        {/* ... (transaction history code is unchanged) ... */}
        <h3>Transaction History</h3>
        {transactions.length === 0 ? (
          <p>No transactions yet.</p>
        ) : (
          <ul className="transaction-list">
            {transactions.map((tx) => (
              <li key={tx.id} className="transaction-item">
                <div className="transaction-details">
                  <strong>{tx.feature}</strong>
                  <span className="transaction-date">
                    {new Date(tx.timestamp).toLocaleString()}
                  </span>
                </div>
                <span className={`transaction-amount ${tx.type}`}>
                  {tx.type === 'buy' ? '+' : '-'}{tx.amount} Tokens
                </span>
              </li>
            ))}
          </ul>
        )}
      </div>

      {/* --- Confirmation Modal --- */}
      {isModalOpen && (
        <div className="modal-backdrop">
          <div className="modal-content">
            <h3>Confirm Purchase</h3>
            <p>Are you sure you want to buy 50 tokens?</p>
            <div className="modal-actions">
              <button 
                className="secondary" 
                onClick={() => setIsModalOpen(false)}
                disabled={isLoading}
              >
                Cancel
              </button>
              <button 
                onClick={confirmBuyTokens} 
                disabled={isLoading}
              >
                {isLoading ? 'Confirming...' : 'Confirm'}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default Wallet;