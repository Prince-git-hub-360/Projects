import React from 'react';
import { SessionProvider } from './context/SessionContext';
import DashboardPage from './pages/DashboardPage';
import './index.css';

function App() {
  return (
    <SessionProvider>
      <DashboardPage />
    </SessionProvider>
  );
}

export default App;
