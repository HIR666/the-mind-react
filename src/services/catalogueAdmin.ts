import { axiosClient } from './axiosClient';
import { adminMutationHeaders } from './admin';

export type CatalogueKind = 'groups' | 'categories' | 'items' | 'boardgames';
export type CatalogueRecord = { id: number; name: string; name_en?: string; image_url?: string | null; [key: string]: unknown };
const endpoint = (kind: CatalogueKind) => kind === 'boardgames' ? '/admin/boardgames' : `/admin/menu/${kind}`;
export async function listCatalogue(kind: CatalogueKind, signal?: AbortSignal): Promise<CatalogueRecord[]> {
  const records: CatalogueRecord[] = [];
  let page = 1;
  let last = 1;
  do {
    const body = await axiosClient.get<unknown, { data: CatalogueRecord[]; meta?: { last_page: number } }>(endpoint(kind), { params: { page, per_page: 100 }, signal });
    records.push(...body.data); last = body.meta?.last_page ?? 1; page++;
  } while (page <= last);
  return records;
}
export async function saveCatalogue(kind: CatalogueKind, id: number | undefined, data: Record<string, unknown>) {
  const body = await axiosClient.request<unknown, { data: CatalogueRecord }>({ method: id ? 'PATCH' : 'POST', url: endpoint(kind) + (id ? `/${id}` : ''), data, headers: adminMutationHeaders() });
  return body.data;
}
export const deleteCatalogue = (kind: CatalogueKind, id: number) => axiosClient.delete(`${endpoint(kind)}/${id}`, { headers: adminMutationHeaders() });
export async function uploadCatalogueImage(kind: CatalogueKind, id: number, file: File) {
  const data = new FormData(); data.append('image', file);
  const body = await axiosClient.post<unknown, { data: CatalogueRecord }>(`${endpoint(kind)}/${id}/image`, data, { headers: adminMutationHeaders() });
  return body.data;
}
export async function removeCatalogueImage(kind: CatalogueKind, id: number) {
  const body = await axiosClient.delete<unknown, { data: CatalogueRecord }>(`${endpoint(kind)}/${id}/image`, { headers: adminMutationHeaders() });
  return body.data;
}

