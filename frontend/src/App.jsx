import React, { useState, useEffect } from 'react';
import { getDevelopers, getMetrics, getInsights } from './api';
import DeveloperSelect from './components/DeveloperSelect';
import MetricCards from './components/MetricCards';
import InsightsSection from './components/InsightsSection';
import { AlertCircle } from 'lucide-react';
import './index.css';

function App() {
  const [developers, setDevelopers] = useState([]);
  const [selectedDev, setSelectedDev] = useState("");
  
  const [metrics, setMetrics] = useState(null);
  const [insights, setInsights] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    getDevelopers().then(setDevelopers).catch(err => {
      setError("Failed to connect to backend API. Please ensure the backend server is running.");
    });
  }, []);

  useEffect(() => {
    if (!selectedDev) return;

    setLoading(true);
    setError(null);
    setMetrics(null);
    setInsights(null);

    Promise.all([
      getMetrics(selectedDev),
      getInsights(selectedDev)
    ])
    .then(([metricsData, insightsData]) => {
      setMetrics(metricsData);
      setInsights(insightsData);
      setLoading(false);
    })
    .catch(err => {
      console.error(err);
      setError("Failed to fetch developer data. Please try again later.");
      setLoading(false);
    });
  }, [selectedDev]);

  return (
    <div className="dashboard-container">
      <header className="header">
        <h1>Developer Productivity Dashboard</h1>
        <DeveloperSelect 
          developers={developers} 
          selectedDev={selectedDev} 
          onChange={setSelectedDev} 
        />
      </header>

      {error && (
        <div className="error-state glass-panel">
          <AlertCircle size={48} color="var(--danger-color)" style={{marginBottom: '1rem'}} />
          <h3>Something went wrong</h3>
          <p>{error}</p>
        </div>
      )}

      {!selectedDev && !error && (
        <div className="empty-state glass-panel">
          <h3>No Developer Selected</h3>
          <p>Please select a developer from the dropdown above to view their productivity metrics and insights.</p>
        </div>
      )}

      {loading && (
        <div className="loading-state glass-panel">
           <div className="spinner"></div>
           <p>Analyzing productivity metrics...</p>
        </div>
      )}

      {!loading && !error && metrics && (
        <>
          <MetricCards metrics={metrics} />
          <InsightsSection insights={insights} />
        </>
      )}
    </div>
  );
}

export default App;
