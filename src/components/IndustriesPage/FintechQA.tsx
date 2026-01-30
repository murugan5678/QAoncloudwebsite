import React from 'react';
import styles from './FintechQA.module.css';

const FintechQA: React.FC = () => {
  return (
    <section className={styles.fintechSection}>
      <div className={styles.container}>
        <h2 className={styles.heading}>
          The Need for QA in Fintech
        </h2>
        <p className={styles.description}>
          So, in order to stay secure and compliant, ensuring no mistakes are made by testing thoroughly is essential.
        </p>
        <p className={styles.services}>
          Be it payments, digital channels, credit services, digital core, commercial, corporate banking, investment banking, or trade finance, we've got you covered!
        </p>
        <button className={styles.ctaButton}>
          Talk To Our Experts
        </button>
      </div>
    </section>
  );
};

export default FintechQA;
