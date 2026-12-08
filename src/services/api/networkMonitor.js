import apiClient from './axiosInstance';
import { buildApiUrl } from '../../config/environment';
import { getApiErrorMessage } from '../../utils/apiErrorHandler';

export async function checkBackendConnection() {
  const endpoint = buildApiUrl('/actuator/health');
  const startedAt = Date.now();

  try {
    const response = await apiClient.get('/actuator/health');
    return { reachable: true, endpoint, latencyMs: Date.now() - startedAt, data: response.data };
  } catch (error) {
    return {
      reachable: false,
      endpoint,
      latencyMs: Date.now() - startedAt,
      error,
      message: getApiErrorMessage(error),
    };
  }
}
