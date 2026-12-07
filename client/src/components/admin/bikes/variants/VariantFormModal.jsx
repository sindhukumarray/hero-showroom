import React from 'react';
import { Palette, Plus, X } from 'lucide-react';
import Card from '../../../Card';
import Button from '../../../Button';
import { slugify } from '../constants';

/**
 * Form component for adding or editing a motorcycle variant trim.
 */
const VariantFormModal = ({
  editingVariant,
  variantFormData,
  setVariantFormData,
  variantFormErrors = {},
  isSubmittingVariant = false,
  onClose,
  onAddColorRow,
  onRemoveColorRow,
  onColorChange,
  onSubmit
}) => {
  return (
    <Card className="p-4 bg-surface-500 border-border">
      <div className="flex items-center justify-between pb-3 border-b border-border mb-3">
        <h3 className="text-sm font-bold text-surface-50 flex items-center gap-2">
          <Palette className="w-4 h-4 text-brand-red" />
          <span>{editingVariant ? `Edit Variant: ${editingVariant.name}` : 'New Variant Trim'}</span>
        </h3>
        <button
          type="button"
          onClick={onClose}
          className="text-xs text-muted-foreground hover:text-surface-50"
        >
          Back to List
        </button>
      </div>

      <form onSubmit={onSubmit} className="space-y-4">
        {variantFormErrors.general && (
          <div className="p-3 rounded-lg bg-red-50 border border-red-200 text-red-600 text-xs">
            {variantFormErrors.general}
          </div>
        )}

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          {/* Variant Name */}
          <div className="sm:col-span-2">
            <label className="block text-xs font-medium text-surface-200 mb-1">
              Variant Name *
            </label>
            <input
              type="text"
              required
              placeholder="e.g. Self Start Drum Alloy Wheel BS6"
              value={variantFormData.name}
              onChange={(e) => {
                const val = e.target.value;
                setVariantFormData((prev) => ({
                  ...prev,
                  name: val,
                  slug: !editingVariant ? slugify(val) : prev.slug
                }));
              }}
              className="w-full px-3 py-2 bg-white border border-border rounded-lg text-sm text-surface-50 focus:outline-none focus:border-brand-red focus:ring-1 focus:ring-brand-red"
            />
            {variantFormErrors.name && (
              <p className="text-[11px] text-red-500 mt-1">{variantFormErrors.name}</p>
            )}
          </div>

          {/* Ex-Showroom Price */}
          <div>
            <label className="block text-xs font-medium text-surface-200 mb-1">
              Ex-Showroom Price (₹) *
            </label>
            <input
              type="number"
              required
              min="0"
              placeholder="e.g. 78000"
              value={variantFormData.exShowroomPrice}
              onChange={(e) => setVariantFormData({ ...variantFormData, exShowroomPrice: e.target.value })}
              className="w-full px-3 py-2 bg-white border border-border rounded-lg text-sm text-surface-50 focus:outline-none focus:border-brand-red focus:ring-1 focus:ring-brand-red"
            />
            {variantFormErrors.exShowroomPrice && (
              <p className="text-[11px] text-red-500 mt-1">{variantFormErrors.exShowroomPrice}</p>
            )}
          </div>
        </div>

        {/* Slug */}
        <div>
          <label className="block text-xs font-medium text-surface-200 mb-1">
            Variant Slug *
          </label>
          <input
            type="text"
            required
            placeholder="e.g. self-start-drum-alloy"
            value={variantFormData.slug}
            onChange={(e) => setVariantFormData({ ...variantFormData, slug: e.target.value })}
            className="w-full px-3 py-2 bg-white border border-border rounded-lg text-sm text-surface-50 font-mono focus:outline-none focus:border-brand-red focus:ring-1 focus:ring-brand-red"
          />
          {variantFormErrors.slug && (
            <p className="text-[11px] text-red-500 mt-1">{variantFormErrors.slug}</p>
          )}
        </div>

        {/* Colorways Dynamic Editor */}
        <div>
          <div className="flex items-center justify-between mb-2">
            <label className="text-xs font-medium text-surface-200">
              Colorways & Hex Codes
            </label>
            <button
              type="button"
              onClick={onAddColorRow}
              className="text-[11px] text-brand-red hover:underline flex items-center gap-1 font-semibold"
            >
              <Plus className="w-3 h-3" /> Add Color
            </button>
          </div>

          <div className="space-y-2">
            {variantFormData.colors.map((color, idx) => (
              <div key={idx} className="flex items-center gap-2">
                <input
                  type="color"
                  value={color.hexCode || '#000000'}
                  onChange={(e) => onColorChange(idx, 'hexCode', e.target.value)}
                  className="w-9 h-8 rounded bg-white border border-border cursor-pointer p-0.5 shrink-0"
                  title="Choose Color Hex"
                />
                <input
                  type="text"
                  placeholder="Color Name (e.g. Canvas Black)"
                  value={color.name}
                  onChange={(e) => onColorChange(idx, 'name', e.target.value)}
                  className="flex-1 px-3 py-1.5 bg-white border border-border rounded-lg text-xs text-surface-50 focus:outline-none focus:border-brand-red focus:ring-1 focus:ring-brand-red"
                />
                <input
                  type="url"
                  placeholder="Image URL (optional)"
                  value={color.image}
                  onChange={(e) => onColorChange(idx, 'image', e.target.value)}
                  className="flex-1 px-3 py-1.5 bg-white border border-border rounded-lg text-xs text-surface-50 focus:outline-none focus:border-brand-red focus:ring-1 focus:ring-brand-red hidden sm:block"
                />
                {variantFormData.colors.length > 1 && (
                  <button
                    type="button"
                    onClick={() => onRemoveColorRow(idx)}
                    className="p-1.5 text-muted-foreground hover:text-red-500"
                    title="Remove Color"
                  >
                    <X className="w-3.5 h-3.5" />
                  </button>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Key Specifications */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 p-3 rounded-lg bg-surface-500 border border-border">
          <div>
            <label className="block text-[11px] font-medium text-muted-foreground mb-1">
              Kerb Weight (kg)
            </label>
            <input
              type="number"
              min="0"
              placeholder="e.g. 112"
              value={variantFormData.kerbWeightKg}
              onChange={(e) => setVariantFormData({ ...variantFormData, kerbWeightKg: e.target.value })}
              className="w-full px-2.5 py-1.5 bg-white border border-border rounded text-xs text-surface-50 focus:outline-none focus:border-brand-red"
            />
          </div>
          <div>
            <label className="block text-[11px] font-medium text-muted-foreground mb-1">
              Fuel Tank (L)
            </label>
            <input
              type="number"
              min="0"
              placeholder="e.g. 9.8"
              value={variantFormData.fuelCapacityLitres}
              onChange={(e) => setVariantFormData({ ...variantFormData, fuelCapacityLitres: e.target.value })}
              className="w-full px-2.5 py-1.5 bg-white border border-border rounded text-xs text-surface-50 focus:outline-none focus:border-brand-red"
            />
          </div>
          <div>
            <label className="block text-[11px] font-medium text-muted-foreground mb-1">
              Seat Height (mm)
            </label>
            <input
              type="number"
              min="0"
              placeholder="e.g. 785"
              value={variantFormData.seatHeightMm}
              onChange={(e) => setVariantFormData({ ...variantFormData, seatHeightMm: e.target.value })}
              className="w-full px-2.5 py-1.5 bg-white border border-border rounded text-xs text-surface-50 focus:outline-none focus:border-brand-red"
            />
          </div>
          <div>
            <label className="block text-[11px] font-medium text-muted-foreground mb-1">
              Ground Clear. (mm)
            </label>
            <input
              type="number"
              min="0"
              placeholder="e.g. 165"
              value={variantFormData.groundClearanceMm}
              onChange={(e) => setVariantFormData({ ...variantFormData, groundClearanceMm: e.target.value })}
              className="w-full px-2.5 py-1.5 bg-white border border-border rounded text-xs text-surface-50 focus:outline-none focus:border-brand-red"
            />
          </div>
        </div>

        {/* Key Features & Status */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 items-center">
          <div className="sm:col-span-2">
            <label className="block text-xs font-medium text-surface-200 mb-1">
              Key Highlights (comma-separated)
            </label>
            <input
              type="text"
              placeholder="e.g. i3S Technology, LED Headlamp, Digital Meter"
              value={variantFormData.keyFeaturesText}
              onChange={(e) => setVariantFormData({ ...variantFormData, keyFeaturesText: e.target.value })}
              className="w-full px-3 py-1.5 bg-white border border-border rounded-lg text-xs text-surface-50 focus:outline-none focus:border-brand-red focus:ring-1 focus:ring-brand-red"
            />
          </div>

          <div className="pt-4">
            <label className="flex items-center gap-2 cursor-pointer text-xs font-medium text-surface-100">
              <input
                type="checkbox"
                checked={variantFormData.isActive}
                onChange={(e) => setVariantFormData({ ...variantFormData, isActive: e.target.checked })}
                className="w-4 h-4 rounded border-border text-brand-red focus:ring-brand-red focus:ring-offset-white"
              />
              <span>Active Variant</span>
            </label>
          </div>
        </div>

        {/* Buttons */}
        <div className="pt-3 border-t border-border flex items-center justify-end gap-2">
          <Button
            type="button"
            variant="outline"
            size="sm"
            onClick={onClose}
            disabled={isSubmittingVariant}
          >
            Cancel
          </Button>
          <Button
            type="submit"
            variant="primary"
            size="sm"
            disabled={isSubmittingVariant}
          >
            {isSubmittingVariant ? 'Saving Trim...' : editingVariant ? 'Update Variant' : 'Create Variant'}
          </Button>
        </div>
      </form>
    </Card>
  );
};

export default VariantFormModal;
