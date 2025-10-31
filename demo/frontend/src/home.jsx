import React from 'react';
import Header from './Header.jsx'; 


function Home({ videos, onVideoSelect, balance, onGoToWallet }) {
  return (
    <div className="app-container">
      {/* --- Reusable Header --- */}
      <Header balance={balance} onGoToWallet={onGoToWallet} />

      <div className="header" style={{ borderBottom: 'none', paddingBottom: 0 }}>
        <h2>Home</h2>
        <p>Welcome, Danial! Here's your latest video content.</p>
      </div>

      <div className="features">
        <h3>My Videos</h3>
        {videos.map((video) => (
          <div key={video.id} className="feature-item">
            <div>
              <p style={{ fontWeight: 600 }}>{video.title}</p>
              <span style={{ fontSize: '0.9rem', color: '#6c757d' }}>
                Duration: {video.duration}
              </span>
            </div>
            <button className="secondary" onClick={() => onVideoSelect(video)}>
              Watch
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Home;