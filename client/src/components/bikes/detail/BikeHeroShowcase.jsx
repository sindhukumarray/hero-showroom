import React from 'react';
import PropTypes from 'prop-types';
import { Link } from 'react-router-dom';
import {
  ArrowLeft,
  Calendar,
  Send,
  Compass,
  Tag
} from 'lucide-react';
import Badge from '../../Badge';
import Button from '../../Button';
import FavoriteButton from '../../favorites/FavoriteButton';
import CompareButton from '../../compare/CompareButton';
import { formatCurrency, formatPriceRange } from '../../../utils/formatters';
import { handleImageError } from '../../../utils/bikeImages';

const VIEW_LABELS = [
  'Studio Profile Showcase',
  'Dynamic 3/4 Perspective',
  'Technical Dimensions & Specification Architecture'
];

/**
 * Hero showcase component for BikeDetailPage.
 * Displays vehicle metadata, dynamic gallery showcase, interactive thumbnails,
 * ex-showroom pricing, quick EMI indicator, primary CTAs, and active offers.
 */
export const BikeHeroShowcase = ({
  bike,
  gallery = [],
  activeSrc,
  activeImageIndex = 0,
  onSelectImageIndex,
  quickEmi,
  bikeOffers = [],
  onOpenTestRideModal,
  onOpenLeadModal,
  onNavigateBack
}) => {
  if (!bike) return null;

  return (
    <div className="space-y-6">
      {/* Back Button */}
      {onNavigateBack && (
        <div>
          <Button
            variant="ghost"
            size="sm"
            icon={ArrowLeft}
            onClick={onNavigateBack}
            className="text-muted-foreground hover:text-surface-50"
          >
            Back to Catalogue
          </Button>
        </div>
      )}

      {/* Main Showcase Container */}
      <div className="bg-white p-6 sm:p-8 rounded-2xl border border-border shadow-card relative overflow-hidden">
        {/* Header row with badges and title */}
        <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between gap-6 pb-6 border-b border-border/80">
          <div className="space-y-3 max-w-3xl">
            <div className="flex flex-wrap items-center gap-2">
              <Badge variant="brand" size="md">
                {bike.brand?.name || 'Hero'}
              </Badge>
              <Badge variant="default" size="md">
                {bike.category}
              </Badge>
              <Badge variant="info" size="md">
                {bike.fuelType}
              </Badge>
              {bike.isFeatured && (
                <Badge variant="warning" size="md" dot>
                  Featured Flagship
                </Badge>
              )}
            </div>

            <h1 className="typography-h1 text-surface-50 font-black tracking-tight">{bike.name}</h1>

            {bike.tagline && (
              <p className="typography-body text-brand-red text-base md:text-lg font-semibold">
                &quot;{bike.tagline}&quot;
              </p>
            )}

            {bike.description && (
              <p className="typography-small text-surface-200 text-sm leading-relaxed max-w-2xl">
                {bike.description}
              </p>
            )}
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <FavoriteButton
              entityType="bike"
              entityId={bike._id}
              size="md"
              showLabel
              className="bg-white border border-border"
            />
            <CompareButton bike={bike} size="md" />
          </div>
        </div>

        {/* Gallery Showcase & Pricing Action Column */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 pt-6">
          {/* Left/Center: Large Motorcycle Showcase & Thumbnail Strip */}
          <div className="lg:col-span-8 space-y-4">
            <div className="w-full h-72 sm:h-96 md:h-[420px] rounded-2xl bg-[#0A0C10] border border-border/90 flex items-center justify-center relative overflow-hidden group shadow-md">
              <div className="absolute inset-0 bg-radial-gradient from-transparent to-black/10 pointer-events-none" />
              <img
                src={activeSrc}
                alt={`${bike.name} showcase`}
                className="w-full h-full object-cover transition-all duration-500 group-hover:scale-102"
                onError={(e) => handleImageError(e, bike)}
              />
              <div className="absolute bottom-3 left-3 bg-black/75 backdrop-blur-md px-3 py-1.5 rounded-lg text-[11px] font-semibold text-white flex items-center gap-2 border border-white/10 shadow-lg">
                <span className="w-2 h-2 rounded-full bg-brand-red animate-pulse" />
                <span>View {activeImageIndex + 1} of {gallery.length}: {VIEW_LABELS[activeImageIndex] || 'Vehicle Showcase'}</span>
              </div>
            </div>

            {/* Thumbnails row */}
            {gallery.length > 1 && (
              <div className="flex items-center gap-3 overflow-x-auto pb-1">
                {gallery.map((imgSrc, idx) => (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => onSelectImageIndex(idx)}
                    title={VIEW_LABELS[idx] || `View ${idx + 1}`}
                    aria-label={`${bike.name} - ${VIEW_LABELS[idx] || `View ${idx + 1}`}`}
                    className={`w-20 h-14 sm:w-24 sm:h-16 rounded-xl overflow-hidden border-2 shrink-0 transition-all cursor-pointer ${
                      activeImageIndex === idx
                        ? 'border-brand-red ring-2 ring-brand-red/20 scale-102'
                        : 'border-border/80 hover:border-brand-red/50 opacity-70 hover:opacity-100'
                    }`}
                  >
                    <img
                      src={imgSrc}
                      alt={`${bike.name} - ${VIEW_LABELS[idx] || `View ${idx + 1}`}`}
                      className="w-full h-full object-cover"
                      onError={(e) => handleImageError(e, bike)}
                    />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Right: Pricing Card & High-Impact Action Column */}
          <div className="lg:col-span-4 flex flex-col justify-between bg-surface-900 rounded-2xl border border-border p-6 space-y-6">
            <div className="space-y-4">
              <div>
                <span className="text-[11px] uppercase font-bold tracking-widest text-surface-200">
                  Ex-Showroom Price Range
                </span>
                <div className="font-display font-black text-2xl sm:text-3xl text-surface-50 mt-1">
                  {formatPriceRange(bike.priceRange?.minPrice, bike.priceRange?.maxPrice)}
                </div>
              </div>

              {/* Calculated Quick EMI Indicator */}
              <div className="p-3.5 rounded-xl bg-white border border-border space-y-1">
                <div className="flex items-center justify-between text-xs">
                  <span className="text-surface-200 font-medium">
                    Est. EMI from:
                  </span>
                  <a
                    href="#emi-calculator"
                    className="font-bold text-brand-red hover:underline flex items-center gap-1"
                    aria-label={`Estimated EMI from ₹${quickEmi?.monthlyEmi} per month, customize in EMI calculator`}
                  >
                    {quickEmi?.monthlyEmi > 0 ? `${formatCurrency(quickEmi.monthlyEmi)}/mo*` : 'Calculate EMI'}
                  </a>
                </div>
                <div className="flex items-center justify-between text-[11px] text-muted-foreground pt-1 border-t border-border/60">
                  <span>Based on 20% down, 36 mo</span>
                  <a
                    href="#emi-calculator"
                    className="text-brand-red hover:underline font-semibold"
                  >
                    Customize EMI →
                  </a>
                </div>
              </div>

              {/* Quick specs pill summary */}
              <div className="grid grid-cols-2 gap-2 text-xs">
                <div className="bg-white p-2.5 rounded-lg border border-border">
                  <div className="text-[10px] text-surface-200 font-bold uppercase">Displacement</div>
                  <div className="font-bold text-surface-50 mt-0.5">
                    {bike.engine?.displacementCc ? `${bike.engine.displacementCc} cc` : 'N/A'}
                  </div>
                </div>
                <div className="bg-white p-2.5 rounded-lg border border-border">
                  <div className="text-[10px] text-surface-200 font-bold uppercase">Fuel / Range</div>
                  <div className="font-bold text-surface-50 mt-0.5 truncate">
                    {bike.mileage?.estimatedKmpl ? `${bike.mileage.estimatedKmpl} kmpl` : bike.fuelType}
                  </div>
                </div>
              </div>
            </div>

            {/* CTAs */}
            <div className="space-y-2.5 pt-4 border-t border-border">
              <Button
                variant="primary"
                size="md"
                fullWidth
                icon={Calendar}
                onClick={onOpenTestRideModal}
                className="bg-brand-red hover:bg-brand-red-hover text-white shadow-button font-bold py-3 rounded-xl"
              >
                Book Free Test Ride
              </Button>
              <Button
                variant="outline"
                size="md"
                fullWidth
                icon={Send}
                onClick={onOpenLeadModal}
                className="border-border hover:bg-white text-surface-50 font-semibold py-3 rounded-xl"
              >
                Enquire / Get Dealership Quote
              </Button>
              {bike.brand?._id && (
                <Link to={`/showrooms?brand=${bike.brand._id}`} className="block">
                  <Button
                    variant="ghost"
                    size="sm"
                    fullWidth
                    icon={Compass}
                    className="text-xs text-surface-200 hover:text-surface-50"
                  >
                    Find Authorized Dealerships Near You
                  </Button>
                </Link>
              )}
            </div>
          </div>
        </div>

        {/* Active Promotional Offer Banner */}
        {bikeOffers.length > 0 && (
          <div className="mt-6 pt-5 border-t border-border/60 flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-brand-red/5 p-4 rounded-card border border-brand-red/20">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-lg bg-brand-red text-white flex items-center justify-center shrink-0 shadow-glow-red">
                <Tag className="w-4 h-4" />
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <span className="text-[10px] font-bold uppercase tracking-wider text-brand-red">Special Offer</span>
                  {bikeOffers[0].offerType && (
                    <Badge variant="outline" size="sm" className="text-[10px] capitalize">
                      {bikeOffers[0].offerType}
                    </Badge>
                  )}
                </div>
                <h4 className="text-surface-50 font-bold text-sm">
                  {bikeOffers[0].title}
                </h4>
                {bikeOffers[0].description && (
                  <p className="text-xs text-surface-200 line-clamp-1">
                    {bikeOffers[0].description}
                  </p>
                )}
              </div>
            </div>
            <div className="flex items-center gap-2 shrink-0">
              <Link to={`/offers/${bikeOffers[0].slug || bikeOffers[0]._id}`}>
                <Button variant="primary" size="sm" className="text-xs">
                  View Offer Details →
                </Button>
              </Link>
              {bikeOffers.length > 1 && (
                <Link to={`/offers?bike=${bike._id}`}>
                  <Button variant="ghost" size="sm" className="text-xs text-muted-foreground hover:text-surface-50">
                    All Offers ({bikeOffers.length})
                  </Button>
                </Link>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

BikeHeroShowcase.propTypes = {
  bike: PropTypes.object.isRequired,
  gallery: PropTypes.arrayOf(PropTypes.string),
  activeSrc: PropTypes.string,
  activeImageIndex: PropTypes.number,
  onSelectImageIndex: PropTypes.func.isRequired,
  quickEmi: PropTypes.object,
  bikeOffers: PropTypes.array,
  onOpenTestRideModal: PropTypes.func.isRequired,
  onOpenLeadModal: PropTypes.func.isRequired,
  onNavigateBack: PropTypes.func
};

export default BikeHeroShowcase;
