/**
 * Landomo Core Types - Property Definitions
 *
 * These types define both:
 * 1. Raw property data (portal-specific)
 * 2. Standardized property data (for Core Service/DB)
 */

/**
 * Standardized Property - Used by Core Service API
 * This is the target format that all scrapers should transform their data into
 */
export interface StandardProperty {
  // Basic info
  title: string;
  price: number;
  currency: string;
  property_type: string;        // apartment, house, villa, studio, land, etc.
  transaction_type: 'sale' | 'rent';
  source_url?: string;

  // Location (standardized)
  location: PropertyLocation;

  // Details (standardized for cross-country comparison)
  details: PropertyDetails;

  // Media
  images?: string[];
  videos?: string[];
  description?: string;
  description_language?: string;

  // Agent/Agency
  agent?: PropertyAgent;

  // Features (standardized array)
  features?: string[];

  // Amenities (structured booleans for filtering)
  amenities?: PropertyAmenities;

  // Energy rating
  energy_rating?: string;

  // Financial
  price_per_sqm?: number;
  hoa_fees?: number;
  property_tax?: number;

  // Country-specific fields (flexible JSONB)
  // Examples:
  // Czech: { disposition: "2+kk", disposition_type: "kk", vlastnictvi: "Osobní" }
  // UK: { reception_rooms: 2, property_style: "terraced", tenure: "freehold" }
  // USA: { lot_size_sqft: 5000, garage_spaces: 2, hoa_name: "..." }
  country_specific?: Record<string, any>;

  // Status
  status?: 'active' | 'removed' | 'sold' | 'rented';
}

export interface PropertyLocation {
  address?: string;
  city: string;
  region?: string;
  country: string;
  postal_code?: string;
  coordinates?: {
    lat: number;
    lon: number;
  };
  geohash?: string;
}

export interface PropertyDetails {
  bedrooms?: number;          // Normalized bedroom count
  bathrooms?: number;
  sqm?: number;              // Living area in square meters
  sqm_type?: string;         // living, total, land
  floor?: number;
  total_floors?: number;
  rooms?: number;            // Total rooms (standardized)
  year_built?: number;
}

export interface PropertyAgent {
  name: string;
  phone?: string;
  email?: string;
  agency?: string;
  agency_logo?: string;
}

export interface PropertyAmenities {
  has_parking?: boolean;
  has_garden?: boolean;
  has_balcony?: boolean;
  has_terrace?: boolean;
  has_pool?: boolean;
  has_elevator?: boolean;
  has_garage?: boolean;
  has_basement?: boolean;
  has_fireplace?: boolean;
  is_furnished?: boolean;
  is_new_construction?: boolean;
  is_luxury?: boolean;
}

/**
 * Raw Property - Portal-specific data structure
 * Each scraper defines its own RawProperty type based on portal structure
 */
export interface RawProperty {
  id: string;
  url: string;
  [key: string]: any;  // Flexible structure per portal
}

/**
 * Core Service Ingestion Payload
 * What scrapers send to the Core Service API
 */
export interface IngestionPayload {
  portal: string;              // e.g., "domain", "rightmove", "immobiliare"
  portal_id: string;           // Portal's listing ID
  country: string;             // e.g., "australia", "uk", "italy"
  data: StandardProperty;      // Standardized property data
  raw_data: any;              // Original portal response (preserved)
}

/**
 * Core Service Response
 */
export interface IngestionResponse {
  status: 'success' | 'error' | 'validation_error';
  property_id?: string;
  action?: 'created' | 'updated';
  changes?: string[];
  error?: string;
  errors?: any[];
}

/**
 * Listing Event - Change tracking
 */
export interface ListingEvent {
  listing_id: string;
  event_type: 'new' | 'updated' | 'removed' | 'reactivated';
  changed_fields?: string[];
  old_values?: Record<string, any>;
  new_values?: Record<string, any>;
  detected_at?: Date;
  scraper_run_id?: string;
}

/**
 * Scraper Configuration (optional structure)
 */
export interface ScraperConfig {
  portal: string;
  country: string;
  baseUrl: string;

  // Rate limiting
  requestDelay?: number;
  maxConcurrent?: number;

  // Scraping options
  useStealthBrowser?: boolean;
  needsProxy?: boolean;

  // Timeouts
  navigationTimeout?: number;
  detailTimeout?: number;

  // Cron settings
  recheckAfterDays?: number;
  recheckBatchSize?: number;
}
