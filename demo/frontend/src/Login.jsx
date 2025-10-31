import React from 'react';


function Login({ onLogin }) {
  
  const handleLogin = (e) => {
    e.preventDefault(); 
    onLogin();
  };

  return (
    <div className="login-container">
      <div className="login-card">
        <div className="login-header">
          <h2>Log In</h2>
          <p>Welcome back to CourtIQ</p>
        </div>

        <form className="login-form" onSubmit={handleLogin}>
          <div className="form-group">
            <label htmlFor="email">Email Address</label>
            <input 
              type="email" 
              id="email" 
              className="form-input" 
              placeholder="user@example.com" 
              readOnly 
            />
          </div>
          
          <div className="form-group">
            <label htmlFor="password">Password</label>
            <input 
              type="password" 
              id="password" 
              className="form-input" 
              placeholder="••••••••" 
              readOnly 
            />
          </div>

          <p className="mock-note">
            This is a mock login. Just click the button to continue.
          </p>
          
          <button type="submit" className="login-button">
            Log In
          </button>
        </form>
      </div>
    </div>
  );
}

export default Login;