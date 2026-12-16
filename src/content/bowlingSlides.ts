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
import avalonTable from '../assets/venue/life-avalon-table.jpg';
import friendsRoom from '../assets/venue/life-friends-room.jpg';
import quacksRoom from '../assets/venue/life-quacks-room.jpg';
import avalonSwirl from '../assets/venue/life-avalon-swirl.jpg';
import werewolf from '../assets/venue/life-werewolf.jpg';
import shelvesWall from '../assets/venue/life-shelves-wall.jpg';
import welcomeSign from '../assets/venue/welcome-sign.jpg';
import riskPlayers from '../assets/venue/life-risk-players.jpg';
import questionCard from '../assets/venue/life-question-card.jpg';
import catan from '../assets/venue/life-catan.jpg';
import vipRoom from '../assets/venue/life-vip-room.jpg';
import bowlingHall from '../assets/venue/life-bowling-hall.jpg';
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

/** Board games, card games and food at the cafe. */
export const cafeSlides: HeroSlide[] = [
  { src: catan, alt: 'لوحة لعبة Catan' },
  { src: harmonies, alt: 'لعبة Harmonies ويه ستربس رانش وبلو كوراساو' },
  { src: werewolf, alt: 'ساندويچ ويه لعبة One Night Werewolf' },
  { src: friendsRoom, alt: 'غرفة Friends بيها ألعاب ورق وأكل' },
  { src: quacksRoom, alt: 'غرفة ألعاب الطاولة ويه لعبة Quacks' },
  { src: avalonTable, alt: 'طاولة لعبة Avalon' },
  { src: avalonSwirl, alt: 'أوراق لعبة Avalon' },
  { src: cardGames, alt: 'لعب ورق ويه قهوة ذا مايند' },
  { src: gameShelves, alt: 'مكتبة ألعاب الطاولة بذا مايند' },
  { src: shelvesWall, alt: 'جدار رفوف ألعاب الطاولة بذا مايند' },
];

/** Home board-games card: game photos only. */
export const boardGameSlides: HeroSlide[] = [
  { src: welcomeSign, alt: 'THE MIND — Welcome', fit: 'contain' },
  { src: riskPlayers, alt: 'شباب يلعبون Risk بذا مايند' },
  { src: questionCard, alt: 'كارت سؤال: إذا اختفت وسائل التواصل، منو راح تكون؟' },
  { src: catan, alt: 'لوحة لعبة Catan' },
  { src: avalonTable, alt: 'طاولة لعبة Avalon' },
  { src: shelvesWall, alt: 'جدار رفوف ألعاب الطاولة بذا مايند' },
  { src: harmonies, alt: 'لعبة Harmonies على الطاولة' },
  { src: avalonSwirl, alt: 'أوراق لعبة Avalon' },
  { src: cardGames, alt: 'لعب ورق بذا مايند' },
  { src: gameShelves, alt: 'مكتبة ألعاب الطاولة بذا مايند' },
];

/** School programme hero ("شوفوا البرنامج"): bowling photos, then food and board games. */
export const schoolSlides: HeroSlide[] = [
  ...bowlingSlides,
  { src: bowlingHall, alt: 'قاعة البولينج ويه بوسترات النيون' },
  { src: vipRoom, alt: 'غرفة الـ VIP بذا مايند' },
  ...cafeSlides,
];

/** Bowling page: bowling only. Two 5-second clips from the venue video (0:11–0:16 first, 0:02–0:07 last) around the photos. */
export const bowlingPageSlides: HeroSlide[] = [
  { src: clip2Poster, video: clip2, alt: 'جدارية Mono Bowling بالفيديو' },
  ...bowlingSlides,
  { src: clip1Poster, video: clip1, alt: 'مقطع من صالة البولينج بذا مايند' },
];
