import { isAxiosError } from 'axios';
import { axiosClient } from './axiosClient';
import { trackBookingInquiry } from './analytics';

export interface SchoolBookingPayload {
  schoolName: string;
  contactPerson: string;
  phone: string;
  date: string;
  students: number;
  grade: string;
  notes: string;
}

export class BookingApiError extends Error {
  constructor(message: string, public fieldErrors: Partial<Record<keyof SchoolBookingPayload, string>> = {}) {
    super(message);
  }
}

export async function saveSchoolBooking(payload: SchoolBookingPayload): Promise<{ reference: string; id: number; status: string }> {
  try {
    const result = await axiosClient.post<unknown, { reference: string; id: number; status: string }>('/school-bookings', payload, { withCredentials: false });
    if (!Number.isSafeInteger(result.id) || result.id < 1 || !/^TM-\d{4}-\d{4,}$/.test(result.reference)) {
      throw new BookingApiError('ما انحفظ الطلب. حدّثوا الصفحة وجربوا مرة ثانية.');
    }
    trackBookingInquiry(result.id);
    return result;
  } catch (error) {
    if (isAxiosError<{ message?: string; errors?: Record<string, string[]> }>(error)) {
      const body = error.response?.data;
      const fields = Object.fromEntries(Object.entries(body?.errors ?? {}).map(([key, messages]) => [key, messages[0]]));
      throw new BookingApiError(error.response?.status === 429 ? 'طلبات هواية. انتظروا شوية وجربوا مرة ثانية.' : body?.message ?? 'ما انحفظ الطلب. جربوا مرة ثانية.', fields);
    }
    throw error;
  }
}
