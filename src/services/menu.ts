import { axiosClient } from './axiosClient';
import { parseMenuResponse } from './menuData';
import type { MenuResponse } from '../types/menu';

export async function fetchMenu(signal?: AbortSignal): Promise<MenuResponse> {
  // The shared interceptor returns the JSON body. Public CORS never needs cookies.
  const body = await axiosClient.get<unknown, unknown>('/menu', { withCredentials: false, timeout: 15000, signal });
  console.log('[Menu API response]', body);
  return parseMenuResponse(body);
}
