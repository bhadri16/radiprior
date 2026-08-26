/**
 * RADIPRIOR // INTELLIGENCE COMMAND - Central API & Asset Configuration
 * Dynamically resolves API endpoints and static media URLs based on VITE_API_URL environment variable.
 */

// Production API Base URL set via environment variable (e.g., https://YOUR-BACKEND.onrender.com)
export const API_BASE_URL = import.meta.env.VITE_API_URL
  ? import.meta.env.VITE_API_URL.replace(/\/$/, '')
  : '';

/**
 * Returns full API URL for a given endpoint.
 * @param {string} endpoint - e.g. '/api/studies' or '/health'
 */
export const getApiUrl = (endpoint) => {
  const path = endpoint.startsWith('/') ? endpoint : `/${endpoint}`;
  return API_BASE_URL ? `${API_BASE_URL}${path}` : path;
};

/**
 * Returns full URL for static image or heatmap assets.
 * @param {string} relativePath - e.g. 'static/images/study_1001.png'
 */
export const getAssetUrl = (relativePath) => {
  if (!relativePath) return '';
  if (relativePath.startsWith('http://') || relativePath.startsWith('https://')) {
    return relativePath;
  }
  const cleanPath = relativePath.startsWith('/') ? relativePath : `/${relativePath}`;
  return API_BASE_URL ? `${API_BASE_URL}${cleanPath}` : cleanPath;
};
