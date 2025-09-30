import React from 'react';
import { AnalyticsDashboard, AnalyticsDashboardOptimized } from '../../components/analytics-dashboard';

const AnalyticsWorkflow = () => {
  return (
    <div className="page">
      <header className="section-header">
        <h1>Analytics dashboard workflow</h1>
        <p>Use this pair to demonstrate memoizing derived statistics and stabilising list renders during filtering.</p>
      </header>
      <div className="pair-grid">
        <AnalyticsDashboard />
        <AnalyticsDashboardOptimized />
      </div>
    </div>
  );
};

export default AnalyticsWorkflow;
