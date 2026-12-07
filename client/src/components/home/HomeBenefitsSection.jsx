import React from 'react';
import PropTypes from 'prop-types';
import Section from '../Section';
import Card from '../Card';

/**
 * Value propositions and platform benefits section for HomePage.
 * Communicates verified discovery, comparison tooling, scheduling, and pricing insights.
 */
export const HomeBenefitsSection = ({ benefits = [] }) => {
  return (
    <Section
      id="benefits"
      eyebrow="Why Choose Platform"
      title="Built for the Discerning Rider"
      description="Experience transparent automotive discovery powered by verified dealer data and commercial-grade engineering."
      align="center"
    >
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {benefits.map((benefit) => (
          <Card
            key={benefit.title}
            variant="glass"
            className="p-6 space-y-4 text-left border-border/70"
          >
            <div className="w-12 h-12 rounded-card bg-brand-red-subtle border border-brand-red/30 flex items-center justify-center text-brand-red">
              <benefit.icon className="w-6 h-6" aria-hidden="true" />
            </div>
            <h3 className="typography-h3 text-surface-50 text-base">{benefit.title}</h3>
            <p className="typography-small text-xs leading-relaxed text-surface-200">
              {benefit.description}
            </p>
          </Card>
        ))}
      </div>
    </Section>
  );
};

HomeBenefitsSection.propTypes = {
  benefits: PropTypes.arrayOf(
    PropTypes.shape({
      icon: PropTypes.elementType.isRequired,
      title: PropTypes.string.isRequired,
      description: PropTypes.string.isRequired
    })
  ).isRequired
};

export default HomeBenefitsSection;
