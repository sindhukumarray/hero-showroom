import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Bike as BikeIcon,
  Plus,
  RefreshCw,
  AlertCircle,
  CheckCircle,
  X
} from 'lucide-react';
import { pageTransition, getAccessibleVariant } from '../../animations/variants';
import { usePrefersReducedMotion } from '../../hooks/usePrefersReducedMotion';
import { useSEO } from '../../hooks/useSEO';
import Badge from '../../components/Badge';
import Button from '../../components/Button';
import Loading from '../../components/Loading';
import EmptyState from '../../components/EmptyState';
import { useAdminBikes } from '../../hooks/useAdminBikes';
import { useBikeForm } from '../../hooks/useBikeForm';
import { useBikeVariants } from '../../hooks/useBikeVariants';
import {
  BikeMetrics,
  BikeFilters,
  AdminBikeCard,
  BikeFormModal,
  BikeDeleteModal,
  BikeVariantsModal
} from '../../components/admin/bikes';

/**
 * AdminBikesPage — High-level orchestrator for administrative motorcycle catalog management.
 */
const AdminBikesPage = () => {
  const shouldReduceMotion = usePrefersReducedMotion();
  const accessiblePageTransition = getAccessibleVariant(pageTransition, shouldReduceMotion);

  useSEO({
    title: 'Bike Catalogue Management | Admin Console',
    description: 'Manage motorcycle models, technical specifications, variants, pricing, and active status.'
  });

  // Admin Bikes Data & Filter Management
  const {
    bikes,
    brands,
    isLoading,
    error,
    meta,
    search,
    setSearch,
    brandFilter,
    setBrandFilter,
    categoryFilter,
    setCategoryFilter,
    fuelTypeFilter,
    setFuelTypeFilter,
    statusFilter,
    setStatusFilter,
    sort,
    setSort,
    currentPage,
    setCurrentPage,
    feedback,
    setFeedback,
    showFeedback,
    deleteBikeTarget,
    setDeleteBikeTarget,
    isDeletingBike,
    loadBikes,
    handleToggleBikeStatus,
    handleConfirmDeleteBike,
    activeCount,
    inactiveCount,
    featuredCount,
    totalVariantsCount
  } = useAdminBikes();

  // Bike Create / Edit Form Hook
  const {
    isBikeModalOpen,
    editingBike,
    bikeFormData,
    setBikeFormData,
    bikeFormErrors,
    isSubmittingBike,
    bikeFormTab,
    setBikeFormTab,
    handleOpenCreateBike,
    handleOpenEditBike,
    handleCloseBikeModal,
    handleSubmitBike,
    slugify
  } = useBikeForm();

  // Bike Variants & Colorways Management Hook
  const {
    activeVariantBike,
    variants,
    isLoadingVariants,
    variantError,
    isVariantFormOpen,
    editingVariant,
    variantFormData,
    setVariantFormData,
    variantFormErrors,
    isSubmittingVariant,
    deleteVariantTarget,
    setDeleteVariantTarget,
    isDeletingVariant,
    handleOpenVariantManagement,
    handleCloseVariantManagement,
    handleOpenCreateVariant,
    handleOpenEditVariant,
    handleCloseVariantForm,
    handleAddColorRow,
    handleRemoveColorRow,
    handleColorChange,
    handleSubmitVariant,
    handleToggleVariantStatus,
    handleConfirmDeleteVariant
  } = useBikeVariants();

  return (
    <motion.div
      variants={accessiblePageTransition}
      initial="initial"
      animate="animate"
      exit="exit"
      className="space-y-6 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8"
    >
      {/* Page Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 pb-2 border-b border-neutral-800">
        <div>
          <div className="flex items-center gap-2">
            <h1 className="text-2xl font-bold text-surface-50 tracking-tight flex items-center gap-2">
              <BikeIcon className="w-6 h-6 text-brand-red" />
              <span>Bike Catalogue Management</span>
            </h1>
            <Badge variant="brand" size="sm">Admin</Badge>
          </div>
          <p className="text-sm text-surface-200 mt-1">
            Manage motorcycle models, pricing tiers, specifications, and trims.
          </p>
        </div>

        <div className="flex items-center gap-3">
          <Button
            variant="outline"
            size="sm"
            icon={RefreshCw}
            onClick={loadBikes}
            className="text-xs border-border hover:bg-surface-800 text-surface-200"
          >
            Refresh
          </Button>
          <Button
            variant="primary"
            size="sm"
            icon={Plus}
            onClick={() => handleOpenCreateBike(brands)}
            className="text-xs"
          >
            Add New Bike
          </Button>
        </div>
      </div>

      {/* Feedback Toast Banner */}
      <AnimatePresence>
        {feedback && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className={`p-3.5 rounded-lg flex items-center justify-between text-xs font-medium border ${
              feedback.type === 'error'
                ? 'bg-rose-50 border-rose-200 text-rose-700'
                : 'bg-emerald-50 border-emerald-200 text-emerald-700'
            }`}
          >
            <div className="flex items-center gap-2">
              {feedback.type === 'error' ? (
                <AlertCircle className="w-4 h-4 text-rose-600 shrink-0" />
              ) : (
                <CheckCircle className="w-4 h-4 text-emerald-600 shrink-0" />
              )}
              <span>{feedback.message}</span>
            </div>
            <button
              onClick={() => setFeedback(null)}
              className="text-muted-foreground hover:text-surface-50 p-1"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Summary KPI Metrics */}
      <BikeMetrics
        totalModels={meta?.total ?? bikes.length}
        activeCount={activeCount}
        featuredCount={featuredCount}
        inactiveCount={inactiveCount}
        totalVariantsCount={totalVariantsCount}
      />

      {/* Filter and Search Bar */}
      <BikeFilters
        search={search}
        setSearch={setSearch}
        brandFilter={brandFilter}
        setBrandFilter={setBrandFilter}
        categoryFilter={categoryFilter}
        setCategoryFilter={setCategoryFilter}
        fuelTypeFilter={fuelTypeFilter}
        setFuelTypeFilter={setFuelTypeFilter}
        statusFilter={statusFilter}
        setStatusFilter={setStatusFilter}
        sort={sort}
        setSort={setSort}
        brands={brands}
        setCurrentPage={setCurrentPage}
      />

      {/* Main Bikes List Content */}
      {isLoading ? (
        <div className="py-16 flex justify-center">
          <Loading text="Loading bike catalogue..." />
        </div>
      ) : error ? (
        <div className="p-6 rounded-xl bg-red-950/30 border border-red-500/30 text-center">
          <AlertCircle className="w-8 h-8 text-red-400 mx-auto mb-2" />
          <p className="text-sm text-red-200 font-semibold">{error}</p>
          <Button variant="outline" size="sm" onClick={loadBikes} className="mt-4">
            Retry
          </Button>
        </div>
      ) : bikes.length === 0 ? (
        <EmptyState
          title="No bikes found"
          message="Try adjusting your search criteria or add a new motorcycle model."
        />
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {bikes.map((bike) => (
            <AdminBikeCard
              key={bike._id}
              bike={bike}
              onOpenVariantManagement={handleOpenVariantManagement}
              onToggleStatus={handleToggleBikeStatus}
              onEdit={handleOpenEditBike}
              onDelete={setDeleteBikeTarget}
            />
          ))}
        </div>
      )}

      {/* Pagination Controls */}
      {meta.pages > 1 && (
        <div className="flex items-center justify-between pt-4 border-t border-neutral-800 text-xs text-neutral-400">
          <p>
            Showing page <span className="font-semibold text-white">{meta.page}</span> of{' '}
            <span className="font-semibold text-white">{meta.pages}</span> ({meta.total} models)
          </p>

          <div className="flex items-center gap-2">
            <Button
              variant="outline"
              size="sm"
              disabled={meta.page <= 1}
              onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
              className="text-xs border-neutral-800"
            >
              Previous
            </Button>
            <Button
              variant="outline"
              size="sm"
              disabled={meta.page >= meta.pages}
              onClick={() => setCurrentPage((p) => Math.min(meta.pages, p + 1))}
              className="text-xs border-neutral-800"
            >
              Next
            </Button>
          </div>
        </div>
      )}

      {/* Create / Edit Bike Modal */}
      <BikeFormModal
        isOpen={isBikeModalOpen}
        onClose={handleCloseBikeModal}
        editingBike={editingBike}
        bikeFormData={bikeFormData}
        setBikeFormData={setBikeFormData}
        bikeFormErrors={bikeFormErrors}
        isSubmittingBike={isSubmittingBike}
        bikeFormTab={bikeFormTab}
        setBikeFormTab={setBikeFormTab}
        brands={brands}
        slugify={slugify}
        onSubmit={(e) =>
          handleSubmitBike(e, (type, message) => {
            showFeedback(type, message);
            loadBikes();
          })
        }
      />

      {/* Delete / Safe Deactivate Bike Modal */}
      <BikeDeleteModal
        isOpen={Boolean(deleteBikeTarget)}
        onClose={() => setDeleteBikeTarget(null)}
        deleteBikeTarget={deleteBikeTarget}
        isDeletingBike={isDeletingBike}
        onConfirm={handleConfirmDeleteBike}
      />

      {/* Variant Management Modal */}
      <BikeVariantsModal
        activeVariantBike={activeVariantBike}
        onClose={handleCloseVariantManagement}
        variants={variants}
        isLoadingVariants={isLoadingVariants}
        variantError={variantError}
        isVariantFormOpen={isVariantFormOpen}
        editingVariant={editingVariant}
        variantFormData={variantFormData}
        setVariantFormData={setVariantFormData}
        variantFormErrors={variantFormErrors}
        isSubmittingVariant={isSubmittingVariant}
        onOpenCreateVariant={handleOpenCreateVariant}
        onCloseVariantForm={handleCloseVariantForm}
        onOpenEditVariant={handleOpenEditVariant}
        onAddColorRow={handleAddColorRow}
        onRemoveColorRow={handleRemoveColorRow}
        onColorChange={handleColorChange}
        onSubmitVariant={(e) =>
          handleSubmitVariant(e, (type, message) => {
            showFeedback(type, message);
            loadBikes();
          })
        }
        onToggleVariantStatus={(variant) =>
          handleToggleVariantStatus(variant, (type, message) => {
            showFeedback(type, message);
          })
        }
        deleteVariantTarget={deleteVariantTarget}
        setDeleteVariantTarget={setDeleteVariantTarget}
        isDeletingVariant={isDeletingVariant}
        onConfirmDeleteVariant={() =>
          handleConfirmDeleteVariant((type, message) => {
            showFeedback(type, message);
            loadBikes();
          })
        }
      />
    </motion.div>
  );
};

export default AdminBikesPage;
