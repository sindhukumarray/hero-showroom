import React from 'react';
import PropTypes from 'prop-types';
import Card from '../../Card';

/**
 * KPI Summary metrics grid for the showroom management dashboard.
 */
const ShowroomMetrics = ({ totalCount, activeCount, flagshipCount, inactiveCount }) => {
  return (
    <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
      <Card className="p-4 border-border/80">
        <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
          Total Showrooms
        </p>
        <p className="text-2xl font-bold text-surface-50 mt-1">{totalCount}</p>
      </Card>
      <Card className="p-4 border-border/80">
        <p className="text-xs font-semibold uppercase tracking-wider text-emerald-700">
          Active Outlets
        </p>
        <p className="text-2xl font-bold text-emerald-700 mt-1">{activeCount}</p>
      </Card>
      <Card className="p-4 border-border/80">
        <p className="text-xs font-semibold uppercase tracking-wider text-purple-700">
          Premia Flagships
        </p>
        <p className="text-2xl font-bold text-purple-700 mt-1">{flagshipCount}</p>
      </Card>
      <Card className="p-4 border-border/80">
        <p className="text-xs font-semibold uppercase tracking-wider text-amber-700">
          Inactive Outlets
        </p>
        <p className="text-2xl font-bold text-amber-700 mt-1">{inactiveCount}</p>
      </Card>
    </div>
  );
};

ShowroomMetrics.propTypes = {
  totalCount: PropTypes.number.isRequired,
  activeCount: PropTypes.number.isRequired,
  flagshipCount: PropTypes.number.isRequired,
  inactiveCount: PropTypes.number.isRequired
};

export default ShowroomMetrics;
