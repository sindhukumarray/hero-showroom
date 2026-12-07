import React from 'react';
import { NavLink } from 'react-router-dom';
import { Compass, Bike as BikeIcon } from 'lucide-react';
import Container from '../Container';
import Badge from '../Badge';
import Button from '../Button';

/**
 * Dealership Excellence Call-to-Action banner for HomePage.
 * Prompts visitors to locate authorized regional showrooms or browse the motorcycle catalogue.
 */
export const HomeCtaSection = () => {
  return (
    <section className="py-12 md:py-20">
      <Container>
        <div className="relative overflow-hidden rounded-card-lg border border-brand-red/40 bg-gradient-to-r from-background-deep via-background-card to-background-elevated p-8 md:p-14 shadow-card-hover text-center md:text-left">
          <div className="absolute top-0 right-0 -mr-20 -mt-20 w-80 h-80 bg-brand-red/20 rounded-full blur-3xl pointer-events-none" />

          <div className="relative z-10 flex flex-col md:flex-row items-center justify-between gap-8 max-w-5xl mx-auto">
            <div className="space-y-3 max-w-xl">
              <Badge variant="brand" size="sm" dot>
                Take the Next Step
              </Badge>
              <h2 className="typography-h2 text-surface-50">
                Ready to Experience Official Dealership Excellence?
              </h2>
              <p className="typography-body text-surface-200 text-sm md:text-base">
                Locate official authorized showrooms in your city or explore detailed technical specifications and walkarounds across the full lineup.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row items-center gap-3 w-full md:w-auto shrink-0">
              <NavLink to="/showrooms" className="w-full sm:w-auto">
                <Button
                  variant="primary"
                  size="lg"
                  icon={Compass}
                  fullWidth
                  className="sm:w-auto"
                >
                  Find Showrooms
                </Button>
              </NavLink>
              <NavLink to="/bikes" className="w-full sm:w-auto">
                <Button
                  variant="secondary"
                  size="lg"
                  icon={BikeIcon}
                  fullWidth
                  className="sm:w-auto"
                >
                  Browse Models
                </Button>
              </NavLink>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
};

export default HomeCtaSection;
