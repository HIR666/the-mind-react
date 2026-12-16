export const studentContent = {
  hero: {
    eyebrow: '🎒 School Trip',
    titleLead: 'Morning',
    titleGlow: 'Mind Trip',
    description: 'الصالة إلكم الصبح 🎳 جهّز فريقك، شجّع صحابك، وخلّي الـ Strike إلك!',
    sticker: 'Ready?\u200E',
  },
  // From the kids flyer: each part of the morning is a "level".
  levels: [
    { tag: 'LEVEL 1', icon: '🎳', title: 'Bowling', body: 'كابتن يعلمك الـ Strike.', tone: 'lilac' },
    { tag: 'LEVEL 2', icon: '🍔', title: 'Burger + Pepsi', body: 'ويه صحابك.', tone: 'yellow' },
    { tag: 'LEVEL 3', icon: '🥤', title: 'Your Drink', body: 'هوت چوكليت، ميلك شيك، أو فانيلا.', tone: 'pink' },
    { tag: 'BONUS', icon: '🎮', title: 'VIP Room', body: 'PlayStation وكاريوكي (إذا مدرستك اختارتها).', tone: 'sky' },
  ],
  champions: {
    title: 'Leaderboard · لوحة الأبطال',
    body: 'أعلى سكور بكل سفرة ينكتب ويه اسم مدرسته. لگيت اسم سابقك؟ تعال العصر ويه أهلك واكسر الرقم!',
  },
  rules: [
    { icon: '⏳', text: 'ننتظر دورنا ورا الخط' },
    { icon: '🚶', text: 'نمشي، ما نركض' },
    { icon: '✏️', text: 'الرسم على الورق بس' },
    { icon: '🍔', text: 'الأكل بمكانه' },
    { icon: '🤝', text: 'نبقى ويه مجموعتنا' },
  ],
  askTeacher: {
    title: 'اسأل معلمتك عن يوم السفرة!',
    body: 'وخلي أهلك يوقعون ورقة الموافقة 👀',
  },
} as const;
