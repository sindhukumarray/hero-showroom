import React from 'react';
import { Search, X } from 'lucide-react';
import Card from '../../Card';
import { CATEGORIES, FUEL_TYPES } from './constants';

/**
 * Filter and search toolbar for admin bike catalogue.
 */
const BikeFilters = ({
  search = '',
  setSearch,
  brandFilter = 'all',
  setBrandFilter,
  categoryFilter = 'all',
  setCategoryFilter,
  fuelTypeFilter = 'all',
  setFuelTypeFilter,
  statusFilter = 'all',
  setStatusFilter,
  sort = 'newest',
  setSort,
  brands = [],
  setCurrentPage
}) => {
  const hasActiveFilters =
    Boolean(search) ||
    brandFilter !== 'all' ||
    categoryFilter !== 'all' ||
    fuelTypeFilter !== 'all' ||
    statusFilter !== 'all';

  const handleClearFilters = () => {
    setSearch('');
    setBrandFilter('all');
    setCategoryFilter('all');
    setFuelTypeFilter('all');
    setStatusFilter('all');
    if (setCurrentPage) setCurrentPage(1);
  };

  return (
    <Card className="p-4 border-border/80">
      <div className="grid grid-cols-1 md:grid-cols-12 gap-3 items-center">
        {/* Search Input */}
        <div className="md:col-span-4 relative">
          <Search className="w-4 h-4 text-neutral-500 absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            placeholder="Search by bike name, slug, tagline..."
            value={search}
            onChange={(e) => {
              setSearch(e.target.value);
              if (setCurrentPage) setCurrentPage(1);
            }}
            className="w-full pl-9 pr-4 py-2 bg-white border border-border rounded-lg text-sm text-surface-50 placeholder-muted-foreground focus:outline-none focus:border-brand-red focus:ring-1 focus:ring-brand-red"
          />
        </div>

        {/* Brand Filter */}
        <div className="md:col-span-2">
          <select
            aria-label="Filter by Brand"
            value={brandFilter}
            onChange={(e) => {
              setBrandFilter(e.target.value);
              if (setCurrentPage) setCurrentPage(1);
            }}
            className="w-full px-3 py-2 bg-white border border-border rounded-lg text-sm text-surface-100 focus:outline-none focus:border-brand-red focus:ring-1 focus:ring-brand-red"
          >
            <option value="all">All Brands</option>
            {brands.map((b) => (
              <option key={b._id} value={b._id}>
                {b.name}
              </option>
            ))}
          </select>
        </div>

        {/* Category Filter */}
        <div className="md:col-span-2">
          <select
            aria-label="Filter by Category"
            value={categoryFilter}
            onChange={(e) => {
              setCategoryFilter(e.target.value);
              if (setCurrentPage) setCurrentPage(1);
            }}
            className="w-full px-3 py-2 bg-white border border-border rounded-lg text-sm text-surface-100 focus:outline-none focus:border-brand-red focus:ring-1 focus:ring-brand-red"
          >
            <option value="all">All Categories</option>
            {CATEGORIES.map((c) => (
              <option key={c} value={c}>
                {c}
              </option>
            ))}
          </select>
        </div>

        {/* Fuel Type Filter */}
        <div className="md:col-span-2">
          <select
            aria-label="Filter by Fuel Type"
            value={fuelTypeFilter}
            onChange={(e) => {
              setFuelTypeFilter(e.target.value);
              if (setCurrentPage) setCurrentPage(1);
            }}
            className="w-full px-3 py-2 bg-white border border-border rounded-lg text-sm text-surface-100 focus:outline-none focus:border-brand-red focus:ring-1 focus:ring-brand-red"
          >
            <option value="all">All Fuel Types</option>
            {FUEL_TYPES.map((f) => (
              <option key={f} value={f}>
                {f}
              </option>
            ))}
          </select>
        </div>

        {/* Sort Filter */}
        <div className="md:col-span-2">
          <select
            aria-label="Sort by"
            value={sort}
            onChange={(e) => setSort(e.target.value)}
            className="w-full px-3 py-2 bg-white border border-border rounded-lg text-sm text-surface-100 focus:outline-none focus:border-brand-red focus:ring-1 focus:ring-brand-red"
          >
            <option value="newest">Newest First</option>
            <option value="priceLow">Price: Low to High</option>
            <option value="priceHigh">Price: High to Low</option>
            <option value="nameAsc">Name: A to Z</option>
            <option value="nameDesc">Name: Z to A</option>
          </select>
        </div>
      </div>

      {/* Quick Status Buttons */}
      <div className="mt-3 pt-3 border-t border-neutral-800/60 flex items-center justify-between flex-wrap gap-2 text-xs">
        <div className="flex items-center gap-2">
          <span className="text-neutral-400">Status:</span>
          <button
            type="button"
            onClick={() => {
              setStatusFilter('all');
              if (setCurrentPage) setCurrentPage(1);
            }}
            className={`px-2.5 py-1 rounded-md transition-colors ${
              statusFilter === 'all'
                ? 'bg-neutral-800 text-white font-semibold'
                : 'text-neutral-400 hover:text-white'
            }`}
          >
            All
          </button>
          <button
            type="button"
            onClick={() => {
              setStatusFilter('true');
              if (setCurrentPage) setCurrentPage(1);
            }}
            className={`px-2.5 py-1 rounded-md transition-colors ${
              statusFilter === 'true'
                ? 'bg-emerald-950/60 text-emerald-300 border border-emerald-500/30'
                : 'text-neutral-400 hover:text-white'
            }`}
          >
            Active
          </button>
          <button
            type="button"
            onClick={() => {
              setStatusFilter('false');
              if (setCurrentPage) setCurrentPage(1);
            }}
            className={`px-2.5 py-1 rounded-md transition-colors ${
              statusFilter === 'false'
                ? 'bg-amber-950/60 text-amber-300 border border-amber-500/30'
                : 'text-neutral-400 hover:text-white'
            }`}
          >
            Inactive
          </button>
        </div>

        {hasActiveFilters && (
          <button
            type="button"
            onClick={handleClearFilters}
            className="text-xs text-brand-red hover:underline flex items-center gap-1"
          >
            <X className="w-3 h-3" /> Clear Filters
          </button>
        )}
      </div>
    </Card>
  );
};

export default BikeFilters;
