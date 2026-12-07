import React from 'react';
import PropTypes from 'prop-types';
import { NavLink } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import Section from '../Section';
import Button from '../Button';
import OfferCard from '../offers/OfferCard';

/**
 * Limited-time promotional offers section for HomePage.
 * Displays active commercial campaigns and links to the full offers catalogue.
 */
export const HomeOffersSection = ({ offers = [] }) => {
  if (!Array.isArray(offers) || offers.length === 0) return null;

  return (
    <Section
      id="promotional-offers"
      eyebrow="Limited-Time Deals"
      title="Exclusive Offers & Benefits"
      description="Explore seasonal discounts, exchange bonuses, zero-downpayment financing perks, and complimentary service packages."
      actions={
        <NavLink to="/offers">
          <Button variant="outline" size="sm" icon={ArrowRight} iconPosition="right">
            View All Offers
          </Button>
        </NavLink>
      }
    >
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {offers.map((offer) => (
          <OfferCard key={offer._id} offer={offer} />
        ))}
      </div>
    </Section>
  );
};

HomeOffersSection.propTypes = {
  offers: PropTypes.arrayOf(PropTypes.object)
};

export default HomeOffersSection;
