import { apiRequest } from './apiClient.js';

/**
 * Authenticate an existing aspirant via password or OTP code.
 * POST /api/auth/login
 */
export function loginUser(payload, options) {
  return apiRequest('/auth/login', {
    method: 'POST',
    body: payload,
    ...options,
  });
}

/**
 * Register a new MasterTest student account.
 * POST /api/auth/signup
 */
export function signupUser(payload, options) {
  return apiRequest('/auth/signup', {
    method: 'POST',
    body: payload,
    ...options,
  });
}

/**
 * Request a 6-digit login or verification OTP via phone or email.
 * POST /api/auth/send-otp
 */
export function requestOtp(payload, options) {
  return apiRequest('/auth/send-otp', {
    method: 'POST',
    body: payload,
    ...options,
  });
}
