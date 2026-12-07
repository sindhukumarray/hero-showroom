import React from 'react';
import { motion } from 'framer-motion';
import {
  Building2,
  Plus,
  RefreshCw,
  AlertCircle,
  Check
} from 'lucide-react';
import { pageTransition, getAccessibleVariant } from '../../animations/variants';
import { usePrefersReducedMotion } from '../../hooks/usePrefersReducedMotion';
import { useSEO } from '../../hooks/useSEO';
import { useAdminShowrooms } from '../../hooks/useAdminShowrooms';
import { useShowroomForm, SHOWROOM_TYPES } from '../../hooks/useShowroomForm';
import Card from '../../components/Card';
import Button from '../../components/Button';
import Loading from '../../components/Loading';
import EmptyState from '../../components/EmptyState';
import {
  ShowroomMetrics,
  ShowroomFilters,
  AdminShowroomCard,
  ShowroomFormModal,
  ShowroomDeleteModal
} from '../../components/admin/showrooms';

/**
 * Admin Showrooms Management Page
 * Oversee physical dealerships, Premia lounges, brand-city mappings, and geolocation.
 */
const AdminShowroomsPage = () => {
  const shouldReduceMotion = usePrefersReducedMotion();
  const accessiblePageTransition = getAccessibleVariant(pageTransition, shouldReduceMotion);

  useSEO({
    title: 'Showroom Management | Admin Console',
    description: 'Manage physical dealership outlets, flagship lounges, brand associations, and locations.'
  });

  const {
    showrooms,
    brands,
    cities,
    isLoading,
    error,
    search,
    setSearch,
    brandFilter,
    setBrandFilter,
    cityFilter,
    setCityFilter,
    typeFilter,
    setTypeFilter,
    statusFilter,
    setStatusFilter,
    feedback,
    setFeedback,
    showFeedback,
    deleteTarget,
    setDeleteTarget,
    isDeleting,
    handleToggleStatus,
    handleConfirmDelete,
    fetchShowrooms,
    totalCount,
    activeCount,
    flagshipCount,
    inactiveCount
  } = useAdminShowrooms();

  const {
    isFormModalOpen,
    editingShowroom,
    formData,
    formErrors,
    isSubmitting,
    handleOpenCreateModal,
    handleOpenEditModal,
    handleCloseModal,
    handleNameChange,
    handleFieldChange,
    handleSubmitForm
  } = useShowroomForm();

  const onFormSubmit = (e) => {
    handleSubmitForm(e, {
      onSuccess: fetchShowrooms,
      showFeedback
    });
  };

  return (
    <motion.div
      variants={accessiblePageTransition}
      initial="initial"
      animate="animate"
      exit="exit"
      className="space-y-6"
    >
      {/* Toast Feedback Notification */}
      {feedback && (
        <div
          role="alert"
          aria-live="polite"
          className={`p-4 rounded-xl border flex items-center justify-between shadow-lg transition-all ${
            feedback.type === 'success'
              ? 'bg-emerald-950/40 border-emerald-500/40 text-emerald-200'
              : 'bg-rose-950/40 border-rose-500/40 text-rose-200'
          }`}
        >
          <div className="flex items-center space-x-3">
            {feedback.type === 'success' ? (
              <Check className="w-5 h-5 text-emerald-400 shrink-0" />
            ) : (
              <AlertCircle className="w-5 h-5 text-rose-400 shrink-0" />
            )}
            <p className="text-sm font-medium">{feedback.message}</p>
          </div>
          <button
            type="button"
            onClick={() => setFeedback(null)}
            className="text-xs uppercase tracking-wider font-semibold opacity-70 hover:opacity-100"
          >
            Dismiss
          </button>
        </div>
      )}

      {/* Header & Quick Action */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center space-x-2">
            <span className="p-2 rounded-lg bg-red-600/10 border border-red-500/20 text-red-500">
              <Building2 className="w-5 h-5" />
            </span>
            <h1 className="text-2xl font-bold text-surface-50 tracking-tight">
              Showroom & Dealership Management
            </h1>
          </div>
          <p className="text-sm text-surface-200 mt-1">
            Oversee authorized dealer outlets, Premia experience centers, and localized customer contact hubs.
          </p>
        </div>

        <div className="flex items-center space-x-3">
          <Button
            variant="outline"
            size="sm"
            onClick={fetchShowrooms}
            disabled={isLoading}
            className="border-border hover:bg-surface-800 text-surface-200"
          >
            <RefreshCw className={`w-4 h-4 mr-2 ${isLoading ? 'animate-spin' : ''}`} />
            Refresh
          </Button>
          <Button
            variant="primary"
            size="sm"
            onClick={() => handleOpenCreateModal(brands, cities)}
            className="bg-brand-red hover:bg-brand-red-hover text-white font-medium shadow-md shadow-brand-red/20"
          >
            <Plus className="w-4 h-4 mr-1.5" />
            Add Showroom
          </Button>
        </div>
      </div>

      {/* Metric Cards */}
      <ShowroomMetrics
        totalCount={totalCount}
        activeCount={activeCount}
        flagshipCount={flagshipCount}
        inactiveCount={inactiveCount}
      />

      {/* Filter and Search Bar */}
      <ShowroomFilters
        search={search}
        onSearchChange={setSearch}
        brandFilter={brandFilter}
        onBrandFilterChange={setBrandFilter}
        brands={brands}
        cityFilter={cityFilter}
        onCityFilterChange={setCityFilter}
        cities={cities}
        typeFilter={typeFilter}
        onTypeFilterChange={setTypeFilter}
        showroomTypes={SHOWROOM_TYPES}
        statusFilter={statusFilter}
        onStatusFilterChange={setStatusFilter}
      />

      {/* Main Content List Area */}
      {isLoading ? (
        <div className="py-20 flex justify-center">
          <Loading size="lg" text="Loading showroom directory..." />
        </div>
      ) : error ? (
        <Card className="p-8 text-center bg-rose-950/20 border-rose-800/40">
          <AlertCircle className="w-10 h-10 text-rose-500 mx-auto mb-3" />
          <h3 className="text-lg font-semibold text-white">Error Loading Showrooms</h3>
          <p className="text-sm text-neutral-400 mt-1 max-w-md mx-auto">{error}</p>
          <Button
            variant="outline"
            size="sm"
            onClick={fetchShowrooms}
            className="mt-4 border-neutral-700 text-neutral-300 hover:bg-neutral-800"
          >
            Retry
          </Button>
        </Card>
      ) : showrooms.length === 0 ? (
        <EmptyState
          icon={Building2}
          title={
            search || brandFilter !== 'all' || cityFilter !== 'all' || typeFilter !== 'all' || statusFilter !== 'all'
              ? 'No showrooms match your filters'
              : 'No showrooms found'
          }
          description={
            search || brandFilter !== 'all' || cityFilter !== 'all' || typeFilter !== 'all' || statusFilter !== 'all'
              ? 'Try adjusting your search criteria or resetting filters.'
              : 'Add your first showroom outlet to connect customers with dealership services.'
          }
          actionLabel="Add Showroom"
          onAction={() => handleOpenCreateModal(brands, cities)}
        />
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {showrooms.map((showroom) => (
            <AdminShowroomCard
              key={showroom._id}
              showroom={showroom}
              onToggleStatus={handleToggleStatus}
              onEdit={handleOpenEditModal}
              onDelete={setDeleteTarget}
            />
          ))}
        </div>
      )}

      {/* Showroom Create / Edit Modal Form */}
      <ShowroomFormModal
        isOpen={isFormModalOpen}
        onClose={handleCloseModal}
        editingShowroom={editingShowroom}
        formData={formData}
        formErrors={formErrors}
        isSubmitting={isSubmitting}
        brands={brands}
        cities={cities}
        showroomTypes={SHOWROOM_TYPES}
        onNameChange={handleNameChange}
        onFieldChange={handleFieldChange}
        onSubmit={onFormSubmit}
      />

      {/* Safe Delete / Deactivation Modal */}
      <ShowroomDeleteModal
        isOpen={Boolean(deleteTarget)}
        onClose={() => setDeleteTarget(null)}
        target={deleteTarget}
        isDeleting={isDeleting}
        onConfirm={handleConfirmDelete}
      />
    </motion.div>
  );
};

export default AdminShowroomsPage;
