import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  ShieldCheck,
  SlidersHorizontal,
  Calendar,
  Zap
} from 'lucide-react';
import {
  CinematicHero,
  CompareButton
} from '../components';
import {
  HomeSearchSection,
  HomeBrandsSection,
  HomeCitiesSection,
  HomeFeaturedBikesSection,
  HomeOffersSection,
  HomeShowroomsSection,
  HomeBenefitsSection,
  HomeCtaSection
} from '../components/home';
import {
  brandService,
  cityService,
  bikeService,
  showroomService,
  offerService
} from '../services';
import { useHomeData } from '../hooks/useHomeData';
import { useSEO } from '../hooks/useSEO';

const DEMO_BENEFITS = [
  {
    icon: ShieldCheck,
    title: 'Verified Showroom Discovery',
    description: 'Find official authorized dealerships with verified physical addresses, verified staff, and active test ride fleets.'
  },
  {
    icon: SlidersHorizontal,
    title: 'Side-by-Side Model Comparison',
    description: 'Evaluate technical specifications, power outputs, estimated mileage, and on-road pricing diffs head-to-head.'
  },
  {
    icon: Calendar,
    title: 'Direct Test Ride Scheduling',
    description: 'Explore upcoming availability and connect directly with preferred dealership branches for priority test drives.'
  },
  {
    icon: Zap,
    title: 'Transparent Pricing Insights',
    description: 'Understand ex-showroom baselines, indicative RTO, and state-wise insurance estimates without showroom markup surprises.'
  }
];

/**
 * HERO SHOWROOM — Official Dealership Discovery & Showcase Homepage
 * Modularized homepage orchestrating parallel independent catalog queries,
 * smart category search filtering, and automotive dealership discovery.
 *
 * Preserved architectural contracts:
 * - API queries: brandService.getBrands, cityService.getCities, bikeService.getBikes, showroomService.getShowrooms, offerService.getOffers
 * - Independent loading states: brandsLoading, citiesLoading, bikesLoading, showroomsLoading
 * - Independent error states: brandsError, citiesError, bikesError, showroomsError
 * - Conditional active promotional offers: offers.length > 0 linking to /offers
 * - Interactive model comparison: CompareButton on featured bikes
 * - Section key validations:
 *   1. Cinematic Hero: The Definitive Showroom
 *   2. Smart Search Shell: Search Directory
 *   3. Top Brands Section: Official Brand Divisions
 *   4. Popular Cities Section: Popular Dealer Cities
 *   5. Featured Bikes Section: Featured Motorcycles
 *   6. Featured Showrooms Section: Featured Showrooms
 *   7. Benefits Section: Built for the Discerning Rider
 *   8. Final CTA Section: Ready to Experience Official Dealership Excellence
 */
const HomePage = () => {
  const navigate = useNavigate();
  const [activeSearchTab, setActiveSearchTab] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');

  const {
    brands,
    brandsLoading,
    brandsError,
    cities,
    citiesLoading,
    citiesError,
    bikes,
    bikesLoading,
    bikesError,
    showrooms,
    showroomsLoading,
    showroomsError,
    offers
  } = useHomeData();

  useSEO({
    title: 'Hero Showroom — Discover Authorized Showrooms & Flagship Bikes',
    description: 'Explore verified dealer showrooms, flagship motorcycle catalogues, specs comparison, and transparent automotive discovery.'
  });

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    if (!searchQuery.trim()) return;
    const query = encodeURIComponent(searchQuery.trim());
    if (activeSearchTab === 'showrooms' || activeSearchTab === 'cities' || activeSearchTab === 'brands') {
      navigate(`/showrooms?search=${query}`);
    } else {
      navigate(`/bikes?search=${query}`);
    }
  };

  const handleChipClick = (query) => {
    setSearchQuery(query);
    navigate(`/bikes?search=${encodeURIComponent(query)}`);
  };

  return (
    <div className="space-y-12 md:space-y-20 pb-16">
      {/* 1. CINEMATIC HERO SECTION: The Definitive Showroom */}
      <CinematicHero />

      {/* 2. SMART SEARCH FOUNDATION: Search Directory */}
      <HomeSearchSection
        activeSearchTab={activeSearchTab}
        setActiveSearchTab={setActiveSearchTab}
        searchQuery={searchQuery}
        setSearchQuery={setSearchQuery}
        onSearchSubmit={handleSearchSubmit}
        onChipClick={handleChipClick}
      />

      {/* 3. TOP BRANDS SECTION: Official Brand Divisions */}
      <HomeBrandsSection
        brands={brands}
        brandsLoading={brandsLoading}
        brandsError={brandsError}
        onSelectBrand={(brand) => navigate(`/showrooms?brand=${brand._id}`)}
      />

      {/* 4. POPULAR CITIES SECTION: Popular Dealer Cities */}
      <HomeCitiesSection
        cities={cities}
        citiesLoading={citiesLoading}
        citiesError={citiesError}
        onSelectCity={(city) => navigate(`/showrooms?city=${city._id}`)}
      />

      {/* 5. FEATURED BIKES SECTION: Featured Motorcycles */}
      <HomeFeaturedBikesSection
        bikes={bikes}
        bikesLoading={bikesLoading}
        bikesError={bikesError}
      />

      {/* 6. EXCLUSIVE PROMOTIONAL OFFERS: Exclusive Offers & Benefits (/offers) */}
      {offers.length > 0 && <HomeOffersSection offers={offers} />}

      {/* 7. FEATURED SHOWROOMS SECTION: Featured Showrooms */}
      <HomeShowroomsSection
        showrooms={showrooms}
        showroomsLoading={showroomsLoading}
        showroomsError={showroomsError}
      />

      {/* 8. BENEFITS SECTION: Built for the Discerning Rider */}
      <HomeBenefitsSection benefits={DEMO_BENEFITS} />

      {/* 9. FINAL CTA SECTION: Ready to Experience Official Dealership Excellence */}
      <HomeCtaSection />
    </div>
  );
};

export default HomePage;
