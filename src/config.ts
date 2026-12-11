export const venueConfig = {
  name: 'The Mind',
  nameAr: 'ذا مايند',
  tagline: 'Bowling · Cafe · Games',
  phoneDisplay: '0771 044 2207',
  whatsappNumber: '9647710442207',
  address: 'فرع زيونة - بغداد',
  mapLink: 'https://maps.google.com/?q=The+Mind+Zayouna+Baghdad',
  social: {
    instagram: 'https://instagram.com/',
  },
  school: {
    pricePerStudent: 15_000,
    currency: 'د.ع',
    minGroupSize: 15,
    maxGroupSize: 60,
    includedTeachers: 'دخول المعلمات والمدرسين مجاناً',
    days: 'من الأحد إلى الأربعاء',
    hours: 'من ٩:٠٠ صباحاً إلى ١:٠٠ ظهراً',
    defaultTripDate: '2027-02-15',
  },
  api: {
    baseUrl: import.meta.env.VITE_LARAVEL_URL ?? '',
    useBookingApi: import.meta.env.VITE_USE_BOOKING_API === 'true',
  },
} as const;

export const formatIqd = (amount: number) =>
  new Intl.NumberFormat('ar-IQ').format(amount);
