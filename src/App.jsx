import React from 'react';
import Sidebar from './components/Sidebar.jsx';
import MainDashboard from './components/MainDashboard.jsx';
import RightPanel from './components/RightPanel.jsx';
import styles from './App.module.css';

function App() {
  return (
    <div className={styles.appContainer}>
      <Sidebar />
      <div className={styles.contentWrapper}>
        <MainDashboard />
        <RightPanel />
      </div>
    </div>
  );  
}

export default App;
