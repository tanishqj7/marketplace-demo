import apiClient from './client';

export const auctionsApi = {
  getAll: (params?: Record<string, unknown>) => apiClient.get('/auctions', { params }),
  getById: (id: string) => apiClient.get(`/auctions/${id}`),
  create: (data: Record<string, unknown>) => apiClient.post('/auctions', data),
  placeBid: (id: string, data: { amount: number; maxAutoBid?: number }) =>
    apiClient.post(`/auctions/${id}/bid`, data),
  getMyBids: () => apiClient.get('/auctions/my-bids'),
};
