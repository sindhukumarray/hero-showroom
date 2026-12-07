import React from 'react';
import PropTypes from 'prop-types';
import { Search } from 'lucide-react';
import Card from '../../Card';

/**
 * Filter and search bar for the showroom catalogue.
 */
const ShowroomFilters = ({
  search,
  onSearchChange,
  brandFilter,
  onBrandFilterChange,
  brands,
  cityFilter,
  onCityFilterChange,
  cities,
  typeFilter,
  onTypeFilterChange,
  showroomTypes,
  statusFilter,
  onStatusFilterChange
}) => {
  return (
    <Card className="p-4 border-border/80">
      <div className="grid grid-cols-1 md:grid-cols-12 gap-3 items-center">
        {/* Search Input */}
        <div className="md:col-span-4 relative">
          <Search className="w-4 h-4 text-neutral-500 absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            placeholder="Search by name, dealer, area, or address..."
            value={search}
            onChange={(e) => onSearchChange(e.target.value)}
            className="w-full pl-9 pr-4 py-2 bg-white border border-border rounded-lg text-sm text-surface-50 placeholder-muted-foreground focus:outline-none focus:border-brand-red focus:ring-1 focus:ring-brand-red"
          />
        </div>

        {/* Brand Filter */}
        <div className="md:col-span-2">
          <select
            aria-label="Filter by Brand"
            value={brandFilter}
            onChange={(e) => onBrandFilterChange(e.target.value)}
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

        {/* City Filter */}
        <div className="md:col-span-2">
          <select
            aria-label="Filter by City"
            value={cityFilter}
            onChange={(e) => onCityFilterChange(e.target.value)}
            className="w-full px-3 py-2 bg-white border border-border rounded-lg text-sm text-surface-100 focus:outline-none focus:border-brand-red focus:ring-1 focus:ring-brand-red"
          >
            <option value="all">All Cities</option>
            {cities.map((c) => (
              <option key={c._id} value={c._id}>
                {c.name} ({c.state})
              </option>
            ))}
          </select>
        </div>

        {/* Showroom Type Filter */}
        <div className="md:col-span-2">
          <select
            aria-label="Filter by Showroom Type"
            value={typeFilter}
            onChange={(e) => onTypeFilterChange(e.target.value)}
            className="w-full px-3 py-2 bg-white border border-border rounded-lg text-sm text-surface-100 focus:outline-none focus:border-brand-red focus:ring-1 focus:ring-brand-red"
          >
            <option value="all">All Types</option>
            {showroomTypes.map((t) => (
              <option key={t} value={t}>
                {t}
              </option>
            ))}
          </select>
        </div>

        {/* Quick Status Buttons */}
        <div className="md:col-span-2 flex items-center justify-end space-x-1.5">
          <button
            type="button"
            onClick={() => onStatusFilterChange('all')}
            className={`px-2.5 py-1.5 text-xs font-medium rounded-lg transition-colors ${
              statusFilter === 'all'
                ? 'bg-neutral-800 text-white font-semibold'
                : 'text-neutral-400 hover:text-neutral-200'
            }`}
          >
            All
          </button>
          <button
            type="button"
            onClick={() => onStatusFilterChange('true')}
            className={`px-2.5 py-1.5 text-xs font-medium rounded-lg transition-colors ${
              statusFilter === 'true'
                ? 'bg-emerald-950/60 text-emerald-300 border border-emerald-500/30'
                : 'text-neutral-400 hover:text-neutral-200'
            }`}
          >
            Active
          </button>
          <button
            type="button"
            onClick={() => onStatusFilterChange('false')}
            className={`px-2.5 py-1.5 text-xs font-medium rounded-lg transition-colors ${
              statusFilter === 'false'
                ? 'bg-neutral-800 text-neutral-300 border border-neutral-700'
                : 'text-neutral-400 hover:text-neutral-200'
            }`}
          >
            Inactive
          </button>
        </div>
      </div>
    </Card>
  );
};

ShowroomFilters.propTypes = {
  search: PropTypes.string.isRequired,
  onSearchChange: PropTypes.func.isRequired,
  brandFilter: PropTypes.string.isRequired,
  onBrandFilterChange: PropTypes.func.isRequired,
  brands: PropTypes.arrayOf(
    PropTypes.shape({
      _id: PropTypes.string.isRequired,
      name: PropTypes.string.isRequired
    })
  ).isRequired,
  cityFilter: PropTypes.string.isRequired,
  onCityFilterChange: PropTypes.func.isRequired,
  cities: PropTypes.arrayOf(
    PropTypes.shape({
      _id: PropTypes.string.isRequired,
      name: PropTypes.string.isRequired,
      state: PropTypes.string
    })
  ).isRequired,
  typeFilter: PropTypes.string.isRequired,
  onTypeFilterChange: PropTypes.func.isRequired,
  showroomTypes: PropTypes.arrayOf(PropTypes.string).isRequired,
  statusFilter: PropTypes.string.isRequired,
  onStatusFilterChange: PropTypes.func.isRequired
};

export default ShowroomFilters;
