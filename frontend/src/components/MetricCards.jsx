import React from 'react';
import { Activity, Clock, Bug, Rocket, GitMerge } from 'lucide-react';

const Card = ({ title, value, icon, description, status }) => (
  <div className="metric-card glass-panel">
    <div className="metric-title">{title}</div>
    <div className="metric-value">{value}</div>
    <div className="metric-desc">{description}</div>
    {status && (
      <div className={`indicator ${status.type}`}>
        {icon} {status.text}
      </div>
    )}
  </div>
);

const MetricCards = ({ metrics }) => {
  if (!metrics) return null;

  const getLeadTimeStatus = (lt) => {
    if (lt > 7) return { type: 'danger', text: 'Needs attention' };
    return { type: 'good', text: 'Healthy' };
  };

  const getBugRateStatus = (br) => {
    if (br > 15) return { type: 'danger', text: 'High risk' };
    if (br > 0) return { type: 'warning', text: 'Monitor' };
    return { type: 'good', text: 'Stable' };
  };

  const getDeployStatus = (df) => {
    if (df < 4) return { type: 'warning', text: 'Low frequency' };
    return { type: 'good', text: 'Agile' };
  };

  const getPRStatus = (pr) => {
    if (pr < 3) return { type: 'warning', text: 'Slow delivery' };
    return { type: 'good', text: 'High output' };
  };

  const getCycleTimeStatus = (ct) => {
    if (ct > 5) return { type: 'warning', text: 'Slight delay' };
    return { type: 'good', text: 'Efficient' };
  };

  return (
    <div className="metrics-grid">
      <Card 
        title="Lead Time" 
        value={`${metrics.leadTime}d`} 
        description="Avg PR opened to deploy"
        icon={<Clock size={16} />} 
        status={getLeadTimeStatus(metrics.leadTime)} 
      />
      <Card 
        title="Cycle Time" 
        value={`${metrics.cycleTime}d`} 
        description="Avg In-Progress to Done"
        icon={<Activity size={16} />} 
        status={getCycleTimeStatus(metrics.cycleTime)} 
      />
      <Card 
        title="Bug Rate" 
        value={`${metrics.bugRate}%`} 
        description="Escaped bugs / completed"
        icon={<Bug size={16} />} 
        status={getBugRateStatus(metrics.bugRate)} 
      />
      <Card 
        title="Deployment Freq" 
        value={`${metrics.deploymentFrequency}`} 
        description="Successful deployments"
        icon={<Rocket size={16} />} 
        status={getDeployStatus(metrics.deploymentFrequency)} 
      />
      <Card 
        title="PR Throughput" 
        value={`${metrics.prThroughput}`} 
        description="Merged pull requests"
        icon={<GitMerge size={16} />} 
        status={getPRStatus(metrics.prThroughput)} 
      />
    </div>
  );
};

export default MetricCards;
