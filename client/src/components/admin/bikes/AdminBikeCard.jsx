import React from 'react';
import {
  Bike as BikeIcon,
  Edit2,
  Trash2,
  CheckCircle,
  XCircle,
  Layers,
  Sparkles,
  Gauge,
  Fuel
} from 'lucide-react';
import Card from '../../Card';
import Badge from '../../Badge';
import { formatPriceINR } from './constants';

/**
 * Administrative card representation of a motorcycle model.
 */
const AdminBikeCard = ({
  bike,
  onOpenVariantManagement,
  onToggleStatus,
  onEdit,
  onDelete
}) => {
  return (
    <Card className="p-4 flex flex-col justify-between hover:border-surface-200 transition-all group">
      <div>
        {/* Bike Image & Badges */}
        <div className="relative w-full h-40 bg-surface-800 rounded-lg overflow-hidden border border-border/80 mb-4 flex items-center justify-center">
          {bike.images?.heroImage ? (
            <img
              src={bike.images.heroImage}
              alt={bike.name}
              className="w-full h-full object-cover"
              loading="lazy"
            />
          ) : (
            <div className="flex flex-col items-center justify-center text-muted-foreground gap-1">
              <BikeIcon className="w-10 h-10 stroke-1" />
              <span className="text-[11px]">No Image Provided</span>
            </div>
          )}

          <div className="absolute top-2 right-2 flex items-center gap-1.5">
            {bike.isFeatured && (
              <span className="px-2 py-0.5 rounded-full text-[10px] font-semibold bg-amber-500/90 text-neutral-950 shadow-xs flex items-center gap-1">
                <Sparkles className="w-2.5 h-2.5 fill-current" /> Featured
              </span>
            )}
            <span
              className={`px-2 py-0.5 rounded-full text-[10px] font-semibold border ${
                bike.isActive
                  ? 'bg-emerald-50 border-emerald-200 text-emerald-700'
                  : 'bg-surface-800 border-border text-muted-foreground'
              }`}
            >
              {bike.isActive ? 'Active' : 'Inactive'}
            </span>
          </div>

          <div className="absolute bottom-2 left-2">
            <span className="px-2 py-0.5 rounded text-[10px] font-semibold bg-white/90 backdrop-blur-sm border border-border text-surface-50">
              {bike.category}
            </span>
          </div>
        </div>

        {/* Bike Model Details */}
        <div className="space-y-1">
          <div className="flex items-baseline justify-between gap-2">
            <h2 className="text-base font-bold text-surface-50 group-hover:text-brand-red transition-colors line-clamp-1">
              {bike.name}
            </h2>
            <span className="text-xs font-semibold text-muted-foreground shrink-0">
              {bike.brand?.name || 'Hero'}
            </span>
          </div>

          <p className="text-xs text-neutral-500 font-mono">
            /{bike.slug}
          </p>

          {bike.tagline && (
            <p className="text-xs text-neutral-400 italic line-clamp-1 pt-0.5">
              &quot;{bike.tagline}&quot;
            </p>
          )}
        </div>

        {/* Specifications Bar */}
        <div className="mt-3.5 pt-3 border-t border-neutral-800/80 grid grid-cols-2 gap-2 text-xs text-neutral-400">
          <div className="flex items-center gap-1.5">
            <Gauge className="w-3.5 h-3.5 text-neutral-500" />
            <span>{bike.engine?.displacementCc ? `${bike.engine.displacementCc} cc` : 'N/A'}</span>
          </div>
          <div className="flex items-center gap-1.5">
            <Fuel className="w-3.5 h-3.5 text-neutral-500" />
            <span>{bike.fuelType || 'Petrol'}</span>
          </div>
        </div>

        {/* Price Range */}
        <div className="mt-3 p-2.5 rounded-lg bg-surface-500 border border-border flex items-center justify-between">
          <span className="text-[11px] uppercase tracking-wider text-muted-foreground font-medium">Ex-Showroom</span>
          <span className="text-xs font-bold text-emerald-700">
            {formatPriceINR(bike.priceRange?.minPrice)} - {formatPriceINR(bike.priceRange?.maxPrice)}
          </span>
        </div>
      </div>

      {/* Actions & Variants Footer */}
      <div className="mt-4 pt-3.5 border-t border-border flex flex-col gap-2.5">
        {/* Manage Variants Button */}
        <button
          type="button"
          onClick={() => onOpenVariantManagement && onOpenVariantManagement(bike)}
          className="w-full py-1.5 px-3 rounded-lg bg-surface-500 hover:bg-surface-600 border border-border text-xs font-semibold text-surface-100 transition-colors flex items-center justify-between"
        >
          <span className="flex items-center gap-1.5">
            <Layers className="w-3.5 h-3.5 text-purple-600" />
            <span>Manage Variants</span>
          </span>
          <Badge variant="purple" size="sm" className="text-[10px]">
            {bike.variantCount || 0} Trims
          </Badge>
        </button>

        {/* Status Toggle & Edit/Delete Buttons */}
        <div className="flex items-center justify-between gap-2">
          <button
            type="button"
            onClick={() => onToggleStatus && onToggleStatus(bike)}
            className={`text-xs font-medium px-2.5 py-1.5 rounded-lg border transition-colors flex items-center gap-1.5 ${
              bike.isActive
                ? 'border-border hover:border-amber-500/40 hover:bg-amber-50 text-surface-200 hover:text-amber-700'
                : 'border-emerald-500/40 bg-emerald-50 text-emerald-700 hover:bg-emerald-100'
            }`}
          >
            {bike.isActive ? (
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

          <div className="flex items-center gap-1">
            <button
              type="button"
              onClick={() => onEdit && onEdit(bike)}
              aria-label="Edit bike model"
              className="p-1.5 rounded-lg border border-border hover:border-surface-200 bg-white text-surface-200 hover:text-surface-50 transition-colors shadow-sm"
              title="Edit Bike"
            >
              <Edit2 className="w-3.5 h-3.5" />
            </button>
            <button
              type="button"
              onClick={() => onDelete && onDelete(bike)}
              aria-label="Delete or deactivate bike model"
              className="p-1.5 rounded-lg border border-border hover:border-red-400 bg-white text-muted-foreground hover:text-red-600 hover:bg-red-50 transition-colors shadow-sm"
              title="Delete or Safe-Deactivate"
            >
              <Trash2 className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </div>
    </Card>
  );
};

export default AdminBikeCard;
