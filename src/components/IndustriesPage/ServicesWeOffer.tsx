import React from 'react';
import styles from './ServicesWeOffer.module.css';
import SectionHeader from "@/components/Common/SectionHeader/SectionHeader";
import ServiceCard from "@/components/Common/ServiceCard/ServiceCard";

function ServicesWeOffer() {
  return (
    <section className={styles.section}>
      <div className={styles.content}>
        <SectionHeader
          title="Services"
          highlight="We Offer"
          
        />

        <div
          className={styles.cardsGrid}
        >
          <ServiceCard
            icon={<span style={{ color: "#3b82f6" }}>&lt;/&gt;</span>}
            title="360° App Testing"
            description="Talk about total coverage! Keeps every feature, integration, and transaction running smoothly."
            learnMoreHref="/services/functional-testing"
          />

          <ServiceCard
            icon={<span style={{ color: "#3b82f6" }}>⚡</span>}
            title="Functional Testing"
            description="Ensures every payment, login, and feature works as expected, every single time."
            learnMoreHref="/services/functional-testing"
          />

          <ServiceCard
            icon={<span style={{ color: "#3b82f6" }}>↗</span>}
            title="Data Integrity Testing"
            description="Guarantees financial data stays accurate, consistent, and untampered, from start to finish."
            learnMoreHref="/services/functional-testing"
          />

          <ServiceCard
            icon={<span style={{ color: "#3b82f6" }}>🤖</span>}
            title="Performance Testing"
            description="Ensures your platform is fast, stable, and responsive, even during peak transaction volumes."
            learnMoreHref="/services/functional-testing"
          />

          <ServiceCard
            icon={<span style={{ color: "#3b82f6" }}>🛡</span>}
            title="Regulatory Compliance Testing"
            description="Keeps an eye on compliance! Helps you meet regulatory demands with confidence, with no delays."
            learnMoreHref="/services/functional-testing"
          />

          <ServiceCard
            icon={<span style={{ color: "#3b82f6" }}>📱</span>}
            title="Security Testing"
            description="Safeguards transactions and sensitive data, keeping things secure and trustworthy."
            learnMoreHref="/services/functional-testing"
          />
          <ServiceCard
            icon={<span style={{ color: "#3b82f6" }}>📱</span>}
            title="Regression Testing"
            description="Safeguards what already works, ensuring new updates don’t break critical financial flows."
            learnMoreHref="/services/functional-testing"
          />
        </div>
      </div>
    </section>
  );
}
export default ServicesWeOffer;
