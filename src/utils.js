// utils.js

// Base unit conversion factors/formulas to a standard unit.
// For Length: base is Meter (m)
// For Weight: base is Gram (g)
// For Area: base is Square Meter (㎡)
// For Data: base is Byte (B)

export const categories = {
  length: {
    name: 'Length',
    units: {
      mm: { name: 'Millimeter (mm)', toBase: (v) => v / 1000, fromBase: (v) => v * 1000 },
      cm: { name: 'Centimeter (cm)', toBase: (v) => v / 100, fromBase: (v) => v * 100 },
      m: { name: 'Meter (m)', toBase: (v) => v, fromBase: (v) => v },
      km: { name: 'Kilometer (km)', toBase: (v) => v * 1000, fromBase: (v) => v / 1000 },
      inch: { name: 'Inch (in)', toBase: (v) => v * 0.0254, fromBase: (v) => v / 0.0254 },
      ft: { name: 'Foot (ft)', toBase: (v) => v * 0.3048, fromBase: (v) => v / 0.3048 },
      yard: { name: 'Yard (yd)', toBase: (v) => v * 0.9144, fromBase: (v) => v / 0.9144 },
      mile: { name: 'Mile (mi)', toBase: (v) => v * 1609.344, fromBase: (v) => v / 1609.344 },
    },
    defaultFrom: 'cm',
    defaultTo: 'inch'
  },
  weight: {
    name: 'Weight',
    units: {
      mg: { name: 'Milligram (mg)', toBase: (v) => v / 1000, fromBase: (v) => v * 1000 },
      g: { name: 'Gram (g)', toBase: (v) => v, fromBase: (v) => v },
      kg: { name: 'Kilogram (kg)', toBase: (v) => v * 1000, fromBase: (v) => v / 1000 },
      ton: { name: 'Ton (t)', toBase: (v) => v * 1000000, fromBase: (v) => v / 1000000 },
      oz: { name: 'Ounce (oz)', toBase: (v) => v * 28.34952, fromBase: (v) => v / 28.34952 },
      lb: { name: 'Pound (lb)', toBase: (v) => v * 453.59237, fromBase: (v) => v / 453.59237 },
    },
    defaultFrom: 'kg',
    defaultTo: 'lb'
  },
  temperature: {
    name: 'Temperature',
    // Base is Celsius
    units: {
      c: { name: 'Celsius (℃)', toBase: (v) => v, fromBase: (v) => v },
      f: { name: 'Fahrenheit (℉)', toBase: (v) => (v - 32) * 5/9, fromBase: (v) => (v * 9/5) + 32 },
      k: { name: 'Kelvin (K)', toBase: (v) => v - 273.15, fromBase: (v) => v + 273.15 },
    },
    defaultFrom: 'c',
    defaultTo: 'f'
  },
  area: {
    name: 'Area',
    // Base is Square Meter
    units: {
      sqm: { name: 'Square Meter (㎡)', toBase: (v) => v, fromBase: (v) => v },
      ha: { name: 'Hectare (ha)', toBase: (v) => v * 10000, fromBase: (v) => v / 10000 },
      py: { name: '평 (py)', toBase: (v) => v * 3.305785, fromBase: (v) => v / 3.305785 },
      ac: { name: 'Acre (ac)', toBase: (v) => v * 4046.8564, fromBase: (v) => v / 4046.8564 },
    },
    defaultFrom: 'sqm',
    defaultTo: 'py'
  },
  data: {
    name: 'Data',
    // Base is Byte
    units: {
      b: { name: 'Byte (B)', toBase: (v) => v, fromBase: (v) => v },
      kb: { name: 'Kilobyte (KB)', toBase: (v) => v * 1024, fromBase: (v) => v / 1024 },
      mb: { name: 'Megabyte (MB)', toBase: (v) => v * Math.pow(1024, 2), fromBase: (v) => v / Math.pow(1024, 2) },
      gb: { name: 'Gigabyte (GB)', toBase: (v) => v * Math.pow(1024, 3), fromBase: (v) => v / Math.pow(1024, 3) },
      tb: { name: 'Terabyte (TB)', toBase: (v) => v * Math.pow(1024, 4), fromBase: (v) => v / Math.pow(1024, 4) },
    },
    defaultFrom: 'mb',
    defaultTo: 'gb'
  }
};

export function convert(value, fromUnit, toUnit, categoryId) {
  if (value === '' || value === '-' || isNaN(value)) return value;
  const numValue = parseFloat(value);
  const category = categories[categoryId];
  
  if (fromUnit === toUnit) return numValue;
  
  // Convert to base, then to target
  const baseValue = category.units[fromUnit].toBase(numValue);
  const targetValue = category.units[toUnit].fromBase(baseValue);
  
  // Format to avoid long decimals but keep precision
  // Up to 6 decimal places stripped of trailing zeros
  const factor = Math.pow(10, 6);
  return Math.round(targetValue * factor) / factor;
}
