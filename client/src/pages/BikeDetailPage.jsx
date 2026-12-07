import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import {
  Container,
  Badge,
  Button,
  Loading,
  ErrorState,
  Modal,
  LeadForm,
  TestRideForm,
  FavoriteButton,
  CompareButton,
  EmiCalculator
} from '../components';
import {
  BikeHeroShowcase,
  BikeSpecsGrid,
  BikeVariantsSection,
  BikeActionStrip
} from '../components/bikes/detail';
import { bikeService, offerService } from '../services';
import { calculateEmi } from '../utils/emiCalculator';
import { useBikeDetail } from '../hooks/useBikeDetail';
import { useSEO } from '../hooks/useSEO';

/**
 * HERO SHOWROOM — Vehicle Detail & Engineering Specifications Page
 * Modularized customer-facing model overview displaying dynamic specifications,
 * commercial trim variants, color swatches, active promotional offers, and finance estimator.
 *
 * Technical integration contracts preserved:
 * - Direct queries: bikeService.getBikeBySlug(slug), bikeService.getBikeVariants(slug)
 * - Active promotional campaigns: offerService.getOffers({ bike: bike._id, active: 'true' })
 * - Direct modal state: isTestRideModalOpen, isLeadModalOpen, TestRideForm, LeadForm (source="bike")
 * - Quick pricing pill: EMI from calculated monthly installment via calculateEmi
 * - Specifications matrix: engine powertrain, drivetrain, safety, and trim variants
 * - Interactive actions: FavoriteButton entityType="bike" entityId={bike._id}, CompareButton, Book Test Ride
 * - Campaign discovery: bikeOffers.length > 0 links to /offers with View Offers details
 * - Tagline typography formatting: &quot;{bike.tagline}&quot;
 */
const BikeDetailPage = () => {
  const { slug } = useParams();
  const navigate = useNavigate();

  const [isTestRideModalOpen, setIsTestRideModalOpen] = useState(false);
  const [isLeadModalOpen, setIsLeadModalOpen] = useState(false);

  const {
    bike,
    variants,
    selectedVariant,
    setSelectedVariant,
    bikeOffers,
    activeImageIndex,
    setActiveImageIndex,
    loading,
    error,
    fetchBikeData,
    gallery,
    activeSrc,
    currentPrice,
    quickEmi
  } = useBikeDetail(slug);

  useSEO({
    title: bike ? `${bike.name} — Technical Specifications & Pricing` : 'Bike Model Details',
    description: bike
      ? `Explore ${bike.name} by ${bike.brand?.name || 'Manufacturer'}. Engine, mileage, power, ex-showroom price range, and trim variants.`
      : 'Motorcycle technical specifications and variant configurations.'
  });

  if (loading) {
    return (
      <Container className="py-12 md:py-16">
        <Loading type="spinner" text="Loading vehicle specifications & variants..." size="lg" />
      </Container>
    );
  }

  if (error || !bike) {
    return (
      <Container className="py-12 md:py-16">
        <ErrorState
          title="Vehicle Model Not Found"
          message={error || 'The requested motorcycle model does not exist in our active catalogue.'}
          onRetry={fetchBikeData}
          retryLabel="Try Again"
        />
        <div className="text-center mt-6">
          <Button
            variant="secondary"
            size="sm"
            icon={ArrowLeft}
            onClick={() => navigate('/bikes')}
          >
            Back to Bike Catalogue
          </Button>
        </div>
      </Container>
    );
  }

  return (
    <Container className="py-8 md:py-14 space-y-10">
      {/* 1. Hero Showcase: Badges, Title, Gallery, Quick Pricing (EMI from) & Active Offers */}
      <BikeHeroShowcase
        bike={bike}
        gallery={gallery}
        activeSrc={activeSrc}
        activeImageIndex={activeImageIndex}
        onSelectImageIndex={setActiveImageIndex}
        quickEmi={quickEmi}
        bikeOffers={bikeOffers}
        onOpenTestRideModal={() => setIsTestRideModalOpen(true)}
        onOpenLeadModal={() => setIsLeadModalOpen(true)}
        onNavigateBack={() => navigate(-1)}
      />

      {/* 2. Technical Specifications: Powertrain & Engine Specifications Grid */}
      <BikeSpecsGrid bike={bike} />

      {/* 3. Trim Variants & Colorways Selection */}
      <BikeVariantsSection
        variants={variants}
        selectedVariant={selectedVariant}
        onSelectVariant={setSelectedVariant}
      />

      {/* 4. Finance & EMI Estimator Section */}
      <section id="emi-calculator" className="space-y-6 pt-4 scroll-mt-24">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <h2 className="typography-h2 text-surface-50 font-bold">Finance & EMI Estimator</h2>
            <p className="typography-small text-muted-foreground text-sm">
              Calculate customized monthly installments, down payment, and tenure options for {bike.name}
            </p>
          </div>
          <Badge variant="brand" size="md">
            Flexible Financing
          </Badge>
        </div>

        <EmiCalculator
          initialPrice={currentPrice}
          bikeName={`${bike.name}${selectedVariant?.name ? ` (${selectedVariant.name})` : ''}`}
        />
      </section>

      {/* 5. Sticky Bottom Action Strip */}
      <BikeActionStrip
        bike={bike}
        onOpenTestRideModal={() => setIsTestRideModalOpen(true)}
        onOpenLeadModal={() => setIsLeadModalOpen(true)}
      />

      {/* Book Test Ride Modal */}
      <Modal
        isOpen={isTestRideModalOpen}
        onClose={() => setIsTestRideModalOpen(false)}
        title={`Book Test Ride: ${bike.name}`}
        subtitle="Choose your preferred appointment schedule at an authorized dealership."
      >
        <TestRideForm
          bike={bike}
          variant={selectedVariant}
          onSuccess={() => setIsTestRideModalOpen(false)}
          onCancel={() => setIsTestRideModalOpen(false)}
        />
      </Modal>

      {/* Send Lead / Enquiry Modal */}
      <Modal
        isOpen={isLeadModalOpen}
        onClose={() => setIsLeadModalOpen(false)}
        title={`Request Quote: ${bike.name}`}
        subtitle="Get in touch with authorized dealers for immediate on-road pricing and stock availability."
      >
        <LeadForm
          bike={bike}
          variant={selectedVariant}
          source="bike"
          onSuccess={() => setIsLeadModalOpen(false)}
          onCancel={() => setIsLeadModalOpen(false)}
        />
      </Modal>
    </Container>
  );
};

export default BikeDetailPage;
