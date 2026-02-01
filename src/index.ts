/**
 * @landomo/core - Main Export
 *
 * Shared utilities and types for Landomo scraper ecosystem
 * These are OPTIONAL utilities - scrapers can use all, some, or none
 * Scrapers are free to implement their own solutions
 */

// Types
export * from './types';

// Core Service Client
export * from './core-client/api-client';

// Utilities
export * from './utils/change-detection';
export * from './utils/parsers';
