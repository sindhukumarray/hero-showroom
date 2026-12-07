import React from 'react';
import PropTypes from 'prop-types';
import { Search } from 'lucide-react';
import Container from '../Container';
import Input from '../Input';
import Button from '../Button';

const SEARCH_TABS = [
  { id: 'all', label: 'All Categories' },
  { id: 'bikes', label: 'Bikes' },
  { id: 'brands', label: 'Brands' },
  { id: 'cities', label: 'Cities' },
  { id: 'showrooms', label: 'Showrooms' }
];

const POPULAR_SEARCH_CHIPS = ['Splendor', 'Premia', 'Vida', 'Harley', 'Mumbai', 'Delhi'];

/**
 * Smart Search shell component for HomePage.
 * Features category filter tabs, full-text input, and popular query chips.
 */
export const HomeSearchSection = ({
  activeSearchTab = 'all',
  setActiveSearchTab,
  searchQuery = '',
  setSearchQuery,
  onSearchSubmit,
  onChipClick
}) => {
  return (
    <section id="search-directory" className="relative z-20 pt-2 md:pt-4">
      <Container>
        <div className="bg-white p-5 sm:p-6 md:p-8 rounded-2xl border border-border shadow-card max-w-4xl mx-auto space-y-5">
          {/* Filter Tabs */}
          <div className="flex items-center gap-2 overflow-x-auto pb-2 border-b border-border/80">
            {SEARCH_TABS.map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveSearchTab(tab.id)}
                className={`
                  px-3.5 py-1.5 rounded-lg text-xs font-bold uppercase tracking-wider whitespace-nowrap transition-all cursor-pointer
                  ${
                    activeSearchTab === tab.id
                      ? 'bg-brand-red text-white shadow-button'
                      : 'text-surface-200 hover:text-surface-50 hover:bg-surface-800'
                  }
                `}
              >
                {tab.label}
              </button>
            ))}
          </div>

          {/* Search Input Bar */}
          <form onSubmit={onSearchSubmit} className="flex flex-col sm:flex-row items-center gap-3">
            <div className="relative w-full flex-1">
              <Input
                icon={Search}
                placeholder={`Search ${
                  activeSearchTab === 'all'
                    ? 'models, cities, or authorized dealer showrooms...'
                    : `${activeSearchTab}...`
                }`}
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="bg-white border-border text-surface-100 text-sm md:text-base focus:border-brand-red"
              />
            </div>
            <Button
              type="submit"
              variant="primary"
              size="md"
              icon={Search}
              className="w-full sm:w-auto shrink-0 bg-brand-red hover:bg-brand-red-hover text-white shadow-button font-semibold rounded-xl px-6 py-3"
            >
              Search Directory
            </Button>
          </form>

          {/* Quick Filter Tag Chips */}
          <div className="flex flex-wrap items-center gap-2 text-xs pt-1">
            <span className="font-semibold text-surface-200">Popular Searches:</span>
            {POPULAR_SEARCH_CHIPS.map((chip) => (
              <button
                key={chip}
                type="button"
                onClick={() => onChipClick(chip)}
                className="px-2.5 py-1 rounded-md bg-surface-900 hover:bg-surface-800 text-surface-200 hover:text-surface-50 border border-border text-xs transition-colors cursor-pointer"
              >
                {chip}
              </button>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
};

HomeSearchSection.propTypes = {
  activeSearchTab: PropTypes.string.isRequired,
  setActiveSearchTab: PropTypes.func.isRequired,
  searchQuery: PropTypes.string.isRequired,
  setSearchQuery: PropTypes.func.isRequired,
  onSearchSubmit: PropTypes.func.isRequired,
  onChipClick: PropTypes.func.isRequired
};

export default HomeSearchSection;
