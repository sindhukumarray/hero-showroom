import React from 'react';
import PropTypes from 'prop-types';
import {
  Building2,
  Edit2,
  Trash2,
  CheckCircle,
  XCircle,
  Phone,
  Clock,
  Sparkles,
  MapPin,
  Layers
} from 'lucide-react';
import Card from '../../Card';
import Badge from '../../Badge';

/**
 * Single showroom card in the admin catalogue directory.
 */
const AdminShowroomCard = ({ showroom, onToggleStatus, onEdit, onDelete }) => {
  return (
    <Card
      className={`p-5 transition-all relative border flex flex-col justify-between ${
        showroom.isActive
          ? 'border-border/80 hover:border-border hover:shadow-card-hover'
          : 'border-border/60 opacity-75'
      }`}
    >
      <div>
        {/* Header */}
        <div className="flex items-start justify-between gap-2">
          <div className="flex items-center space-x-2.5">
            <span
              className={`p-2 rounded-lg border ${
                showroom.showroomType === 'Premia Flagship'
                  ? 'bg-purple-50 border-purple-200 text-purple-700'
                  : showroom.isActive
                  ? 'bg-rose-50 border-rose-200 text-brand-red'
                  : 'bg-surface-800 border-border text-muted-foreground'
              }`}
            >
              <Building2 className="w-4 h-4" />
            </span>
            <div>
              <h3 className="font-semibold text-surface-50 text-base leading-snug">
                {showroom.name}
              </h3>
              {showroom.dealerName && (
                <p className="text-xs text-muted-foreground font-medium">
                  Dealer: {showroom.dealerName}
                </p>
              )}
            </div>
          </div>

          <div className="flex flex-col items-end gap-1">
            <Badge variant={showroom.isActive ? 'success' : 'default'} size="sm">
              {showroom.isActive ? 'Active' : 'Inactive'}
            </Badge>
            <span
              className={`text-[10px] font-semibold uppercase tracking-wider px-2 py-0.5 rounded border ${
                showroom.showroomType === 'Premia Flagship'
                  ? 'bg-purple-950/50 border-purple-500/30 text-purple-300'
                  : showroom.showroomType === 'Experience Center'
                  ? 'bg-cyan-950/50 border-cyan-500/30 text-cyan-300'
                  : 'bg-neutral-800 border-neutral-700 text-neutral-300'
              }`}
            >
              {showroom.showroomType}
            </span>
          </div>
        </div>

        {/* Brand & City pills */}
        <div className="mt-3 flex items-center gap-2 flex-wrap">
          <span className="text-xs px-2 py-0.5 rounded bg-surface-500 border border-border text-surface-200 flex items-center gap-1">
            <Layers className="w-3 h-3 text-brand-red" />
            <span>{showroom.brand?.name || 'Brand'}</span>
          </span>
          <span className="text-xs px-2 py-0.5 rounded bg-surface-500 border border-border text-surface-200 flex items-center gap-1">
            <MapPin className="w-3 h-3 text-emerald-600" />
            <span>
              {showroom.city?.name || 'City'}, {showroom.city?.state || ''}
            </span>
          </span>
          {showroom.isVerified && (
            <span className="text-[10px] px-1.5 py-0.5 rounded bg-emerald-950/40 border border-emerald-500/30 text-emerald-300 flex items-center gap-0.5">
              <Sparkles className="w-2.5 h-2.5" /> Verified
            </span>
          )}
        </div>

        {/* Details list */}
        <div className="mt-4 pt-3 border-t border-neutral-800/60 space-y-1.5 text-xs text-neutral-400">
          <p className="line-clamp-2 text-neutral-300" title={showroom.address?.fullAddress}>
            {showroom.address?.fullAddress}
          </p>
          <div className="flex items-center justify-between text-neutral-400 pt-1">
            <span className="flex items-center gap-1 text-neutral-300">
              <Phone className="w-3 h-3 text-neutral-500" /> {showroom.contact?.phone}
            </span>
            {showroom.openingHours?.displayText && (
              <span className="flex items-center gap-1 text-neutral-400 text-[11px]">
                <Clock className="w-3 h-3 text-neutral-500" /> {showroom.openingHours.displayText}
              </span>
            )}
          </div>
        </div>
      </div>

      {/* Actions Footer */}
      <div className="mt-5 pt-3 border-t border-neutral-800/70 flex items-center justify-between gap-2">
        <button
          type="button"
          onClick={() => onToggleStatus(showroom)}
          className={`text-xs font-medium px-2.5 py-1.5 rounded-lg border transition-colors flex items-center space-x-1.5 ${
            showroom.isActive
              ? 'border-neutral-800 hover:border-amber-500/40 hover:bg-amber-950/20 text-neutral-400 hover:text-amber-300'
              : 'border-emerald-800/40 bg-emerald-950/30 text-emerald-300 hover:bg-emerald-900/40'
          }`}
          title={showroom.isActive ? 'Deactivate showroom' : 'Activate showroom'}
        >
          {showroom.isActive ? (
            <>
              <XCircle className="w-3.5 h-3.5" />
              <span>Deactivate</span>
            </>
          ) : (
            <>
              <CheckCircle className="w-3.5 h-3.5" />
              <span>Activate</span>
            </>
          )}
        </button>

        <div className="flex items-center space-x-1">
          <button
            type="button"
            onClick={() => onEdit(showroom)}
            className="p-1.5 rounded-lg hover:bg-neutral-800 text-neutral-400 hover:text-white transition-colors"
            title="Edit Showroom"
            aria-label="Edit showroom"
          >
            <Edit2 className="w-4 h-4" />
          </button>
          <button
            type="button"
            onClick={() => onDelete(showroom)}
            className="p-1.5 rounded-lg hover:bg-rose-950/30 text-neutral-400 hover:text-rose-400 transition-colors"
            title="Delete / Safe Deactivate"
            aria-label="Delete or safe deactivate showroom"
          >
            <Trash2 className="w-4 h-4" />
          </button>
        </div>
      </div>
    </Card>
  );
};

AdminShowroomCard.propTypes = {
  showroom: PropTypes.shape({
    _id: PropTypes.string.isRequired,
    name: PropTypes.string.isRequired,
    showroomType: PropTypes.string,
    dealerName: PropTypes.string,
    brand: PropTypes.shape({
      name: PropTypes.string
    }),
    city: PropTypes.shape({
      name: PropTypes.string,
      state: PropTypes.string
    }),
    address: PropTypes.shape({
      fullAddress: PropTypes.string
    }),
    contact: PropTypes.shape({
      phone: PropTypes.string
    }),
    openingHours: PropTypes.shape({
      displayText: PropTypes.string
    }),
    isActive: PropTypes.bool,
    isVerified: PropTypes.bool
  }).isRequired,
  onToggleStatus: PropTypes.func.isRequired,
  onEdit: PropTypes.func.isRequired,
  onDelete: PropTypes.func.isRequired
};

export default AdminShowroomCard;
