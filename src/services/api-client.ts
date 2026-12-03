import axios from 'axios';

/**
 * Konfigurasi dasar Axios client untuk integrasi NestJS API pada tahap selanjutnya.
 * Pada tahap frontend saat ini, seluruh pengambilan data masih diarahkan ke mock data lokal.
 */
export const apiClient = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL ?? '/api/v1',
  timeout: 15_000,
  headers: {
    'Content-Type': 'application/json',
  },
});
