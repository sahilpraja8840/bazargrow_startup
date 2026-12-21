import { ContactEnquiryPayload, ContactEnquiryResponse } from '../types';

/**
 * Future backend integration boundary (Python FastAPI + PostgreSQL).
 *
 * When the FastAPI backend is deployed, configure VITE_API_BASE_URL in .env
 * (for example: https://api.bazaargrow.com/api/v1) and replace the demo handler
 * below with a POST request to `${API_BASE_URL}/enquiries`.
 */
export const API_CONFIG = {
  baseUrl: import.meta.env.VITE_API_BASE_URL ?? '',
  endpoints: {
    services: '/services',
    packages: '/packages',
    portfolio: '/portfolio',
    enquiries: '/enquiries',
  },
  isBackendConnected: Boolean(import.meta.env.VITE_API_BASE_URL),
};

export async function submitEnquiryDemo(
  payload: ContactEnquiryPayload
): Promise<ContactEnquiryResponse> {
  // Short client-side delay to demonstrate realistic form submission state
  await new Promise((resolve) => setTimeout(resolve, 450));

  const referenceId = `BG-DEMO-${String(Date.now()).slice(-6)}`;

  return {
    mode: 'demo',
    referenceId,
    message:
      'Frontend validation passed. This is a demonstration confirmation — no enquiry has been stored or transmitted until the backend API is connected.',
    payload,
  };
}
