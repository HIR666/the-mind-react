import { sketchPaperSx } from '../theme/paper';
import { ArrowBackRounded, BackpackRounded, Instagram, LocationOnRounded, MenuBookRounded, PhoneRounded, SchoolRounded } from '@mui/icons-material';
import { Box, Button, Chip, Container, Stack, Typography } from '@mui/material';
import { Link as RouterLink } from 'react-router-dom';
import { MindCard, MindLabel, MindSection, MoodScope, CollectionArt } from '../components/Mind';
import { formatIqd, venueConfig } from '../config';
import { generalContent } from '../content/general';
import muralMono from '../assets/venue/wb-mural-mono.jpg';
import muralYo from '../assets/venue/wb-mural-yo.jpg';
import loungeSofa from '../assets/venue/lounge-sofa.jpg';
import posterWallShelves from '../assets/venue/poster-wall-shelves.jpg';
import posterWall from '../assets/venue/wb-poster-wall.jpg';
import lampShelf from '../assets/venue/lamp-shelf.jpg';
import friendsRoom from '../assets/venue/life-friends-room.jpg';
import quacksRoom from '../assets/venue/life-quacks-room.jpg';
import harmonies from '../assets/venue/life-harmonies.jpg';
import werewolf from '../assets/venue/life-werewolf.jpg';
import cardGames from '../assets/venue/life-card-games.jpg';
import { HeroCarousel } from '../components/HeroCarousel';
const heroSlides = [
  { src: muralMono, alt: 'جدارية Bowling الملونة بصالة ذا مايند' },
  { src: muralYo, alt: 'جدارية Bowling ويه شخصية الكرتون بصالة ذا مايند' },
  { src: loungeSofa, alt: 'قعدة الكنبات ورف ألعاب الطاولة بذا مايند' },
  { src: posterWallShelves, alt: 'جدار البوسترات والرفوف المضوية ويه البلايستيشن' },
  { src: posterWall, alt: 'جدار بوسترات Bowling بذا مايند' },
  { src: lampShelf, alt: 'رف الإضاءات والديكور بذا مايند' },
  // Recent cafe photos with neon or strong colour only.
  { src: friendsRoom, alt: 'غرفة Friends بالنيون الأزرق بيها ألعاب وأكل' },
  { src: quacksRoom, alt: 'غرفة ألعاب الطاولة بالنيون ويه لعبة Quacks' },
  { src: harmonies, alt: 'لعبة Harmonies ويه ستربس رانش وبلو كوراساو' },
  { src: werewolf, alt: 'ساندويچ ويه لعبة One Night Werewolf' },
  { src: cardGames, alt: 'لعب ورق ملون ويه قهوة ذا مايند' },
];
const external = { target: '_blank', rel: 'noreferrer' } as const;
export function HomePage() {
  return <>
    <Container sx={{ pt: { xs: 4, md: 7 }, pb: { xs: 5, md: 8 } }}>
      <MindLabel>THE MIND / CAFÉ · BOARD GAMES · BOWLING</MindLabel>
      <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', md: '1fr 1fr' }, gap: { xs: 4, md: 6 }, alignItems: 'center' }}>
        <Box><Typography variant="h1" sx={{ fontSize: { xs: '3.8rem', md: '6.1rem' }, mb: 2 }}>صنّاع<br />الذكريات<span style={{ color: 'var(--mind-secondary)' }}>.</span></Typography><Typography sx={{ mt: -1, mb: 2, fontWeight: 800, letterSpacing: '.22em', textTransform: 'uppercase', fontSize: { xs: '.8rem', md: '.95rem' }, color: 'var(--mind-secondary)' }}>Memory Makers</Typography><Typography color="text.secondary" sx={{ maxWidth: 470, fontSize: '1.1rem', mb: 3 }}>Bowling، Board Games، وكوفي على راحتكم. جيبوا جماعتكم وتعالوا.</Typography><Button component={RouterLink} to="/menu" variant="contained" startIcon={<MenuBookRounded />}>Menu</Button><Stack direction="row" useFlexGap sx={{ mt: 3, flexWrap: 'wrap', gap: 1 }}><Chip icon={<LocationOnRounded fontSize="small" />} label="Zayouna Branch" component="a" href={venueConfig.mapLink} {...external} clickable /><Chip icon={<PhoneRounded fontSize="small" />} label={<bdi>{venueConfig.phoneDisplay}</bdi>} component="a" href={`tel:+${venueConfig.whatsappNumber}`} clickable aria-label={`اتصلوا بينا ${venueConfig.phoneDisplay}`} /></Stack></Box>
        <Box component="figure" sx={{ ...sketchPaperSx, m: 0, p: 1.5, bgcolor: 'background.paper', border: '2px solid', borderColor: 'var(--mind-borderStrong)', boxShadow: 'var(--mind-shadow)', transform: { md: 'rotate(-1deg)' } }}><HeroCarousel slides={heroSlides} height={{ xs: 280, md: 390 }} /><Typography component="figcaption" sx={{ pt: 1.5, pb: .5, fontSize: '.75rem', display: 'flex', justifyContent: 'space-between' }}><span>قعدة، لعبة، ووقت إلكم.</span><span dir="ltr">ZIYOUNA / BAGHDAD</span></Typography></Box>
      </Box>
    </Container>
    <MindSection sx={{ borderTop: '1px solid', borderColor: 'divider' }}>
      <MindLabel>01 / اختاروا الـ Vibe مالتكم</MindLabel><Typography variant="h2" sx={{ mb: 4 }}>كل جمعة إلها لعبة.</Typography>
      <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', md: 'repeat(3, minmax(0, 1fr))' }, gap: 3 }}>
        {generalContent.experiences.map((item, index) => <MindCard key={item.title}><Box sx={{ height: 150, mb: 2, bgcolor: 'accent.yellowSoft' }}><CollectionArt kind={index === 0 ? 'bowling' : index === 1 ? 'cards' : 'cafe'} /></Box><Typography variant="h3" sx={{ fontSize: '1.9rem', mb: 1 }}>{item.title}</Typography><Typography color="text.secondary" sx={{ flexGrow: 1, mb: 3 }}>{item.body}</Typography>{index < 2 ? <Button component={RouterLink} to={index === 0 ? '/bowling' : '/boardgames'} endIcon={<ArrowBackRounded />} sx={{ alignSelf: 'flex-start', px: 0 }}>استكشفوا {item.title}</Button> : <Button component={RouterLink} to="/menu" endIcon={<ArrowBackRounded />} sx={{ alignSelf: 'flex-start', px: 0 }}>Menu</Button>}</MindCard>)}
      </Box>
    </MindSection>
    <MoodScope mood="bowling"><MindSection>
      <MindLabel>THE MIND / AFTER DARK</MindLabel><Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', md: '1.3fr 1fr' }, gap: 4, alignItems: 'center' }}><Box><Typography variant="h2">صباح البولينج للمدارس</Typography><Typography color="text.secondary" sx={{ mt: 2, mb: 3 }}>سفرة صف كاملة: Bowling، أكل، Board Games وجوائز. الأحد للأربعاء، من 9 الصبح.</Typography><Typography sx={{ color: 'secondary.main', fontWeight: 700 }}>{formatIqd(venueConfig.school.pricePerStudent)} {venueConfig.school.currency} للطالب · المعلمات Free</Typography></Box><Stack gap={2}><Button component={RouterLink} to="/school" variant="outlined" startIcon={<SchoolRounded />}>للمدارس — البرنامج · السعر · الحجز</Button><Button component={RouterLink} to="/student" variant="outlined" startIcon={<BackpackRounded />}>للطلاب والأهل — يومنا بالتفصيل + ورقة الموافقة</Button></Stack></Box>
    </MindSection></MoodScope>
    <MindSection><Stack direction={{ xs: 'column', md: 'row' }} gap={3} justifyContent="space-between" alignItems={{ md: 'center' }}><Box><MindLabel>EVERY DAY IS A MIND DAY</MindLabel><Typography variant="h2">خلّينا على تواصل.</Typography><Typography color="text.secondary" sx={{ mt: 1 }}>بطولات، Bowling Nights، ومنيو كامل للفطور والكوفي والحلو. تابعونا حتى تلحقون الجديد.</Typography></Box><Button href={venueConfig.social.instagram} {...external} variant="outlined" startIcon={<Instagram />} sx={{ flexShrink: 0 }}><bdi>{venueConfig.social.instagramHandle}</bdi></Button></Stack></MindSection>
    <MindSection id="location" sx={{ pt: 0, scrollMarginTop: 100 }}><Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', md: '1fr 1.2fr' }, border: '2px solid', borderColor: 'var(--mind-borderStrong)', bgcolor: 'background.paper', boxShadow: 'var(--mind-shadow)' }}><Box sx={{ p: { xs: 3, md: 5 }, alignSelf: 'center' }}><MindLabel>03 / FIND US</MindLabel><Typography variant="h3" sx={{ mb: 2 }}>نلتقي بـ The Mind</Typography><Typography color="text.secondary">{venueConfig.address}</Typography><Button href={`tel:+${venueConfig.whatsappNumber}`} startIcon={<PhoneRounded />} sx={{ px: 0, my: 1 }}><bdi>{venueConfig.phoneDisplay}</bdi></Button><Box><Button href={venueConfig.mapLink} {...external} variant="outlined" startIcon={<LocationOnRounded />}>Directions</Button></Box></Box><Box component="iframe" src={venueConfig.mapEmbed} title="موقع ذا مايند على الخريطة" loading="lazy" referrerPolicy="no-referrer-when-downgrade" sx={{ width: '100%', minHeight: 320, height: '100%', border: 0 }} /></Box></MindSection>
  </>;
}
