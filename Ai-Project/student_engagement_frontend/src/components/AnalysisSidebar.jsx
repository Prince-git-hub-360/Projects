import React from 'react';
import { FileText, Clock, TrendingUp } from 'lucide-react';
import { useSession } from '../context/SessionContext';

const AnalysisSidebar = () => {
  const { sessionLog, isSessionActive, stats } = useSession();

  return (
    <aside className="analysis-sidebar card">
      <div className="sidebar-header">
        <h2 className="section-title"><FileText size={20} /> Analysis Log</h2>
        <TrendingUp size={18} className="icon-muted" />
      </div>

      <div className="log-container">
        {sessionLog.length === 0 ? (
          <div className="log-empty">
            <Clock size={48} className="icon-muted" />
            <p>{isSessionActive ? 'Analyzing first frame...' : 'Waiting for session start'}</p>
          </div>
        ) : (
          sessionLog.map((entry, i) => (
            <div key={i} className={`log-entry ${entry.score > 7 ? 'high' : entry.score > 4 ? 'mid' : 'low'}`}>
              <div className="entry-time">{entry.time}</div>
              <div className="entry-content">
                <div className="entry-emotion">
                  <span className="label">Emotion:</span>
                  <span className="value capitalize">{entry.emotion}</span>
                </div>
                <div className="entry-details">
                  <span>Score: {entry.score}/10</span>
                  <span className="separator">•</span>
                  <span>{entry.faces} detected</span>
                </div>
              </div>
            </div>
          ))
        )}
      </div>
      
      {isSessionActive && stats.timeMetrics && (
        <div className="time-metrics-summary">
          <h3 className="metrics-title"><Clock size={16} /> Session Metrics</h3>
          <div className="metrics-grid">
            <div className="metric-item">
              <span className="label">Focus</span>
              <span className="value">{Math.floor(stats.timeMetrics.Focus / 60)}m {stats.timeMetrics.Focus % 60}s</span>
            </div>
            <div className="metric-item">
              <span className="label">Sleepy</span>
              <span className="value danger">{Math.floor(stats.timeMetrics.Sleepy / 60)}m {stats.timeMetrics.Sleepy % 60}s</span>
            </div>
          </div>
        </div>
      )}

      {sessionLog.length > 0 && (
        <div className="sidebar-footer">
          <span>Showing latest {sessionLog.length} points</span>
        </div>
      )}
    </aside>
  );
};

export default AnalysisSidebar;
