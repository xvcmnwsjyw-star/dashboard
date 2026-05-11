import React from 'react';
import styles from './MainDashboard.module.css';

const MainDashboard = () => {
  return (
    <div className={styles.mainContainer}>
      {/* Category Card */}
      <div className={styles.card}>
        <h3>Category</h3>
        <p className={styles.subText}>In Progress</p>
        <div className={styles.donutPlaceholder}>
          <div className={styles.donutText}>375<span>Items</span></div>
        </div>
      </div>

      {/* Marketing Card */}
      <div className={styles.card}>
        <h3>Marketing</h3>
        <div className={styles.progressBar}>
          <label>Object 1</label>
          <div className={styles.barContainer}><div className={styles.bar} style={{width: '45%', background: '#2ecc71'}}></div></div>
        </div>
        {/* Add more bars as needed */}
      </div>
    </div>
  );
};

export default MainDashboard;