import { venueConfig } from '../config';

export interface SchoolBookingPayload {
  schoolName: string;
  contactPerson: string;
  phone: string;
  date: string;
  students: number;
  grade: string;
  notes: string;
}

export async function saveSchoolBooking(payload: SchoolBookingPayload) {
  if (!venueConfig.api.useBookingApi) return { queued: false };
  const response = await fetch(`${venueConfig.api.baseUrl}/api/school-bookings`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
    body: JSON.stringify(payload),
  });
  if (!response.ok) throw new Error('تعذر حفظ الطلب على الخادم');
  return response.json() as Promise<unknown>;
}

export function bookingWhatsAppUrl(payload: SchoolBookingPayload) {
  const message = [
    'مرحباً The Mind، نريد نحجز صباح بولينج للمدرسة 🎳',
    `المدرسة: ${payload.schoolName}`,
    `مسؤول التواصل: ${payload.contactPerson}`,
    `رقم الهاتف: ${payload.phone}`,
    `التاريخ المقترح: ${payload.date}`,
    `عدد الطلاب: ${payload.students}`,
    `الصف: ${payload.grade}`,
    `ملاحظات: ${payload.notes || 'لا توجد'}`,
  ].join('\n');
  return `https://wa.me/${venueConfig.whatsappNumber}?text=${encodeURIComponent(message)}`;
}
