import React from 'react';

function Header({ balance, onGoToWallet }) {
  return (
    <div className="header-bar">
      <div className="balance-display">
        Balance: <span>{balance} Tokens</span>
      </div>
      <button className="secondary" onClick={onGoToWallet}>
        Buy Tokens
      </button>
    </div>
  );
}

export default Header;