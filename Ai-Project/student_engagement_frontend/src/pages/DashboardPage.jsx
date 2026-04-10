import React from 'react';
import Header from '../components/Header';
import StatsGrid from '../components/StatsGrid';
import WebcamViewport from '../components/WebcamViewport';
import AnalysisSidebar from '../components/AnalysisSidebar';
import NameModal from '../components/NameModal';

const DashboardPage = () => {
  // Safe-guard: if context is missing
  return (
    <div className="dashboard-page">
      <Header />
      
      <main className="dashboard-content">
        <div className="left-panel">
          <StatsGrid />
          <WebcamViewport />
        </div>
        
        <div className="right-panel">
          <AnalysisSidebar />
        </div>
      </main>

      <footer className="made-by-prince">
        Made by <span>Prince</span> | Using <span>FastAPI</span> and <span>React</span>
      </footer>

      <NameModal />
    </div>
  );
};

export default DashboardPage;
