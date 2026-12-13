import { ArrowBackRounded, BackpackRounded, Instagram, LocationOnRounded, MenuBookRounded, PhoneRounded, SchoolRounded } from '@mui/icons-material';
import { alpha, Box, Button, Chip, Container, Stack, Typography } from '@mui/material';
import type { ReactNode } from 'react';
import { Link as RouterLink } from 'react-router-dom';
import { NightCard, NightSectionTitle } from '../components';
import { LogoMark } from '../components/LogoMark';
import { generalContent } from '../content/general';
import { formatIqd, venueConfig } from '../config';
import { brand, night, pastel, radiusPx } from '../theme';
import bowlingWide from '../assets/venue/bowling-wide.png';

const schoolPrice = `${formatIqd(venueConfig.school.pricePerStudent)} ${venueConfig.school.currency}`;
const cardTones = [brand.sage, brand.gold, brand.forest];
const external = { target: '_blank', rel: 'noreferrer' } as const;

/** One half of the event block: the whole card is a link, and it lights up in its own colour on hover and focus. */
function AudienceCard({ to, icon, title, body, tone }: { to: string; icon: ReactNode; title: string; body: string; tone: string }) {
  return (
    <Box
      component={RouterLink}
      to={to}
      sx={{
        display: 'flex', alignItems: 'center', gap: { xs: 1.5, md: 2 }, p: { xs: 2, md: 3 }, height: '100%',
        bgcolor: night.surfaceRaised, border: `1px solid ${night.line}`, borderRadius: radiusPx.lg,
        color: 'text.primary', textDecoration: 'none',
        transition: 'border-color .2s ease, box-shadow .2s ease, transform .2s ease',
        '&:hover, &:focus-visible': { borderColor: tone, boxShadow: `0 0 24px ${alpha(tone, .28)}`, transform: 'translateY(-2px)' },
        '&:focus-visible': { outline: 'none' },
        '&:hover .arrow, &:focus-visible .arrow': { transform: 'translateX(-4px)' },
      }}
    >
      <Box aria-hidden sx={{ flexShrink: 0, width: 52, height: 52, borderRadius: radiusPx.md, display: 'grid', placeItems: 'center', color: tone, bgcolor: alpha(tone, .12), border: `1px solid ${alpha(tone, .4)}` }}>{icon}</Box>
      <Box sx={{ flex: 1, minWidth: 0 }}>
        <Typography sx={{ fontWeight: 800, fontSize: { xs: '1.05rem', md: '1.15rem' }, color: tone }}>{title}</Typography>
        <Typography sx={{ color: 'text.secondary', fontSize: '.95rem' }}>{body}</Typography>
      </Box>
      <ArrowBackRounded className="arrow" aria-hidden sx={{ color: tone, flexShrink: 0, transition: 'transform .2s ease' }} />
    </Box>
  );
}

/** Small English kicker, like the captions on The Mind's Instagram posts. */
function Kicker({ children }: { children: string }) {
  return <Typography sx={{ color: brand.gold, fontWeight: 800, letterSpacing: '.22em', fontSize: { xs: '.72rem', md: '.8rem' }, textTransform: 'uppercase', mb: 1 }}>{children}</Typography>;
}

export function HomePage() {
  return (
    <>
      {/* Hero: one big moody photo, sage-cream headline, glowing logo mark — the Instagram look. */}
      <Container maxWidth="lg" sx={{ pt: { xs: 2, md: 3 } }}>
        <Box sx={{ position: 'relative', overflow: 'hidden', borderRadius: radiusPx.lg, border: `1px solid ${night.line}`, minHeight: { xs: 540, md: 540 }, display: 'flex', alignItems: 'flex-end' }}>
          <Box component="img" src={bowlingWide} alt="صالة البولينج في ذا مايند" sx={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover', filter: 'saturate(.45) sepia(.35) brightness(.85)' }} />
          <Box aria-hidden sx={{ position: 'absolute', inset: 0, background: `linear-gradient(180deg, ${night.bg}33 0%, ${night.bg}99 45%, ${night.bg}F5 100%), linear-gradient(270deg, ${brand.forestDeep}AA 0%, transparent 65%)` }} />
          <Box sx={{ position: 'relative', p: { xs: 2.5, md: 4 }, width: '100%' }}>
            <LogoMark label="شعار ذا مايند" sx={{ mb: 2.5, height: { xs: 52, md: 68 } }} />
            <Kicker>The Mind · Café & Board Games</Kicker>
            <Typography variant="h1" sx={{ color: brand.sage, fontSize: { xs: '3.05rem', sm: '3.95rem', md: '5.4rem' }, lineHeight: 1, textShadow: '0 6px 30px #000A' }}>صنّاع الذكريات</Typography>
            <Typography sx={{ color: 'text.secondary', fontSize: { xs: '1.05rem', md: '1.2rem' }, mt: 2, maxWidth: 580 }}>بولينج، ألعاب طاولة، وقهوة على مهلكم. تعالوا العبوا ويه ناسكم، وخلّوا صباح المدرسة علينا.</Typography>
            <Stack direction="row" sx={{ flexWrap: 'wrap', gap: 1, mt: 3 }}>
              <Chip icon={<LocationOnRounded />} label="فرع زيونة" sx={{ '& .MuiChip-icon': { color: brand.gold } }} />
              <Chip label="بولينج" />
              <Chip label="بورد جيمز" />
              <Chip label="كوفي ولقمة" />
            </Stack>
            <Stack direction={{ xs: 'column', sm: 'row' }} spacing={1.5} sx={{ mt: 3 }}>
              <Button href={venueConfig.social.menu} {...external} variant="contained" size="large" startIcon={<MenuBookRounded />}>شوفوا المنيو</Button>
              <Button component={RouterLink} to="/school" variant="outlined" size="large">برنامج المدارس</Button>
            </Stack>
          </Box>
        </Box>
      </Container>

      {/* Event: the school bowling morning, with one door for schools and one for students. */}
      <Container maxWidth="lg" sx={{ pt: { xs: 6, md: 8 } }}>
        <Box sx={{ bgcolor: night.surface, border: `1px solid ${night.line}`, borderRadius: radiusPx.lg, p: { xs: 2.5, md: 4 }, boxShadow: (t) => `0 0 40px ${alpha(t.palette.primary.main, .08)}` }}>
          <Kicker>Event</Kicker>
          <Typography variant="h2" sx={{ fontSize: { xs: '1.75rem', md: '2.5rem' }, mb: 1 }}>صباح البولينج للمدارس</Typography>
          <Typography sx={{ color: 'text.secondary', maxWidth: 620 }}>سفرة صف كاملة: بولينج، ألعاب، فطور وجوائز. من الأحد للأربعاء، 9 الصبح.</Typography>
          <Stack direction="row" sx={{ flexWrap: 'wrap', gap: 1, mt: 2 }}>
            <Chip label={`${schoolPrice} للطالب`} sx={{ color: brand.gold, borderColor: alpha(brand.gold, .45) }} />
            <Chip label="دخول المعلمات مجاناً" />
          </Stack>
          <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', md: '1fr 1fr' }, gap: { xs: 2, md: 3 }, mt: { xs: 3, md: 4 } }}>
            <AudienceCard to="/school" icon={<SchoolRounded />} title="للمدارس والمعلمات" body="البرنامج، الأسعار، والحجز" tone={night.neon} />
            <AudienceCard to="/student" icon={<BackpackRounded />} title="للطلاب وأولياء الأمور" body="يومنا خطوة خطوة وورقة الموافقة" tone={pastel.lilac} />
          </Box>
        </Box>
      </Container>

      {/* What's here */}
      <Container maxWidth="lg" sx={{ py: { xs: 6, md: 8 } }}>
        <Kicker>Play · Sit · Stay</Kicker>
        <NightSectionTitle title="اختاروا جوّكم" subtitle="ساعة بولينج، لعبة جديدة، أو قعدة طويلة ويه ناسكم." />
        <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', md: 'repeat(3, 1fr)' }, gap: { xs: 2, md: 3 } }}>
          {generalContent.experiences.map((item, i) => <NightCard key={item.title} {...item} tone={cardTones[i % cardTones.length]} />)}
        </Box>
      </Container>

      {/* Mind day strip */}
      <Container maxWidth="lg">
        <Box sx={{ borderRadius: radiusPx.lg, border: `1px solid ${brand.forest}`, background: `linear-gradient(120deg, ${brand.forestDeep} 0%, #16241C 60%, #2A2212 100%)`, p: { xs: 2.5, md: 4 }, display: 'grid', gridTemplateColumns: { xs: '1fr', md: '1fr auto' }, gap: { xs: 2, md: 3 }, alignItems: 'center' }}>
          <Box>
            <Typography sx={{ fontWeight: 800, fontSize: { xs: '1.75rem', md: '2.5rem' }, lineHeight: 1.1, color: brand.cream }}>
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

      {/* Location */}
      <Box id="location" sx={{ py: { xs: 6, md: 8 }, scrollMarginTop: 100 }}>
        <Container maxWidth="lg">
          <Box sx={{ bgcolor: night.surface, border: `1px solid ${night.line}`, borderRadius: radiusPx.lg, overflow: 'hidden', display: 'grid', gridTemplateColumns: { xs: '1fr', md: '1fr 1.25fr' }, alignItems: 'stretch' }}>
            <Box sx={{ p: { xs: 2.5, md: 4 }, alignSelf: 'center' }}>
              <Kicker>Find us</Kicker>
              <Typography variant="h3" sx={{ fontSize: { xs: '1.6rem', md: '2.15rem' }, mb: 1 }}>نلتقي في ذا مايند</Typography>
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
              <Box className="map-cta" sx={{ position: 'absolute', insetInlineStart: 14, bottom: 14, display: 'inline-flex', alignItems: 'center', gap: .75, px: 2, py: 1, borderRadius: radiusPx.pill, bgcolor: night.bg, border: `1px solid ${brand.forest}`, fontWeight: 800, fontSize: '.95rem', transition: 'background-color .25s ease' }}>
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
