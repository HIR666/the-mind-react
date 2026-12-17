import { axiosClient } from './axiosClient';

export interface AdminUser { id: number; name: string; email: string; role: 'admin' | 'staff' }
export type BookingStatus = 'pending' | 'confirmed' | 'declined' | 'completed' | 'cancelled';
export interface Booking {
  id: number; reference: string; schoolName: string; contactPerson: string; phone: string;
  date: string; students: number; grade: string; notes: string | null; status: BookingStatus;
  confirmedDate: string | null; confirmedTime: string | null; staffNotes: string | null;
  pricePerStudent: number; createdAt: string;
}
export interface BookingFilters { search: string; status: string; from: string; until: string; page: number }
export interface BookingPage { data: Booking[]; meta: { currentPage: number; lastPage: number; total: number } }
export interface Summary { total: number; pending: number; confirmed: number; today: number }
interface Session { user: AdminUser | null; csrfToken: string }
let csrfToken = '';
export const adminMutationHeaders = () => ({ 'X-CSRF-TOKEN': csrfToken });
export async function getAdminSession() {
  const session = await axiosClient.get<unknown, Session>('/admin/session');
  csrfToken = session.csrfToken;
  return session.user;
}
export async function loginAdmin(email: string, password: string) {
  await getAdminSession();
  const session = await axiosClient.post<unknown, Session>('/admin/login', { email, password }, { headers: { 'X-CSRF-TOKEN': csrfToken } });
  csrfToken = session.csrfToken;
  return session.user;
}
export async function logoutAdmin() {
  await axiosClient.post('/admin/logout', {}, { headers: { 'X-CSRF-TOKEN': csrfToken } });
  csrfToken = '';
}
const params = (filters: BookingFilters) => Object.fromEntries(Object.entries(filters).filter(([, value]) => value !== ''));
export const getBookings = (filters: BookingFilters, signal?: AbortSignal) => axiosClient.get<unknown, BookingPage>('/admin/bookings', { params: params(filters), signal });
export const getSummary = (signal?: AbortSignal) => axiosClient.get<unknown, Summary>('/admin/summary', { signal });
export const updateBooking = (id: number, data: { status: BookingStatus; confirmedDate?: string; confirmedTime?: string; staffNotes?: string }) =>
  axiosClient.patch<unknown, Booking>(`/admin/bookings/${id}`, data, { headers: { 'X-CSRF-TOKEN': csrfToken } });
export async function exportBookings(filters: BookingFilters) {
  const data = await axiosClient.get<unknown, Blob>('/admin/bookings/export', { params: params(filters), responseType: 'blob' });
  const url = URL.createObjectURL(data);
  const link = document.createElement('a');
  link.href = url; link.download = `the-mind-bookings-${new Date().toISOString().slice(0, 10)}.csv`;
  link.click();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}
