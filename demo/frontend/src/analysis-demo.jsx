import { useState, useEffect } from 'react';
import { getBalance, buyTokens, unlockFeature } from './api.js';
import Home from './home.jsx';

function App() {
  const [balance, setBalance] = useState(0); 
  const [isLoading, setIsLoading] = useState(false);
  const [message, setMessage] = useState({ type: '', text: '' }); 

  useEffect(() => {
    const fetchBalance = async () => {
      try {
        const initialBalance = await getBalance();
        setBalance(initialBalance);
      } catch (err) {
        setMessage({ type: 'error', text: 'Could not load balance.' });
      }
    };
    fetchBalance();
  }, []);

  const handleBuyTokens = async () => {
    setIsLoading(true);
    setMessage({ type: '', text: '' });
    try {
      const newBalance = await buyTokens(50);
      setBalance(newBalance);
      setMessage({ type: 'success', text: 'Successfully bought 50 tokens!' });
    } catch (err) {
      setMessage({ type: 'error', text: 'Error buying tokens.' });
    }
    setIsLoading(false);
  };

  const handleUnlock = async (featureId, cost) => {
    setIsLoading(true);
    setMessage({ type: '', text: '' });
    if (balance < cost) {
      setMessage({ type: 'error', text: 'Insufficient funds (checked on frontend).' });
      setIsLoading(false);
      return;
    }
    try {
      const res = await unlockFeature(featureId);
      setBalance(res.newBalance);
      setMessage({ type: 'success', text: res.message });
    } catch (err) {
      setMessage({ type: 'error', text: err.message }); 
    }
    setIsLoading(false);
  };

  return (
    <div className="app-container">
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
        <button onClick={handleBuyTokens} disabled={isLoading}>
          {isLoading ? 'Processing...' : 'Buy +50 Tokens'}
        </button>
      </div>

      <div className="features">
        <h3>Unlock Premium Features</h3>
        <div className="feature-item">
          <p>Premium Analysis: Match A vs B (Cost: 15 Tokens)</p>
          <button 
            className="secondary" 
            onClick={() => handleUnlock('feat-abc', 15)}
            disabled={isLoading}
          >
            {isLoading ? '...' : 'Unlock'}
          </button>
        </div>
        <div className="feature-item">
          <p>Deep Dive: Player Stats (Cost: 5 Tokens)</p>
          <button 
            className="secondary" 
            onClick={() => handleUnlock('feat-xyz', 5)}
            disabled={isLoading}
          >
            {isLoading ? '...' : 'Unlock'}
          </button>
        </div>
      </div>
    </div>
  );
}

export default App;