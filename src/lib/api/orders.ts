import apiClient from './client';

export const ordersApi = {
  create: (data: Record<string, unknown>) => apiClient.post('/orders', data),
  getMyOrders: (params?: Record<string, unknown>) => apiClient.get('/orders/my-orders', { params }),
  getById: (id: string) => apiClient.get(`/orders/${id}`),
  cancel: (id: string, reason?: string) => apiClient.post(`/orders/${id}/cancel`, { reason }),
  requestReturn: (id: string, data: Record<string, unknown>) =>
    apiClient.post(`/orders/${id}/return`, data),
  getVendorOrders: (params?: Record<string, unknown>) =>
    apiClient.get('/orders/vendor-orders', { params }),
  updateStatus: (id: string, status: string) =>
    apiClient.patch(`/orders/${id}/status`, { status }),
};

export const paymentsApi = {
  createStripeIntent: (orderId: string) => apiClient.post(`/payments/stripe/intent/${orderId}`),
  payWithWallet: (orderId: string) => apiClient.post(`/payments/wallet/${orderId}`),
  refund: (orderId: string, data: Record<string, unknown>) =>
    apiClient.post(`/payments/refund/${orderId}`, data),
};
