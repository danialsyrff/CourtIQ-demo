import React, { useState } from 'react';
import Header from './Header.jsx';
import { unlockFeature } from './api.js';

// --- Dummy Data Components ---
const BasicStats = () => (
  <div className="analysis-unlocked">
    <h4>Basic Analysis</h4>
    <ul>
      <li>Possession: 58%</li>
      <li>Shots on Target: 8</li>
      <li>Pass Success: 92%</li>
      <li>Total Goals: 3</li>
    </ul>
  </div>
);

const DeepAnalysis = () => (
  <div className="analysis-unlocked">
    <h4>Deep Analysis</h4>
    <p>Player movement heatmap showing offensive positioning.</p>
    {/* This is a dummy heatmap image */}
    <img 
      src="../public/heatmap.jpeg" 
      alt="Futsal Heatmap" 
      style={{ width: '100%', borderRadius: '8px' }} 
    />
  </div>
);
// --- End Dummy Data ---

function VideoPage({ 
  video, 
  balance, 
  unlockedFeatures, 
  onBalanceUpdate, 
  onUnlockSuccess, 
  onGoToWallet, 
  onGoHome 
}) {
  
  const [isLoading, setIsLoading] = useState(false);
  const [message, setMessage] = useState({ type: '', text: '' });

  // Define the product IDs for this specific video
  const basicFeatureId = `${video.id}-basic`;
  const deepFeatureId = `${video.id}-deep`;

  // Check the Set to see if they are already unlocked
  const isBasicUnlocked = unlockedFeatures.has(basicFeatureId);
  const isDeepUnlocked = unlockedFeatures.has(deepFeatureId);

  // --- Unlock Handler ---
  const handleUnlock = async (featureId, cost) => {
    setIsLoading(true);
    setMessage({ type: '', text: '' });

    if (balance < cost) {
      setMessage({ type: 'error', text: 'Insufficient funds.' });
      setIsLoading(false);
      return;
    }

    try {
      
      const res = await unlockFeature(featureId); 
      
      // Tell App.jsx about the new balance and the new unlock list
      onBalanceUpdate(res.newBalance); 
      onUnlockSuccess(res.unlockedFeatures);
      setMessage({ type: 'success', text: res.message });
    } catch (err) {
      setMessage({ type: 'error', text: err.message });
    }
    setIsLoading(false);
  };

  return (
    <div className="app-container">
      <Header balance={balance} onGoToWallet={onGoToWallet} />
      <button onClick={onGoHome} className="btn-back" style={{ marginTop: '1.5rem' }}>
        &larr; Back to Home
      </button>

      <div className="header">
        <h2>{video.title}</h2>
        <div className="video-placeholder">Mock Video Player (16:9)</div>
      </div>

      {message.text && (
        <div className={`message ${message.type}`} style={{ marginTop: '1.5rem' }}>
          {message.text}
        </div>
      )}

      {/* --- Basic Analysis Section --- */}
      <div className="features" style={{borderTop: '1px solid #e9ecef', paddingTop: '1.5rem', marginTop: '1.5rem'}}>
        <h3>Basic Analysis</h3>
        {isBasicUnlocked ? (
          <BasicStats />
        ) : (
          <button 
            onClick={() => handleUnlock(basicFeatureId, video.basicCost)}
            disabled={isLoading}
            style={{ width: '100%' }}
          >
            
            {isLoading ? '...' : `Unlock Basic Stats (${video.basicCost} Tokens)`}
          </button>
        )}
      </div>

      {/* --- Deep Analysis Section --- */}
      <div className="features" style={{marginTop: '1.5rem'}}>
        <h3>Deep Analysis</h3>
        {isDeepUnlocked ? (
          <DeepAnalysis />
        ) : (
          <button 
            onClick={() => handleUnlock(deepFeatureId, video.deepCost)}
            disabled={isLoading}
            style={{ width: '100%' }}
          >
            
            {isLoading ? '...' : `Unlock Heatmap (${video.deepCost} Tokens)`}
          </button>
        )}
      </div>
    </div>
  );
}

export default VideoPage;