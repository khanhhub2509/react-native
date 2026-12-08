import apiClient from '../api/customerAxiosInstance';

export function getCategories() {
  return apiClient.get('/categories').then(({ data }) => data);
}
