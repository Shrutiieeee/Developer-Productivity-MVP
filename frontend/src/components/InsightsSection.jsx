import React from 'react';
import { Lightbulb } from 'lucide-react';

const InsightsSection = ({ insights }) => {
  if (!insights || insights.length === 0) return null;

  return (
    <div className="insights-section glass-panel">
      <h2><Lightbulb size={20} style={{ display: 'inline', marginRight: '8px', verticalAlign: 'text-bottom', color: 'var(--accent-color)' }} /> Insights & Recommendations</h2>
      <div className="insights-list">
        {insights.map((insight, index) => (
          <div key={index} className="insight-item">
            <h3>{insight.metric} ({insight.value})</h3>
            <p><strong>Interpretation:</strong> {insight.interpretation}</p>
            <p><strong>Possible Reason:</strong> {insight.reason}</p>
            <div className="insight-actions">
              {insight.actions.map((act, i) => (
                <span key={i} className="action-chip">{act}</span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default InsightsSection;
