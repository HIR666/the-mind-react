import lanes from '../assets/venue/wb-lanes.jpg';
import muralMono from '../assets/venue/wb-mural-mono.jpg';
import muralYo from '../assets/venue/wb-mural-yo.jpg';
import posterWall from '../assets/venue/wb-poster-wall.jpg';
import lanesMurals from '../assets/venue/wb-video-lanes-murals.jpg';
import clip1Poster from '../assets/venue/clip-bowling-1.jpg';
import clip1 from '../assets/venue/clip-bowling-1.webm';
import clip2Poster from '../assets/venue/clip-bowling-2.jpg';
import clip2 from '../assets/venue/clip-bowling-2.webm';
import harmonies from '../assets/venue/life-harmonies.jpg';
import cardGames from '../assets/venue/life-card-games.jpg';
import gameShelves from '../assets/venue/life-game-shelves.jpg';
import table17 from '../assets/venue/life-table.jpg';
import type { HeroSlide } from '../components/HeroCarousel';

/**
 * School and student hero photos. The `wb-` files are colour-corrected copies with the purple
 * light cast taken off the white walls, so the murals read in their real colours.
 */
export const bowlingSlides: HeroSlide[] = [
  { src: muralMono, alt: 'جدارية Mono Bowling الملونة بصالة ذا مايند' },
  { src: lanesMurals, alt: 'ممرات البولينج والجداريات بذا مايند' },
  { src: muralYo, alt: 'جدارية Bowling ويه شخصية الكرتون بصالة ذا مايند' },
  { src: lanes, alt: 'ممرات البولينج في ذا مايند' },
  { src: posterWall, alt: 'جدار بوسترات Bowling بذا مايند' },
];

/**
 * Bowling page: two 5-second clips from the venue video (0:11–0:16 first, 0:02–0:07 last), with the
 * cafe side right after the first clip (board games, card games, food) and then the bowling photos.
 */
export const bowlingPageSlides: HeroSlide[] = [
  { src: clip2Poster, video: clip2, alt: 'جدارية Mono Bowling بالفيديو' },
  { src: harmonies, alt: 'لعبة Harmonies ويه ستربس رانش وبلو كوراساو' },
  { src: cardGames, alt: 'لعب ورق ويه قهوة ذا مايند' },
  { src: gameShelves, alt: 'مكتبة ألعاب الطاولة بذا مايند' },
  { src: table17, alt: 'طاولة يم الشباك بذا مايند' },
  ...bowlingSlides,
  { src: clip1Poster, video: clip1, alt: 'مقطع من صالة البولينج بذا مايند' },
];

