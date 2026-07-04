import axios from 'axios'

// TRACK2: point at the real API base URL once the backend exists.
export const apiClient = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL ?? '',
  timeout: 15000,
  headers: { 'Content-Type': 'application/json' },
})

// TRACK2: attach auth token from real session storage/cookies.
apiClient.interceptors.request.use((config) => config)

// TRACK2: real retry/refresh-token/error-normalization strategy.
apiClient.interceptors.response.use(
  (response) => response,
  (error) => Promise.reject(error),
)
