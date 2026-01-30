import React from 'react';
import styles from './RealPartnerships.module.css';

const RealPartnerships: React.FC = () => {
  return (
    <section className={styles.partnershipsSection}>
      <div className={styles.container}>
        <h2 className={styles.heading}>
          Real Partnerships.<br />
          <span className={styles.highlight}>Real Wins.</span>
        </h2>
        
        <div className={styles.contentWrapper}>
          <div className={styles.imageSection}>
            <div className={styles.imagePlaceholder}>
              <img 
                src="/api/placeholder/600/400" 
                alt="Man writing on whiteboard"
                className={styles.partnershipImage}
              />
            </div>
          </div>
          
          <div className={styles.textSection}>
            <div className={styles.contentCard}>
              <div className={styles.logoContainer}>
                <div className={styles.indihoodLogo}>
                  <span className={styles.logoText}>indihood</span>
                </div>
              </div>
              
              <div className={styles.statsBadge}>
                60% functional defects identified!
              </div>
              
              <p className={styles.cardDescription}>
                indihood's loan management mobile and web app turned out to be better than they'd imagined! Faster, more user-friendly, better performing, and bug-free.
              </p>
              
              <button className={styles.readMoreBtn}>
                Read The Full Story
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M5 12h14M12 5l7 7-7 7" />
                </svg>
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default RealPartnerships;
