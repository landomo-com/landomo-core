/**
 * Common Parsing Utilities
 * Helper functions for parsing data from various portals
 */

/**
 * Parse price from various string formats
 */
export function parsePrice(priceText: string): number | undefined {
  if (!priceText) return undefined;

  // Remove common currency symbols and separators
  const cleaned = priceText
    .replace(/[€$£¥₹฿₽₪₩₱₦₵₡₢₣₤₥₧₨₫₭₮₯₰₱₲₳₴₵]/g, '')
    .replace(/[,\s]/g, '')
    .replace(/\.(?=\d{3})/g, '') // Remove thousand separators (.)
    .trim();

  const match = cleaned.match(/[\d.]+/);
  if (!match) return undefined;

  const number = parseFloat(match[0]);
  return isNaN(number) ? undefined : number;
}

/**
 * Parse price in CZK format (Czech)
 */
export function parsePriceCZK(priceText: string): number | undefined {
  if (!priceText) return undefined;
  // Czech format: "5 500 000 Kč" or "5.500.000 Kč"
  const cleaned = priceText
    .replace(/Kč/g, '')
    .replace(/\s/g, '')
    .replace(/\./g, '') // Dots are thousand separators in CZ
    .trim();
  const number = parseInt(cleaned, 10);
  return isNaN(number) ? undefined : number;
}

/**
 * Parse price in EUR format
 */
export function parsePriceEUR(priceText: string): number | undefined {
  if (!priceText) return undefined;
  // EUR format: "1,500,000€" or "1.500.000€" or "€1,500,000"
  const cleaned = priceText
    .replace(/[€\s]/g, '')
    .replace(/,/g, '')
    .replace(/\.(?=\d{3})/g, '') // Remove thousand separators
    .trim();
  const number = parseFloat(cleaned);
  return isNaN(number) ? undefined : number;
}

/**
 * Parse area/size in sqm
 */
export function parseArea(areaText: string): number | undefined {
  if (!areaText) return undefined;

  const cleaned = areaText
    .replace(/m²|m2|sqm|sq\s*m/gi, '')
    .replace(/,/g, '.')
    .trim();

  const match = cleaned.match(/[\d.]+/);
  if (!match) return undefined;

  const number = parseFloat(match[0]);
  return isNaN(number) ? undefined : number;
}

/**
 * Parse number of bedrooms/bathrooms/rooms
 */
export function parseRoomCount(text: string): number | undefined {
  if (!text) return undefined;

  const match = text.match(/\d+/);
  if (!match) return undefined;

  const number = parseInt(match[0], 10);
  return isNaN(number) ? undefined : number;
}

/**
 * Normalize property type to standard values
 */
export function normalizePropertyType(type: string): string {
  if (!type) return 'other';

  const normalized = type.toLowerCase().trim();

  const mapping: Record<string, string> = {
    // Apartment
    'apartment': 'apartment',
    'flat': 'apartment',
    'unit': 'apartment',
    'byt': 'apartment',           // Czech
    'wohnung': 'apartment',       // German
    'appartamento': 'apartment',  // Italian
    'apartamento': 'apartment',   // Spanish/Portuguese

    // House
    'house': 'house',
    'home': 'house',
    'dum': 'house',              // Czech
    'haus': 'house',             // German
    'casa': 'house',             // Italian/Spanish
    'maison': 'house',           // French

    // Villa
    'villa': 'villa',

    // Townhouse
    'townhouse': 'townhouse',
    'town house': 'townhouse',
    'terraced': 'townhouse',

    // Studio
    'studio': 'studio',

    // Land
    'land': 'land',
    'plot': 'land',
    'terrain': 'land',

    // Commercial
    'commercial': 'commercial',
    'office': 'commercial',
    'retail': 'commercial',
    'warehouse': 'commercial'
  };

  return mapping[normalized] || 'other';
}

/**
 * Extract currency from country
 */
export function getCurrency(country: string): string {
  const currencyMap: Record<string, string> = {
    'australia': 'AUD',
    'newzealand': 'NZD',
    'usa': 'USD',
    'united_states': 'USD',
    'uk': 'GBP',
    'united_kingdom': 'GBP',
    'czechia': 'CZK',
    'czech': 'CZK',
    'czech_republic': 'CZK',
    'germany': 'EUR',
    'france': 'EUR',
    'italy': 'EUR',
    'spain': 'EUR',
    'portugal': 'EUR',
    'netherlands': 'EUR',
    'belgium': 'EUR',
    'austria': 'EUR',
    'poland': 'PLN',
    'sweden': 'SEK',
    'norway': 'NOK',
    'denmark': 'DKK',
    'switzerland': 'CHF',
    'canada': 'CAD',
    'japan': 'JPY',
    'china': 'CNY',
    'india': 'INR',
    'brazil': 'BRL',
    'mexico': 'MXN',
    'argentina': 'ARS',
    'chile': 'CLP',
    'thailand': 'THB',
    'vietnam': 'VND',
    'singapore': 'SGD',
    'malaysia': 'MYR',
    'philippines': 'PHP',
    'indonesia': 'IDR',
    'turkey': 'TRY',
    'uae': 'AED',
    'saudi_arabia': 'SAR',
    'south_africa': 'ZAR',
    'egypt': 'EGP'
  };

  const key = country.toLowerCase().replace(/\s+/g, '_');
  return currencyMap[key] || 'USD';
}

/**
 * Random delay (for rate limiting)
 */
export function randomDelay(min: number, max: number): Promise<void> {
  const delay = Math.floor(Math.random() * (max - min + 1)) + min;
  return new Promise(resolve => setTimeout(resolve, delay));
}

/**
 * Sleep for specified milliseconds
 */
export function sleep(ms: number): Promise<void> {
  return new Promise(resolve => setTimeout(resolve, ms));
}
