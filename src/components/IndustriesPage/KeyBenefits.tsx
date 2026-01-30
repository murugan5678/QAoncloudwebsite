import React from 'react';
import styles from './KeyBenefits.module.css';

const KeyBenefits: React.FC = () => {
  const benefits = [
    "Ensure a flawless user experience with an intuitive and engaging user interface.",
    "Launch secure, compliant, and bug-free products confidently.",
    "Increase customer retention with an optimized, user-centric application",
    "Secure transactions and sensitive financial data with seamless integration.",
    "Elevate app performance and scalability under real-world conditions."
  ];

  return (
    <section className={styles.benefitsSection}>
      <div className={styles.container}>
        <h2 className={styles.heading}>
          The Key Benefits of <span className={styles.highlight}>QA Testing</span>
        </h2>
        
        <div className={styles.benefitsList}>
          {benefits.map((benefit, index) => (
            <div key={index} className={styles.benefitItem}>
              <div className={styles.numberIcon}>
                <span className={styles.number}>{index + 1}</span>
              </div>
              <p className={styles.benefitText}>{benefit}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default KeyBenefits;
