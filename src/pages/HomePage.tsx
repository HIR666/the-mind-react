import { LocationOnRounded, PhoneRounded } from '@mui/icons-material';
import { Box, Button, Chip, Container, Stack, Typography } from '@mui/material';
import { Link as RouterLink } from 'react-router-dom';
import { CTAButton, NeonEyebrow, NightCard, NightSectionTitle } from '../components';
import { generalContent } from '../content/general';
import { formatIqd, venueConfig } from '../config';
import { night } from '../theme';
import bowlingWide from '../assets/venue/bowling-wide.png';
import lounge from '../assets/venue/lounge.png';

const schoolPrice = `${formatIqd(venueConfig.school.pricePerStudent)} ${venueConfig.school.currency}`;

export function HomePage() {
  return (
    <>
      {/* Hero: one big photo with the text laid over a dark gradient (same look as /school). */}
      <Container maxWidth="lg" sx={{ pt: { xs: 2, md: 3 } }}>
        <Box sx={{ position: 'relative', overflow: 'hidden', borderRadius: { xs: '24px', md: '32px' }, border: `1px solid ${night.line}`, minHeight: { xs: 600, md: 620 }, display: 'flex', alignItems: 'flex-end' }}>
          <Box component="img" src={bowlingWide} alt="صالة البولينج المضيئة في ذا مايند" sx={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover' }} />
          <Box aria-hidden sx={{ position: 'absolute', inset: 0, background: `linear-gradient(180deg, ${night.bg}14 0%, ${night.bg}8C 45%, ${night.bg}F2 100%), linear-gradient(270deg, #1B124799 0%, transparent 60%)` }} />
          <Box sx={{ position: 'relative', p: { xs: 3, md: 5 }, width: '100%' }}>
            <NeonEyebrow>بولينج · ألعاب · كوفي</NeonEyebrow>
            <Typography variant="h1" sx={{ fontSize: { xs: '3.1rem', sm: '4rem', md: '5.4rem' }, lineHeight: 1.05 }}>
              المكان اللي{' '}
              <Box component="span" sx={{ color: night.neon, textShadow: night.textGlow }}>يجمعكم</Box>
            </Typography>
            <Typography sx={{ color: 'text.secondary', fontSize: { xs: '1.05rem', md: '1.2rem' }, mt: 1.5, maxWidth: 560 }}>تعالوا للّعب، القعدة، وضحكة تصير ذكرى. وخلّوا صباح المدرسة علينا.</Typography>
            <Stack direction="row" sx={{ flexWrap: 'wrap', gap: 1, mt: 3 }}>
              <Chip icon={<LocationOnRounded />} label="فرع زيونة" sx={{ '& .MuiChip-icon': { color: night.neon } }} />
              <Chip label="بولينج نيون" />
              <Chip label="بورد جيمز" />
              <Chip label="كوفي ولقمة" />
            </Stack>
            <Stack direction={{ xs: 'column', sm: 'row' }} spacing={1.5} sx={{ mt: 4 }}>
              <CTAButton to="/school" size="large">برنامج المدارس</CTAButton>
              <Button href={venueConfig.mapLink} target="_blank" rel="noreferrer" variant="outlined" size="large" startIcon={<LocationOnRounded />}>افتح الخريطة</Button>
            </Stack>
          </Box>
        </Box>
      </Container>

      {/* What's here */}
      <Container maxWidth="lg" sx={{ py: { xs: 8, md: 11 } }}>
        <NightSectionTitle eyebrow="كلشي بمكان واحد" title="اختاروا جوّكم" subtitle="ساعة بولينج، لعبة جديدة، أو قعدة طويلة ويه ناسكم." />
        <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', md: 'repeat(3, 1fr)' }, gap: 2 }}>
          {generalContent.experiences.map((item) => <NightCard key={item.title} {...item} />)}
        </Box>
      </Container>

      {/* Schools promo */}
      <Container maxWidth="lg">
        <Box sx={{ borderRadius: '28px', border: `1px solid ${night.neonDeep}`, overflow: 'hidden', display: 'grid', gridTemplateColumns: { xs: '1fr', md: '1.1fr .9fr' }, background: `linear-gradient(110deg, ${night.neonDeep}CC 0%, #10201B 55%, #2A0F22 100%)` }}>
          <Box sx={{ p: { xs: 3, md: 5 }, alignSelf: 'center' }}>
            <NeonEyebrow>جديد للمدارس</NeonEyebrow>
            <Typography variant="h2" sx={{ fontSize: { xs: '2rem', md: '2.9rem' }, mb: 1.5 }}>صباح البولينج للصفوف</Typography>
            <Typography sx={{ color: 'text.secondary', mb: 2.5 }}>الصالة كلها للصف الصبح، كابتن ويه الأطفال، وجبة ومشروب. الإدارة تعرف كل التفاصيل قبل اليوم.</Typography>
            <Typography sx={{ fontWeight: 800, fontSize: { xs: '2.2rem', md: '3rem' }, color: night.neon, textShadow: night.textGlow, lineHeight: 1.2 }}>{schoolPrice}<Box component="span" sx={{ fontSize: '1rem', color: 'text.secondary', textShadow: 'none', mx: 1 }}>للطالب</Box></Typography>
            <Stack direction={{ xs: 'column', sm: 'row' }} spacing={1.5} sx={{ mt: 3 }}>
              <CTAButton to="/school">شوفوا البرنامج</CTAButton>
              <Button component={RouterLink} to="/school/book" variant="outlined">اطلبوا موعد</Button>
            </Stack>
          </Box>
          <Box component="img" src={lounge} alt="جلسات الانتظار الملونة في ذا مايند" loading="lazy" sx={{ width: '100%', height: '100%', minHeight: { xs: 240, md: 420 }, objectFit: 'cover', display: 'block', transform: 'scale(1.05)' }} />
        </Box>
      </Container>

      {/* Location */}
      <Box id="location" sx={{ py: { xs: 8, md: 11 }, scrollMarginTop: 100 }}>
        <Container maxWidth="lg">
          <Box sx={{ bgcolor: night.surface, border: `1px solid ${night.line}`, borderRadius: '24px', p: { xs: 3, md: 5 }, display: 'grid', gridTemplateColumns: { xs: '1fr', md: '1fr auto' }, gap: 3, alignItems: 'center' }}>
            <Box>
              <NeonEyebrow>الموقع</NeonEyebrow>
              <Typography variant="h3" sx={{ fontSize: { xs: '1.8rem', md: '2.4rem' }, mb: 1 }}>نلتقي في ذا مايند</Typography>
              <Typography color="text.secondary">{venueConfig.address}</Typography>
              <Typography color="text.secondary" sx={{ display: 'flex', alignItems: 'center', gap: 1 }}><PhoneRounded fontSize="small" sx={{ color: night.neon }} /><Box component="span" dir="ltr">{venueConfig.phoneDisplay}</Box></Typography>
            </Box>
            <Button href={venueConfig.mapLink} target="_blank" rel="noreferrer" variant="contained" size="large" startIcon={<LocationOnRounded />}>الاتجاهات</Button>
          </Box>
        </Container>
      </Box>
    </>
  );
}
