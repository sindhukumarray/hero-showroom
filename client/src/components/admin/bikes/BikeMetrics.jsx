import React from 'react';
import Card from '../../Card';

/**
 * Summary KPI cards for the admin bike catalogue.
 */
const BikeMetrics = ({
  totalModels = 0,
  activeCount = 0,
  featuredCount = 0,
  inactiveCount = 0,
  totalVariantsCount = 0
}) => {
  return (
    <div className="grid grid-cols-2 lg:grid-cols-5 gap-4">
      <Card className="p-4 border-border/80">
        <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">Total Models</p>
        <p className="text-2xl font-bold text-surface-50 mt-1">{totalModels}</p>
      </Card>
      <Card className="p-4 border-border/80">
        <p className="text-xs font-semibold uppercase tracking-wider text-emerald-700">Active Models</p>
        <p className="text-2xl font-bold text-emerald-700 mt-1">{activeCount}</p>
      </Card>
      <Card className="p-4 border-border/80">
        <p className="text-xs font-semibold uppercase tracking-wider text-amber-700">Featured Models</p>
        <p className="text-2xl font-bold text-amber-700 mt-1">{featuredCount}</p>
      </Card>
      <Card className="p-4 border-border/80">
        <p className="text-xs font-semibold uppercase tracking-wider text-purple-700">Archived Models</p>
        <p className="text-2xl font-bold text-purple-700 mt-1">{inactiveCount}</p>
      </Card>
      <Card className="p-4 border-border/80">
        <p className="text-xs font-semibold uppercase tracking-wider text-sky-700">Page Variants</p>
        <p className="text-2xl font-bold text-sky-700 mt-1">{totalVariantsCount}</p>
      </Card>
    </div>
  );
};

export default BikeMetrics;
