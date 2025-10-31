import { useState } from 'react';
import Login from './Login.jsx';
import Home from './home.jsx';
import VideoPage from './VideoPage.jsx';
import Wallet from './Wallet.jsx';
import { getProfile, getVideos } from './api.js'; 

function App() {
  const [page, setPage] = useState('login');
  const [selectedVideo, setSelectedVideo] = useState(null);
  const [balance, setBalance] = useState(0); 
  const [unlockedFeatures, setUnlockedFeatures] = useState(new Set());
  const [videos, setVideos] = useState([]);

  const handleLogin = async () => {
    try {
      const [profile, videoList] = await Promise.all([
        getProfile(),
        getVideos()
      ]);
      setBalance(profile.balance);
      setUnlockedFeatures(new Set(profile.unlockedFeatures));
      setVideos(videoList);
      setPage('home');
    } catch (err) {
      console.error("Failed to fetch data on login", err);
      setPage('home'); 
    }
  };

  const goToHome = () => setPage('home');
  const goToWallet = () => setPage('wallet');
  const handleVideoSelect = (video) => {
    setSelectedVideo(video);
    setPage('video');
  };

  const handleBalanceUpdate = (newBalance) => setBalance(newBalance);
  const handleUnlockSuccess = (updatedFeaturesList) => {
    setUnlockedFeatures(new Set(updatedFeaturesList));
  };

  if (page === 'login') {
    return <Login onLogin={handleLogin} />;
  }
  
  const videoDataWithCosts = videos.map(v => {
    const costs = {
      'vid-001': { basicCost: 5, deepCost: 15 },
      'vid-002': { basicCost: 3, deepCost: 10 },
      'vid-003': { basicCost: 2, deepCost: 8 },
    };
    return { ...v, ...costs[v.id] }; 
  });
  
  if (page === 'home') {
    return <Home 
      videos={videoDataWithCosts} 
      onVideoSelect={handleVideoSelect} 
      balance={balance}
      onGoToWallet={goToWallet}
    />;
  }

  if (page === 'wallet') {
    return <Wallet
      initialBalance={balance}
      onBalanceUpdate={handleBalanceUpdate}
      onGoHome={goToHome}
    />;
  }

  if (page === 'video') {
    const fullVideoData = videoDataWithCosts.find(v => v.id === selectedVideo.id);
    return <VideoPage 
      video={fullVideoData} 
      balance={balance}
      unlockedFeatures={unlockedFeatures}
      onBalanceUpdate={handleBalanceUpdate}
      onUnlockSuccess={handleUnlockSuccess}
      onGoToWallet={goToWallet}
      onGoHome={goToHome}
    />;
  }
}

export default App;