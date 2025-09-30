import React from 'react';
import { MegaForm, MegaFormOptimized } from '../../components/mega-form';

const MegaFormWorkflow = () => {
  return (
    <div className="page">
      <header className="section-header">
        <h1>Team settings form workflow</h1>
        <p>Spot the difference between a monolithic form that thrashes and a reducer-driven variant with stable handlers.</p>
      </header>
      <div className="pair-grid">
        <MegaForm />
        <MegaFormOptimized />
      </div>
    </div>
  );
};

export default MegaFormWorkflow;
