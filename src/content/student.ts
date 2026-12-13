export const studentContent = {
  hero: {
    eyebrow: '🎒 سفرة الصف',
    titleLead: 'صباح',
    titleGlow: 'البولينج',
    description: 'الصالة كلها إلكم الصبح 🎳 جهّز فريقك، شجّع صحابك، وخلّي أحلى رمية إلك!',
    sticker: 'جاهز تلعب؟',
  },
  // From the kids flyer: each part of the morning is a "level".
  levels: [
    { tag: 'LEVEL 1', icon: '🎳', title: 'ساعة بولينج', body: 'ويه كابتن يعلّمك تضرب سترايك.', tone: 'lilac' },
    { tag: 'LEVEL 2', icon: '🍔', title: 'برجر وبيبسي', body: 'وجبة كاملة ويه صحابك.', tone: 'yellow' },
    { tag: 'LEVEL 3', icon: '🥤', title: 'مشروبك المفضّل', body: 'هوت چوكليت، ميلك شيك، أو حليب فانيلا.', tone: 'pink' },
    { tag: 'BONUS', icon: '🎮', title: 'غرفة VIP', body: 'بلايستيشن وكاريوكي (إذا اختارتها مدرستك).', tone: 'sky' },
  ],
  champions: {
    title: 'لوحة أبطال المدارس',
    body: 'أعلى سكور بكل سفرة ينكتب اسمه ويه اسم مدرسته على لوحة الأبطال. شايف اسم واحد سابقك؟ تحدّاه وتعال ويه أهلك أو صحابك العصر واكسر الرقم!',
  },
  rules: [
    { icon: '👟', text: 'نلبس حذاء البولينج والجوارب' },
    { icon: '⏳', text: 'ننتظر دورنا ورا خط الرمي' },
    { icon: '🚶', text: 'نمشي بهدوء بين الممرات' },
    { icon: '✏️', text: 'نرسم على الورق بس' },
    { icon: '🍔', text: 'ناكل بمكان الأكل' },
    { icon: '🤝', text: 'نبقى ويه مجموعتنا' },
  ],
  askTeacher: {
    title: 'اسأل معلمتك عن يوم السفرة!',
    body: 'وخلّي أهلك يقرون ورقة الموافقة ويوقّعوها 👀',
  },
} as const;
