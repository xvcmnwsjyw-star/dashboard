import React from 'react';
import styles from './RightPanel.module.css';

const RightPanel = () => {
  return (
    <div className={styles.rightContainer}>
      <div className={styles.card}>
        <h3>Production Funding</h3>
        <div className={styles.chartBars}>
          {[40, 70, 90, 60, 80, 50].map((h, i) => (
            <div key={i} className={styles.verticalBar} style={{height: `${h}px`}}></div>
          ))}
        </div>
      </div>

      <div className={styles.statsGrid}>
        <div className={styles.smallCard}>51% <span>August</span></div>
        <div className={styles.smallCard}>35% <span>July</span></div>
      </div>
    </div>
  );
};

export default RightPanel;