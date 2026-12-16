/** Demonstration catalogue only. Not a record of venue inventory or availability.
 * Metadata is approximate and varies by edition and house rules. Replace this module
 * with an inventory adapter when verified data becomes available.
 */
import catanImg from '../assets/games/catan.jpg';
import avalonImg from '../assets/games/avalon.png';
import unmatchedImg from '../assets/games/unmatched.png';
import riskImg from '../assets/games/risk.png';
import unoImg from '../assets/games/uno.png';
import jengaImg from '../assets/games/jenga.png';

export const gameCategories = { all: 'كل الألعاب', family: 'عائلية', party: 'للمجموعة', strategy: 'استراتيجية', classic: 'كلاسيكية', cooperative: 'تعاونية' } as const;
export type GameCategory = Exclude<keyof typeof gameCategories, 'all'>;
export interface BoardGame {
  id: string; name: string; aliases: string; category: GameCategory; players: string;
  minutes: string; difficulty: 'سهلة' | 'متوسطة'; description: string;
  art: 'cards' | 'chess' | 'blocks' | 'map'; demonstration: true;
  /** Real box photo; when missing the card shows the drawn art. */
  image?: string;
}
export const boardGames: readonly BoardGame[] = [
  { id: 'uno', name: 'UNO', aliases: 'اونو أونو', category: 'family', players: '2–10', minutes: '15–30', difficulty: 'سهلة', description: 'ألوان وأرقام وقرارات سريعة. خلّص أوراقك قبل البقية.', art: 'cards', demonstration: true, image: unoImg },
  { id: 'jenga', name: 'Jenga', aliases: 'جينغا جنغا', category: 'family', players: '1+', minutes: '10–20', difficulty: 'سهلة', description: 'اسحب قطعة ووازن البرج. كل حركة تغيّر شكل اللعبة.', art: 'blocks', demonstration: true, image: jengaImg },
  { id: 'catan', name: 'Catan', aliases: 'كاتان', category: 'strategy', players: '3–4', minutes: '60–120', difficulty: 'متوسطة', description: 'تبادل الموارد وابنِ الطرق والمستوطنات على جزيرة مشتركة.', art: 'map', demonstration: true, image: catanImg },
  { id: 'avalon', name: 'The Resistance: Avalon', aliases: 'أفالون افالون ريزيستانس', category: 'party', players: '5–10', minutes: '30', difficulty: 'متوسطة', description: 'فرسان الملك آرثر ضد الخونة. منو ويانا ومنو يخدعنا؟ لعبة شك وكذب حلو.', art: 'cards', demonstration: true, image: avalonImg },
  { id: 'unmatched', name: 'Unmatched', aliases: 'أنماتشد انماتشد', category: 'strategy', players: '2–4', minutes: '20–40', difficulty: 'متوسطة', description: 'أبطال أسطوريين يتواجهون على الخريطة. كل بطل إله أوراقه وأسلوبه.', art: 'map', demonstration: true, image: unmatchedImg },
  { id: 'risk', name: 'Risk', aliases: 'ريسك رسك Global Domination', category: 'strategy', players: '2–5', minutes: '60–180', difficulty: 'متوسطة', description: 'Global Domination: وزّع جيوشك، هاجم القارات، واحتل العالم.', art: 'map', demonstration: true, image: riskImg },
  { id: 'codenames', name: 'Codenames', aliases: 'كود نيمز كودنيمز', category: 'party', players: '2–8+', minutes: '15–30', difficulty: 'متوسطة', description: 'تلميح واحد يربط كلمات كثيرة. هل يفك فريقك الشفرة؟', art: 'cards', demonstration: true },
  { id: 'ticket-to-ride', name: 'Ticket to Ride', aliases: 'تكت تو رايد', category: 'strategy', players: '2–5', minutes: '30–60', difficulty: 'متوسطة', description: 'اجمع بطاقات القطارات واربط المدن على خريطة الرحلة.', art: 'map', demonstration: true },
  { id: 'monopoly', name: 'Monopoly', aliases: 'مونوبولي', category: 'classic', players: '2–8', minutes: '60–180', difficulty: 'متوسطة', description: 'شراء وتبادل وإيجارات. خطّط لخطوتك القادمة حول اللوحة.', art: 'map', demonstration: true },
  { id: 'chess', name: 'Chess', aliases: 'شطرنج', category: 'classic', players: '2', minutes: '10–60', difficulty: 'متوسطة', description: 'لوحة واحدة وخطة تتغير مع كل نقلة. احمِ الملك وفكّر لقدّام.', art: 'chess', demonstration: true },
  { id: 'exploding-kittens', name: 'Exploding Kittens', aliases: 'قطط متفجرة إكسبلودنغ كيتنز', category: 'party', players: '2–5', minutes: '15', difficulty: 'سهلة', description: 'اسحب بحذر واستعمل أوراقك حتى تتجنب المفاجأة القادمة.', art: 'cards', demonstration: true },
  { id: 'dixit', name: 'Dixit', aliases: 'ديكسيت', category: 'party', players: '3–6', minutes: '30', difficulty: 'سهلة', description: 'صورة وتلميح وقصة صغيرة. خمن البطاقة من خيال صاحبها.', art: 'cards', demonstration: true },
  { id: 'sequence', name: 'Sequence', aliases: 'سيكونس سيكوينس', category: 'family', players: '2–12', minutes: '10–30', difficulty: 'سهلة', description: 'طابق الأوراق مع اللوحة وابنِ صفّك قبل الفريق الثاني.', art: 'blocks', demonstration: true },
  { id: 'dobble', name: 'Dobble / Spot It!', aliases: 'دوبل سبوت إت', category: 'party', players: '2–8', minutes: '10–15', difficulty: 'سهلة', description: 'رمز مشترك بين كل بطاقتين. من يلاحظه أولاً؟', art: 'cards', demonstration: true },
  { id: 'the-mind', name: 'The Mind', aliases: 'ذا مايند', category: 'cooperative', players: '2–4', minutes: '15–20', difficulty: 'سهلة', description: 'رتّبوا الأوراق معاً من دون كلام. التوقيت هو سرّ التعاون.', art: 'cards', demonstration: true },
];
export function filterGames(query: string, category: keyof typeof gameCategories) {
  const search = query.trim().normalize('NFKC').toLocaleLowerCase();
  return boardGames.filter(game => (category === 'all' || game.category === category) && `${game.name} ${game.aliases}`.normalize('NFKC').toLocaleLowerCase().includes(search));
}
