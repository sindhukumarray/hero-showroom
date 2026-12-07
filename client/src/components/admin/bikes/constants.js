export const CATEGORIES = [
  'Commuter',
  'Sport',
  'Cruiser',
  'Tourer',
  'Adventure',
  'Scooter',
  'Electric'
];

export const FUEL_TYPES = ['Petrol', 'Electric', 'Hybrid'];
export const COOLING_TYPES = ['Air Cooled', 'Liquid Cooled', 'Air/Oil Cooled', 'Electric Motor', 'Other'];
export const BRAKE_TYPES = ['Disc', 'Drum'];
export const ABS_TYPES = ['Single Channel ABS', 'Dual Channel ABS', 'Combi Brake System (CBS)', 'None'];

export const slugify = (text) => {
  return text
    .toString()
    .toLowerCase()
    .trim()
    .replace(/[\s\W-]+/g, '-')
    .replace(/^-+|-+$/g, '');
};

export const formatPriceINR = (num) => {
  if (num === undefined || num === null || isNaN(num)) return '₹0';
  return '₹' + Number(num).toLocaleString('en-IN');
};
