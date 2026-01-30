import React from 'react';
import styles from './BetOnUs.module.css';

const BetOnUs: React.FC = () => {
  return (
    <section className={styles.betOnUsSection}>
      <div className={styles.container}>
        <h2 className={styles.heading}>
          Bet on us. <span className={styles.highlight}>You'll win.</span>
        </h2>
        
        <div className={styles.contentWrapper}>
          <div className={styles.textContent}>
            <p className={styles.description}>
              We're not just another QA company. We're your strategic partner in quality assurance, dedicated to helping you achieve excellence in every release.
            </p>
            <p className={styles.subDescription}>
              With our expertise, cutting-edge tools, and commitment to quality, we ensure your applications meet the highest standards while accelerating your time-to-market.
            </p>
          </div>
          
          <div className={styles.statsContainer}>
            <div className={styles.statItem}>
              <div className={styles.statNumber}>500+</div>
              <div className={styles.statLabel}>Projects Delivered</div>
            </div>
            <div className={styles.statItem}>
              <div className={styles.statNumber}>99%</div>
              <div className={styles.statLabel}>Client Satisfaction</div>
            </div>
            <div className={styles.statItem}>
              <div className={styles.statNumber}>24/7</div>
              <div className={styles.statLabel}>Support Available</div>
            </div>
          </div>
        </div>
        
        <div className={styles.ctaContainer}>
          <button className={styles.ctaButton}>
            Get Started Today
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M5 12h14M12 5l7 7-7 7" />
            </svg>
          </button>
        </div>
      </div>
    </section>
  );
};

export default BetOnUs;
