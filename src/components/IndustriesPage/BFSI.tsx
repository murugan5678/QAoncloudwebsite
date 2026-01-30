import React from 'react';
import styles from './BFSI.module.css';
import { FeatureCard } from "@/components/Common/FeatureGrid/FeatureCard";
import SectionHeader from "@/components/Common/SectionHeader/SectionHeader";

export const BFSI = () => {
  return (
    <section className={styles.section}>
        <SectionHeader title="BFSI testing services that are a " highlight="cut above the rest ." />
        <div className={styles.grid}>
        <FeatureCard
            title="Deep Fintech Domain Expertise"
            description="Our experience, proficiency in best practices and technical sophistication speaks for itself. "
            icon={<StarIcon />}
        />

        <FeatureCard
            title="Accelerated time-to-market "
            description="We’ll keep it simple, quick, and hassle-free, working alongside your development teams."
            icon={<UserIcon />}
        />

        <FeatureCard
            title="No Compromises on Quality"
            description="Robust tools, dynamic work model, and modern software testing approach."
            icon={<CircleIcon />}
        />

        <FeatureCard
            title="Value for Money"
            description="Unmatched, high-level QA expertise at a fraction of the cost, ensuring accuracy, speed, and reliability. "
            icon={<ArrowIcon />}
        />
        <FeatureCard
            title="Tailored to Your Needs"
            description="Ensuring products are intuitive, user-friendly, with user-oriented functionalities, reducing churn."
            icon={<ArrowIcon />}
        />
        </div>
    </section>
    
  );
};

/* Simple SVG icons */
const StarIcon = () => (
  <svg width="58" height="58" viewBox="0 0 24 24" fill="none" stroke="#3B82F6">
    <polygon points="12 2 15 9 22 9 17 14 19 21 12 17 5 21 7 14 2 9 9 9" />
  </svg>
);

const UserIcon = () => (
  <svg width="58" height="58" viewBox="0 0 24 24" fill="none" stroke="#3B82F6">
    <circle cx="12" cy="7" r="4" />
    <path d="M5 21c0-4 14-4 14 0" />
  </svg>
);

const CircleIcon = () => (
  <svg width="58" height="58" viewBox="0 0 24 24" fill="none" stroke="#3B82F6">
    <circle cx="12" cy="12" r="10" />
  </svg>
);

const ArrowIcon = () => (
  <svg width="58" height="58" viewBox="0 0 24 24" fill="none" stroke="#3B82F6">
    <path d="M5 12h14M13 5l6 7-6 7" />
  </svg>
);
export default BFSI;
