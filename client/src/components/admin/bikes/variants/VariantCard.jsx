import React from 'react';
import { Edit2, Trash2 } from 'lucide-react';
import { formatPriceINR } from '../constants';

/**
 * Card representation of a single bike variant / trim.
 */
const VariantCard = ({
  variant,
  onToggleStatus,
  onEdit,
  onDelete
}) => {
  return (
    <div
      className={`p-3.5 rounded-lg border transition-all flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 ${
        variant.isActive
          ? 'bg-neutral-900/40 border-neutral-800 hover:border-neutral-700'
          : 'bg-neutral-900/20 border-neutral-800/40 opacity-70'
      }`}
    >
      <div className="space-y-1">
        <div className="flex items-center gap-2">
          <h4 className="text-sm font-bold text-white">{variant.name}</h4>
          <span
            className={`text-[10px] px-2 py-0.5 rounded font-semibold border ${
              variant.isActive
                ? 'bg-emerald-950/60 border-emerald-500/30 text-emerald-300'
                : 'bg-neutral-900 border-neutral-700 text-neutral-400'
            }`}
          >
            {variant.isActive ? 'Active' : 'Inactive'}
          </span>
        </div>

        <p className="text-xs font-mono text-neutral-500">
          slug: {variant.slug}
        </p>

        {/* Color Chips */}
        {Array.isArray(variant.colors) && variant.colors.length > 0 && (
          <div className="flex items-center gap-1.5 pt-1">
            <span className="text-[11px] text-neutral-400">Colors:</span>
            {variant.colors.map((c, i) => (
              <span
                key={i}
                className="w-3.5 h-3.5 rounded-full border border-neutral-700 shrink-0"
                style={{ backgroundColor: c.hexCode || '#000' }}
                title={c.name}
              />
            ))}
          </div>
        )}
      </div>

      <div className="flex items-center justify-between sm:justify-end gap-3 pt-2 sm:pt-0 border-t sm:border-t-0 border-neutral-800">
        <span className="text-sm font-bold text-emerald-400">
          {formatPriceINR(variant.exShowroomPrice)}
        </span>

        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={() => onToggleStatus && onToggleStatus(variant)}
            className={`text-xs px-2 py-1 rounded border transition-colors ${
              variant.isActive
                ? 'border-neutral-800 text-neutral-400 hover:text-amber-300'
                : 'border-emerald-800 text-emerald-300 hover:bg-emerald-950/40'
            }`}
            title={variant.isActive ? 'Deactivate Variant' : 'Activate Variant'}
          >
            {variant.isActive ? 'Deactivate' : 'Activate'}
          </button>

          <button
            type="button"
            onClick={() => onEdit && onEdit(variant)}
            className="p-1.5 rounded border border-neutral-800 hover:border-neutral-700 text-neutral-300 hover:text-white"
            title="Edit Variant"
          >
            <Edit2 className="w-3.5 h-3.5" />
          </button>

          <button
            type="button"
            onClick={() => onDelete && onDelete(variant)}
            className="p-1.5 rounded border border-neutral-800 hover:border-red-900/40 text-neutral-400 hover:text-red-400 hover:bg-red-950/20"
            title="Delete Variant"
          >
            <Trash2 className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </div>
  );
};

export default VariantCard;
