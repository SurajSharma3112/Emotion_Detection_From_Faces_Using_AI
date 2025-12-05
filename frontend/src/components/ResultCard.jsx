import React from 'react';
import { BarChart, Bar, XAxis, YAxis, ResponsiveContainer, Cell } from 'recharts';
import { Smile, Frown, Meh, Angry, Zap, Activity } from 'lucide-react';

const ResultCard = ({ emotionData }) => {
  // Loading State (Jodi data na thake)
  if (!emotionData) {
    return (
      <div className="result-card empty-state">
        <div className="scanner-animation"></div>
        <Activity size={48} className="pulse-icon" />
        <p>Waiting for Neural Link...</p>
      </div>
    );
  }

  const { emotion, score } = emotionData;
  const percentage = Math.round(score * 100);

  // Data for Chart
  const data = [{ name: 'Confidence', value: percentage }];

  // Emotion Config (Color, Icon, Message)
  const getConfig = (em) => {
    switch(em.toLowerCase()) {
      case 'happy': 
        return { color: '#4ade80', icon: <Smile size={64} />, msg: "Radiating Positivity!", emoji: "😁" };
      case 'sad': 
        return { color: '#60a5fa', icon: <Frown size={64} />, msg: "It's okay to feel down.", emoji: "😢" };
      case 'angry': 
        return { color: '#f87171', icon: <Angry size={64} />, msg: "Calm down, take a breath.", emoji: "😡" };
      case 'fear': 
        return { color: '#a78bfa', icon: <Zap size={64} />, msg: "Stay strong!", emoji: "😨" };
      case 'surprise': 
        return { color: '#facc15', icon: <Zap size={64} />, msg: "Wow! Unexpected?", emoji: "😲" };
      default: 
        return { color: '#94a3b8', icon: <Meh size={64} />, msg: "Neutral State.", emoji: "😐" };
    }
  };

  const config = getConfig(emotion);

  return (
    <div className="result-card" style={{ borderColor: config.color, boxShadow: `0 0 20px ${config.color}40` }}>
      
      {/* Header Section */}
      <div className="card-header">
        <span className="badge">AI ANALYSIS COMPLETE</span>
        <Activity size={20} color={config.color} />
      </div>

      {/* Main Content */}
      <div className="emotion-display">
        <div className="emoji-container" style={{ dropShadow: `0 0 15px ${config.color}` }}>
          {config.emoji}
        </div>
        <h1 style={{ color: config.color, textShadow: `0 0 10px ${config.color}` }}>
          {emotion.toUpperCase()}
        </h1>
        <p className="ai-msg">{config.msg}</p>
      </div>

      {/* Progress Bar Section (Styled like a battery) */}
      <div className="stats-container">
        <div className="stat-label">
          <span>Confidence Score</span>
          <span style={{ color: config.color }}>{percentage}%</span>
        </div>
        
        <div className="progress-track">
          <div 
            className="progress-fill" 
            style={{ 
              width: `${percentage}%`, 
              backgroundColor: config.color,
              boxShadow: `0 0 10px ${config.color}`
            }}
          ></div>
        </div>
      </div>
    </div>
  );
};

export default ResultCard;