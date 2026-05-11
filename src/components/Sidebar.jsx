import React from 'react';
import styles from './Sidebar.module.css';

const Sidebar = () => {
  const icons = ['🏠', '📊', '📅', '💬', '⭐', '⚙️'];
  return (
    <nav className={styles.sidebar}>
      <div className={styles.logo}>👤</div>
      <ul className={styles.navLinks}>
        {icons.map((icon, index) => (
          <li key={index} className={styles.navItem}>{icon}</li>
        ))}
      </ul>
    </nav>
  );
};

export default Sidebar;