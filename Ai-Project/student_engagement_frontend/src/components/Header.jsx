import React from 'react';
import { Play, Square, Clock } from 'lucide-react';
import { useSession } from '../context/SessionContext';

const Header = () => {
  const { isSessionActive, startSession, stopSession } = useSession();

  return (
    <header className="main-header">
      <div className="logo-section">
        <h1 className="logo">ENGAGE.AI</h1>
        <div className="status-badge">
          <div className={`pulse ${isSessionActive ? 'active' : ''}`}></div>
          {isSessionActive ? 'SESSION LIVE' : 'STDBY'}
        </div>
      </div>

      <div className="controls-section">
        <div className="session-info">
          <Clock size={16} />
          <span>{isSessionActive ? 'Auto-syncing data every 5s' : 'Ready to start'}</span>
        </div>
        
        {!isSessionActive ? (
          <button onClick={startSession} className="btn-start">
            <Play size={18} fill="currentColor" />
            Start Monitoring
          </button>
        ) : (
          <button onClick={stopSession} className="btn-stop">
            <Square size={18} fill="currentColor" />
            Stop Session
          </button>
        )}
      </div>
    </header>
  );
};

export default Header;
