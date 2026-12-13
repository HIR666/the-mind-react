export const venueConfig = {
  name: 'The Mind',
  nameAr: 'ذا مايند',
  tagline: 'Bowling · Cafe · Games',
  phoneDisplay: '0771 044 2207',
  whatsappNumber: '9647710442207',
  address: 'فرع زيونة - بغداد',
  mapLink: 'https://maps.app.goo.gl/aLJjmWuzsLbh6GqC7',
  mapEmbed: 'https://maps.google.com/maps?q=33.3284708,44.4552606&z=16&hl=ar&output=embed',
  social: {
    instagram: 'https://www.instagram.com/themind_iraq/',
    instagramHandle: '@themind_iraq',
    menu: 'https://mindmenu1.netlify.app/menu',
  },
  school: {
    pricePerStudent: 15_000,
    currency: 'د.ع',
    minGroupSize: 15,
    maxGroupSize: 60,
    includedTeachers: 'دخول المعلمات والمدرسين مجاناً',
    days: 'من الأحد إلى الأربعاء',
    hours: 'من 9:00 صباحاً إلى 1:00 ظهراً',
    defaultTripDate: '2027-02-15',
  },
  api: {
    baseUrl: import.meta.env.VITE_LARAVEL_URL ?? '',
    useBookingApi: import.meta.env.VITE_USE_BOOKING_API === 'true',
  },
} as const;

export const formatIqd = (amount: number) =>
  new Intl.NumberFormat('ar-IQ-u-nu-latn').format(amount);
