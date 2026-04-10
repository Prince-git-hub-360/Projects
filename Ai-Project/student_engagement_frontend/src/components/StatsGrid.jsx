import React from 'react';
import { Activity, Smile, User, Brain } from 'lucide-react';
import { useSession } from '../context/SessionContext';

const StatsGrid = () => {
  const { stats } = useSession();

  const cards = [
    {
      label: 'Engagement Score',
      value: `${stats.engagement}%`,
      icon: <Activity size={24} color="#3b82f6" />,
      color: 'primary'
    },
    {
      label: 'Dominant Emotion',
      value: stats.emotion,
      icon: <Smile size={24} color="#8b5cf6" />,
      color: 'secondary',
      capitalize: true
    },
    {
      label: 'Active Participants',
      value: stats.faces,
      icon: <User size={24} color="#06b6d4" />,
      color: 'accent'
    },
    {
      label: 'AI Processor',
      value: 'Stable',
      icon: <Brain size={24} color="#10b981" />,
      color: 'success'
    }
  ];

  return (
    <div className="stats-grid">
      {cards.map((card, i) => (
        <div key={i} className={`stat-card ${card.color}`}>
          <div className="card-content">
            <span className="stat-label">{card.label}</span>
            <span className={`stat-value ${card.capitalize ? 'capitalize' : ''}`}>
              {card.value}
            </span>
          </div>
          <div className="card-icon">{card.icon}</div>
        </div>
      ))}
    </div>
  );
};

export default StatsGrid;
