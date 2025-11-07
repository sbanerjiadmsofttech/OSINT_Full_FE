/**
 * API Endpoints Configuration
 * Centralized configuration for all API endpoints used in the application
 */

// Base API URLs from environment variables
const AUTH_API = process.env.AUTH_API || "http://localhost:4000";
const DATA_API = process.env.DATA_API || "";

export const DATA_ENDPOINTS = {
  // Dashboard
  FETCH_DASHBOARD: `${DATA_API}/fetchDashboard`,
  FETCH_RECOMMENDATION: `${DATA_API}/getSecurityRecommendations`,
  UPDATE_RECOMMENDATION_STATUS: `${DATA_API}/updateSecurityRecommendations`,
} as const;

/**
 * Type definitions for API endpoints
 */
export type DataEndpoint = (typeof DATA_ENDPOINTS)[keyof typeof DATA_ENDPOINTS];
