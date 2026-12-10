import { LocationOnRounded } from '@mui/icons-material';
import { Box, Button, Container, Stack, Typography } from '@mui/material';
import { keyframes } from '@emotion/react';
import { CTAButton, InfoCard, PhotoGallery, SectionHeader } from '../components';
import { generalContent } from '../content/general';
import { venueConfig } from '../config';
import lanes from '../assets/venue/lanes.png';
import lounge from '../assets/venue/lounge.png';
import bowlingWide from '../assets/venue/bowling-wide.png';
import balls from '../assets/venue/balls.png';

const float = keyframes`0%,100%{transform:translateY(0) rotate(-2deg)}50%{transform:translateY(-10px) rotate(2deg)}`;
const tones = ['mint', 'purple', 'yellow'] as const;

export function HomePage() {
  return (
    <>
      <Box sx={{ bgcolor: 'primary.main', color: 'primary.contrastText', minHeight: { md: 'calc(100vh - 82px)' }, display: 'grid', alignItems: 'center', py: { xs: 6, md: 8 }, overflow: 'hidden' }}>
        <Container maxWidth="xl">
          <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', md: '.9fr 1.1fr' }, gap: { xs: 5, md: 8 }, alignItems: 'center' }}>
            <Box>
              <Typography sx={{ color: 'accent.yellow', fontWeight: 800, mb: 1 }}>بولينج · ألعاب · كوفي</Typography>
              <Typography variant="h1" sx={{ fontSize: { xs: '3rem', sm: '4.2rem', md: '6rem' }, maxWidth: 700 }}>المكان اللي<br />يجمعكم.</Typography>
              <Typography sx={{ fontSize: { xs: '1.1rem', md: '1.3rem' }, opacity: .82, maxWidth: 580, mt: 2 }}>تعالوا للّعب، القعدة، وضحكة تصير ذكرى. وخلّوا صباح المدرسة علينا.</Typography>
              <Stack direction={{ xs: 'column', sm: 'row' }} spacing={1.5} sx={{ mt: 4 }}>
                <CTAButton to="/school" sx={{ bgcolor: 'accent.orange', color: 'primary.main', '&:hover': { bgcolor: 'accent.yellow' } }}>برنامج المدارس</CTAButton>
                <Button href={venueConfig.mapLink} target="_blank" rel="noreferrer" variant="outlined" color="inherit" startIcon={<LocationOnRounded />}>افتح الخريطة</Button>
              </Stack>
            </Box>
            <Box sx={{ position: 'relative', animation: `${float} 6s ease-in-out infinite` }}>
              <Box component="img" src={lanes} alt="ممرات البولينج المضيئة في ذا مايند" sx={{ width: '100%', display: 'block', borderRadius: 6, border: 3, borderColor: 'accent.yellow', boxShadow: 1, transform: 'rotate(-1.5deg)' }} />
              <Box sx={{ position: 'absolute', insetInlineStart: { xs: -8, md: -28 }, bottom: { xs: -20, md: 28 }, bgcolor: 'accent.pink', color: 'primary.main', border: 3, borderColor: 'primary.main', borderRadius: 20, px: 2.5, py: 1.2, fontWeight: 800, fontSize: { xs: '1rem', md: '1.25rem' }, transform: 'rotate(4deg)' }}>ذكريات تبقى ✦</Box>
            </Box>
          </Box>
        </Container>
      </Box>

      <Box sx={{ py: { xs: 8, md: 14 } }}>
        <Container maxWidth="lg">
          <SectionHeader eyebrow="كلشي بمكان واحد" title="اختاروا جوّكم" description="ساعة بولينج، لعبة جديدة، أو قعدة طويلة ويه ناسكم." />
          <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', md: 'repeat(3, 1fr)' }, gap: 3 }}>
            {generalContent.experiences.map((item, index) => <InfoCard key={item.title} {...item} tone={tones[index]} />)}
          </Box>
        </Container>
      </Box>

      <Box sx={{ py: { xs: 8, md: 12 }, bgcolor: 'accent.mint' }}>
        <Container maxWidth="lg">
          <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', md: '.85fr 1.15fr' }, alignItems: 'center', gap: 6 }}>
            <Box>
              <Typography sx={{ color: 'secondary.main', fontWeight: 800, mb: 1 }}>جديد للمدارس ⭐</Typography>
              <Typography variant="h2" sx={{ fontSize: { xs: '2.25rem', md: '3.6rem' }, mb: 2 }}>صباح بولينج مرتب من الباب للباب.</Typography>
              <Typography color="text.secondary" sx={{ mb: 3 }}>صالة هادئة، كابتن ويه الأطفال، وجبة، وتحدّي فرق. الإدارة تعرف كل التفاصيل قبل اليوم والطلاب يعرفون شكد راح يستانسون.</Typography>
              <Stack direction={{ xs: 'column', sm: 'row' }} spacing={1.5}>
                <CTAButton to="/school">شوفوا البرنامج</CTAButton>
                <Button component="a" href="/school/book" variant="outlined">اطلبوا موعد</Button>
              </Stack>
            </Box>
            <PhotoGallery photos={[{ src: bowlingWide, alt: 'منطقة البولينج في ذا مايند' }, { src: lounge, alt: 'جلسات الانتظار الملونة' }, { src: balls, alt: 'كرات البولينج' }]} />
          </Box>
        </Container>
      </Box>

      <Box id="location" sx={{ py: { xs: 8, md: 12 }, scrollMarginTop: 100 }}>
        <Container maxWidth="lg">
          <Box sx={{ bgcolor: 'accent.yellowSoft', border: 3, borderColor: 'primary.main', borderRadius: 5, p: { xs: 3, md: 6 }, display: 'grid', gridTemplateColumns: { xs: '1fr', md: '1fr auto' }, gap: 3, alignItems: 'center', boxShadow: 4 }}>
            <Box><Typography variant="h3" sx={{ mb: 1 }}>نلتقي في ذا مايند</Typography><Typography color="text.secondary">{venueConfig.address}<br />للحجز والاستفسار: {venueConfig.phoneDisplay}</Typography></Box>
            <Button href={venueConfig.mapLink} target="_blank" rel="noreferrer" variant="contained" startIcon={<LocationOnRounded />}>الاتجاهات</Button>
          </Box>
        </Container>
      </Box>
    </>
  );
}
