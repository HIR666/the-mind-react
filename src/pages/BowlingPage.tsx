import { Box, Button, Container, Stack, Typography } from '@mui/material';
import { Link as RouterLink } from 'react-router-dom';
import { MindCard, MindLabel, MindSection } from '../components/Mind';
import { venueConfig } from '../config';
import { HeroCarousel } from '../components/HeroCarousel';
import { bowlingPageSlides } from '../content/bowlingSlides';
export function BowlingPage() {
  return <>
    {/* Hero: the venue carousel full width, with the page text over a dark overlay. */}
    <Container sx={{ pt: { xs: 2, md: 3 } }}>
      <Box sx={{ position: 'relative', overflow: 'hidden', borderRadius: '6px', border: '1px solid', borderColor: 'divider', minHeight: { xs: 520, md: 560 }, display: 'flex', alignItems: 'flex-end' }}>
        <HeroCarousel slides={bowlingPageSlides} fill effect="fade" controls="none" waitForClips={false} />
        <Box aria-hidden sx={{ position: 'absolute', inset: 0, pointerEvents: 'none', background: 'linear-gradient(180deg, rgba(10,10,18,.15) 0%, rgba(10,10,18,.55) 45%, rgba(10,10,18,.92) 100%), linear-gradient(270deg, rgba(0,0,0,.45) 0%, transparent 65%)' }} />
        <Box sx={{ position: 'relative', p: { xs: 2.5, md: 5 }, pb: { xs: 9, md: 12 }, width: '100%', pointerEvents: 'none', color: '#fff' }}>
          <MindLabel>THE MIND / BOWLING — AFTER DARK</MindLabel>
          <Typography variant="h1" sx={{ fontSize: { xs: '3rem', md: '5.2rem' }, lineHeight: 1.05, color: '#fff', textShadow: '0 2px 18px rgba(0,0,0,.5)' }}>الجمعة تصير<br />أحلى على الممر.</Typography>
          <Typography sx={{ mt: 2, maxWidth: 520, color: 'rgba(255,255,255,.85)', fontSize: { xs: '1rem', md: '1.15rem' } }}>ممرات نيون، تحديات، ووقت حلو للأصدقاء والعائلة. هذا جوّ ذا مايند بعد ما تشتغل أضواء البولينج.</Typography>
          
        </Box>
        <Typography variant="body2" sx={{ position: 'absolute', bottom: { xs: 16, md: 24 }, insetInline: { xs: 20, md: 40 }, color: 'rgba(255,255,255,.7)', pointerEvents: 'none' }}>📍 ذا مايند · {venueConfig.address}</Typography>
      </Box>
    </Container>
    <MindSection><Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', md: '1fr 1fr' }, gap: 3 }}><MindCard><MindLabel>01 / زيارتكم</MindLabel><Typography variant="h3">نلتقي على الممر</Typography><Typography color="text.secondary" sx={{ my: 2 }}>للاستفسار عن البولينج وتفاصيل زيارتكم، تواصلوا ويانا.</Typography><Stack direction="row" useFlexGap flexWrap="wrap" gap={2}><Button href={`tel:+${venueConfig.whatsappNumber}`} variant="contained"><bdi>{venueConfig.phoneDisplay}</bdi></Button><Button component={RouterLink} to="/#location" variant="outlined">الموقع والاتجاهات</Button></Stack></MindCard><MindCard><MindLabel>02 / برنامج المدارس</MindLabel><Typography variant="h3" dir="ltr" sx={{ textAlign: 'right' }}>Morning Mind Trip</Typography><Typography color="text.secondary" sx={{ my: 2 }}>البرنامج، تفاصيل رحلة الصف، وطلب موعد من مكان واحد.</Typography><Button component={RouterLink} to="/school" variant="outlined" sx={{ alignSelf: 'flex-start' }}>شوفوا البرنامج</Button></MindCard></Box></MindSection>
  </>;
}
