import { Instagram, LocationOnRounded, MenuBookRounded, PhoneRounded } from '@mui/icons-material';
import { Box, Button, Chip, Container, Stack, Typography } from '@mui/material';
import { Link as RouterLink } from 'react-router-dom';
import { CTAButton, NeonEyebrow, NightCard, NightSectionTitle } from '../components';
import { LogoMark } from '../components/LogoMark';
import { generalContent } from '../content/general';
import { formatIqd, venueConfig } from '../config';
import { brand, night } from '../theme';
import bowlingWide from '../assets/venue/bowling-wide.png';
import lounge from '../assets/venue/lounge.png';

const schoolPrice = `${formatIqd(venueConfig.school.pricePerStudent)} ${venueConfig.school.currency}`;
const cardTones = [brand.sage, brand.gold, brand.forest];
const external = { target: '_blank', rel: 'noreferrer' } as const;

/** Small English kicker, like the captions on The Mind's Instagram posts. */
function Kicker({ children }: { children: string }) {
  return <Typography sx={{ color: brand.gold, fontWeight: 800, letterSpacing: '.22em', fontSize: { xs: '.72rem', md: '.8rem' }, textTransform: 'uppercase', mb: 1 }}>{children}</Typography>;
}

export function HomePage() {
  return (
    <>
      {/* Hero: one big moody photo, sage-cream headline, glowing logo mark — the Instagram look. */}
      <Container maxWidth="lg" sx={{ pt: { xs: 2, md: 3 } }}>
        <Box sx={{ position: 'relative', overflow: 'hidden', borderRadius: { xs: '24px', md: '32px' }, border: `1px solid ${night.line}`, minHeight: { xs: 620, md: 640 }, display: 'flex', alignItems: 'flex-end' }}>
          <Box component="img" src={bowlingWide} alt="صالة البولينج في ذا مايند" sx={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover', filter: 'saturate(.45) sepia(.35) brightness(.85)' }} />
          <Box aria-hidden sx={{ position: 'absolute', inset: 0, background: `linear-gradient(180deg, ${night.bg}33 0%, ${night.bg}99 45%, ${night.bg}F5 100%), linear-gradient(270deg, ${brand.forestDeep}AA 0%, transparent 65%)` }} />
          <Box sx={{ position: 'relative', p: { xs: 3, md: 5 }, width: '100%' }}>
            <LogoMark label="شعار ذا مايند" sx={{ mb: 2.5, height: { xs: 52, md: 68 } }} />
            <Kicker>The Mind · Café & Board Games</Kicker>
            <Typography variant="h1" sx={{ color: brand.sage, fontSize: { xs: '3.4rem', sm: '4.4rem', md: '6rem' }, lineHeight: 1, textShadow: '0 6px 30px #000A' }}>صنّاع الذكريات</Typography>
            <Typography sx={{ color: 'text.secondary', fontSize: { xs: '1.05rem', md: '1.2rem' }, mt: 2, maxWidth: 580 }}>بولينج، ألعاب طاولة، وقهوة على مهلكم. تعالوا العبوا ويه ناسكم، وخلّوا صباح المدرسة علينا.</Typography>
            <Stack direction="row" sx={{ flexWrap: 'wrap', gap: 1, mt: 3 }}>
              <Chip icon={<LocationOnRounded />} label="فرع زيونة" sx={{ '& .MuiChip-icon': { color: brand.gold } }} />
              <Chip label="بولينج" />
              <Chip label="بورد جيمز" />
              <Chip label="كوفي ولقمة" />
            </Stack>
            <Stack direction={{ xs: 'column', sm: 'row' }} spacing={1.5} sx={{ mt: 4 }}>
              <Button href={venueConfig.social.menu} {...external} variant="contained" size="large" startIcon={<MenuBookRounded />}>شوفوا المنيو</Button>
              <Button component={RouterLink} to="/school" variant="outlined" size="large">برنامج المدارس</Button>
            </Stack>
          </Box>
        </Box>
      </Container>

      {/* What's here */}
      <Container maxWidth="lg" sx={{ py: { xs: 8, md: 11 } }}>
        <Kicker>Play · Sit · Stay</Kicker>
        <NightSectionTitle title="اختاروا جوّكم" subtitle="ساعة بولينج، لعبة جديدة، أو قعدة طويلة ويه ناسكم." />
        <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', md: 'repeat(3, 1fr)' }, gap: 2 }}>
          {generalContent.experiences.map((item, i) => <NightCard key={item.title} {...item} tone={cardTones[i % cardTones.length]} />)}
        </Box>
      </Container>

      {/* Mind day strip */}
      <Container maxWidth="lg">
        <Box sx={{ borderRadius: '28px', border: `1px solid ${brand.forest}`, background: `linear-gradient(120deg, ${brand.forestDeep} 0%, #16241C 60%, #2A2212 100%)`, p: { xs: 3, md: 5 }, display: 'grid', gridTemplateColumns: { xs: '1fr', md: '1fr auto' }, gap: 3, alignItems: 'center' }}>
          <Box>
            <Typography sx={{ fontWeight: 800, fontSize: { xs: '1.9rem', md: '2.8rem' }, lineHeight: 1.1, color: brand.cream }}>
              EVERY DAY IS A <Box component="span" sx={{ color: brand.gold }}>MIND</Box> DAY
            </Typography>
            <Typography sx={{ color: 'text.secondary', mt: 1.5, maxWidth: 560 }}>بطولات ألعاب، سهرات بولينج، ومنيو كامل للفطور والقهوة والحلو. شوفوا الجديد أول بأول على حسابنا.</Typography>
          </Box>
          <Stack direction={{ xs: 'column', sm: 'row', md: 'column' }} spacing={1.5}>
            <Button href={venueConfig.social.instagram} {...external} variant="contained" size="large" startIcon={<Instagram />}>
              <Box component="span" dir="ltr">{venueConfig.social.instagramHandle}</Box>
            </Button>
            <Button href={venueConfig.social.menu} {...external} variant="outlined" size="large" startIcon={<MenuBookRounded />}>المنيو</Button>
          </Stack>
        </Box>
      </Container>

      {/* Schools promo */}
      <Container maxWidth="lg" sx={{ pt: { xs: 8, md: 11 } }}>
        <Box sx={{ borderRadius: '28px', border: `1px solid ${night.line}`, overflow: 'hidden', display: 'grid', gridTemplateColumns: { xs: '1fr', md: '1.1fr .9fr' }, bgcolor: night.surface }}>
          <Box sx={{ p: { xs: 3, md: 5 }, alignSelf: 'center' }}>
            <NeonEyebrow color={brand.gold}>جديد للمدارس</NeonEyebrow>
            <Typography variant="h2" sx={{ fontSize: { xs: '2rem', md: '2.9rem' }, mb: 1.5 }}>صباح البولينج للصفوف</Typography>
            <Typography sx={{ color: 'text.secondary', mb: 2.5 }}>الصالة كلها للصف الصبح، كابتن ويه الأطفال، وجبة ومشروب. الإدارة تعرف كل التفاصيل قبل اليوم.</Typography>
            <Typography sx={{ fontWeight: 800, fontSize: { xs: '2.2rem', md: '3rem' }, color: brand.gold, lineHeight: 1.2 }}>{schoolPrice}<Box component="span" sx={{ fontSize: '1rem', color: 'text.secondary', mx: 1 }}>للطالب</Box></Typography>
            <Stack direction={{ xs: 'column', sm: 'row' }} spacing={1.5} sx={{ mt: 3 }}>
              <CTAButton to="/school">شوفوا البرنامج</CTAButton>
              <Button component={RouterLink} to="/school/book" variant="outlined">اطلبوا موعد</Button>
            </Stack>
          </Box>
          <Box component="img" src={lounge} alt="جلسات ذا مايند" loading="lazy" sx={{ width: '100%', height: '100%', minHeight: { xs: 240, md: 420 }, objectFit: 'cover', display: 'block', transform: 'scale(1.05)', filter: 'saturate(.55) sepia(.3) brightness(.9)' }} />
        </Box>
      </Container>

      {/* Location */}
      <Box id="location" sx={{ py: { xs: 8, md: 11 }, scrollMarginTop: 100 }}>
        <Container maxWidth="lg">
          <Box sx={{ bgcolor: night.surface, border: `1px solid ${night.line}`, borderRadius: '24px', overflow: 'hidden', display: 'grid', gridTemplateColumns: { xs: '1fr', md: '1fr 1.25fr' }, alignItems: 'stretch' }}>
            <Box sx={{ p: { xs: 3, md: 5 }, alignSelf: 'center' }}>
              <Kicker>Find us</Kicker>
              <Typography variant="h3" sx={{ fontSize: { xs: '1.8rem', md: '2.4rem' }, mb: 1 }}>نلتقي في ذا مايند</Typography>
              <Typography color="text.secondary">{venueConfig.address}</Typography>
              <Typography color="text.secondary" sx={{ display: 'flex', alignItems: 'center', gap: 1 }}><PhoneRounded fontSize="small" sx={{ color: brand.gold }} /><Box component="span" dir="ltr">{venueConfig.phoneDisplay}</Box></Typography>
            </Box>
            {/* Map preview: bleeds to the card's left edge at full card height; the whole tile opens directions in Google Maps. */}
            <Box
              component="a"
              href={venueConfig.mapLink}
              {...external}
              aria-label="افتح الاتجاهات على خرائط Google"
              sx={{
                position: 'relative', display: 'block', minHeight: { xs: 220, md: 280 }, overflow: 'hidden',
                borderTop: { xs: `1px solid ${night.line}`, md: 0 }, borderInlineStart: { md: `1px solid ${night.line}` },
                bgcolor: night.bg, color: brand.cream, textDecoration: 'none', outlineOffset: -3,
                '&:hover .map-cta, &:focus-visible .map-cta': { bgcolor: brand.forestDeep, borderColor: brand.gold },
              }}
            >
              <Box
                component="iframe"
                src={venueConfig.mapEmbed}
                title="موقع ذا مايند على الخريطة"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                tabIndex={-1}
                aria-hidden
                sx={{ position: 'absolute', inset: 0, width: '100%', height: '100%', border: 0, display: 'block', pointerEvents: 'none', filter: 'invert(92%) hue-rotate(180deg) saturate(.6) brightness(.95) contrast(.9)' }}
              />
              <Box aria-hidden sx={{ position: 'absolute', inset: 0, pointerEvents: 'none', background: `linear-gradient(180deg, transparent 55%, ${night.bg}CC 100%)` }} />
              <Box className="map-cta" sx={{ position: 'absolute', insetInlineStart: 14, bottom: 14, display: 'inline-flex', alignItems: 'center', gap: .75, px: 2, py: 1, borderRadius: 999, bgcolor: night.bg, border: `1px solid ${brand.forest}`, fontWeight: 800, fontSize: '.95rem', transition: 'background-color .25s ease' }}>
                <LocationOnRounded fontSize="small" sx={{ color: brand.gold }} />
                الاتجاهات
              </Box>
            </Box>
          </Box>
        </Container>
      </Box>
    </>
  );
}
