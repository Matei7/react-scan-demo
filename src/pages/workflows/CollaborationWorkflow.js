import React from 'react';
import { CollaborationBoard, CollaborationBoardOptimized } from '../../components/collaboration-board';

const CollaborationWorkflow = () => {
  return (
    <div className="page">
      <header className="section-header">
        <h1>Collaboration board workflow</h1>
        <p>Showcase context-like filters, derived stats, and nested card renders—plus what happens when they are memoized.</p>
      </header>
      <div className="pair-grid">
        <CollaborationBoard />
        <CollaborationBoardOptimized />
      </div>
    </div>
  );
};

export default CollaborationWorkflow;
