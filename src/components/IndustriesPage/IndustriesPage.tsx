import React from 'react';
import styles from './IndustriesPage.module.css';

const IndustriesPage: React.FC = () => {
  return (
    <section className={styles.industriesSection}>
      <div className={styles.container}>
        <h1 className={styles.heading}>
          Even the smallest slip-ups prove to be costly
        </h1>
        <p className={styles.description}>
        Guarantee security and reliability with our thorough QA testing services.
No one trusts a glitchy, unsecured app with their money! Give your users a user-friendly, compliant, and bug-free app with our renowned QA testing services.
        </p>
        <button className={styles.ctaButton}>
          Talk To Our Experts
        </button>
        
        <div className={styles.statsContainer}>
          <div className={styles.statItem}>
            <span className={styles.statNumber}>X+</span>
            <span className={styles.statLabel}>BFSI Clients</span>
          </div>
          <div className={styles.statItem}>
            <span className={styles.statNumber}>2X</span>
            <span className={styles.statLabel}>Faster Release</span>
          </div>
          <div className={styles.statItem}>
            <span className={styles.statNumber}>98%</span>
            <span className={styles.statLabel}>Bugs Caught Before Release</span>
          </div>
        </div>
      </div>
    </section>
  );
};

export default IndustriesPage;
