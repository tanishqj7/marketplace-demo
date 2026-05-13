import apiClient from './client';

export const productsApi = {
  getAll: (params?: Record<string, unknown>) => apiClient.get('/products', { params }),
  getBySlug: (slug: string) => apiClient.get(`/products/${slug}`),
  getFeatured: () => apiClient.get('/products/featured'),
  getRelated: (id: string) => apiClient.get(`/products/${id}/related`),
  create: (data: FormData | Record<string, unknown>) => apiClient.post('/products', data),
  update: (id: string, data: Record<string, unknown>) => apiClient.put(`/products/${id}`, data),
  delete: (id: string) => apiClient.delete(`/products/${id}`),
  addImages: (id: string, imageUrls: string[]) =>
    apiClient.post(`/products/${id}/images`, { imageUrls }),
  updateInventory: (id: string, quantity: number) =>
    apiClient.put(`/products/${id}/inventory`, { quantity }),
};

export const categoriesApi = {
  getAll: () => apiClient.get('/categories'),
  getBySlug: (slug: string) => apiClient.get(`/categories/${slug}`),
};

export const searchApi = {
  search: (params: Record<string, unknown>) => apiClient.get('/search', { params }),
  suggestions: (q: string) => apiClient.get('/search/suggestions', { params: { q } }),
};
