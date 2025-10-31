import axios from 'axios';

const getBaseURL = () => {
  const hostname = window.location.hostname;

  // 1. Check if we are in a GitHub Codespace
  if (hostname.endsWith('.app.github.dev')) {
    const backendHostname = hostname.replace('5173', '5001');
    return `https://${backendHostname}/api`;
  }
  
  // 2. Default to local development
  return 'http://localhost:5001/api';
};

const API = axios.create({
  baseURL: getBaseURL()
});

const USER_ID = 'user-123';

// 1. getProfile
export const getProfile = async () => {
  try {
    const res = await API.get(`/user/${USER_ID}/profile`);
    return res.data; // Returns { balance, unlockedFeatures }
  } catch (err) {
    console.error("Error fetching profile:", err);
    throw err;
  }
};

// 2. getVideos
export const getVideos = async () => {
  try {
    const res = await API.get('/videos');
    return res.data;
  } catch (err) {
    console.error("Error fetching videos:", err);
    throw err;
  }
};

// 3. buyTokens
export const buyTokens = async (amount) => {
  try {
    const res = await API.post(`/user/${USER_ID}/buy-tokens`, { amount });
    return res.data.newBalance;
  } catch (err) {
    console.error("Error buying tokens:", err);
    throw err;
  }
};

// 4. unlockFeature
export const unlockFeature = async (featureId) => {
  try {
    const res = await API.post(`/user/${USER_ID}/unlock-feature`, { featureId });
    return res.data;
  } catch (err) {
    console.error("Error unlocking feature:", err.response.data.message);
    throw err.response.data; 
  }
};

// 5. getTransactions
export const getTransactions = async () => {
  try {
    const res = await API.get(`/user/${USER_ID}/transactions`);
    return res.data; // Returns the transaction array
  } catch (err) {
    console.error("Error fetching transactions:", err);
    throw err;
  }
};