import { ExpandMoreRounded, ShieldRounded, WhatsApp } from '@mui/icons-material';
import { Accordion, AccordionDetails, AccordionSummary, Box, Button, Chip, Container, Stack, Typography } from '@mui/material';
import { CTAButton, InfoCard, PageHero, PhotoGallery, PriceCard, SectionHeader } from '../../components';
import { schoolContent } from '../../content/school';
import { venueConfig } from '../../config';
import lanes from '../../assets/venue/lanes.png';
import lounge from '../../assets/venue/lounge.png';
import balls from '../../assets/venue/balls.png';

const tones = ['mint', 'purple', 'yellow', 'peach'] as const;

export function SchoolHomePage() {
  return (
    <>
      <PageHero {...schoolContent.hero} actions={<><CTAButton to="/school/book">اطلبوا موعد للصف</CTAButton><Button component="a" href="#package" variant="outlined">تفاصيل الباقة</Button></>} visual={<PhotoGallery photos={[{ src: lanes, alt: 'ممرات بولينج ذا مايند' }, { src: lounge, alt: 'منطقة جلوس الطلاب' }, { src: balls, alt: 'كرات البولينج المجهزة' }]} />} />

      <Container maxWidth="lg" sx={{ mt: { xs: -4, md: -6 }, position: 'relative', zIndex: 1 }}>
        <Stack direction={{ xs: 'column', md: 'row' }} spacing={1.5} sx={{ bgcolor: 'primary.main', color: 'primary.contrastText', borderRadius: 4, p: 2.5, justifyContent: 'space-around' }}>
          <Chip icon={<ShieldRounded />} label="منطقة محجوزة وآمنة" sx={{ color: 'primary.contrastText', '& .MuiChip-icon': { color: 'accent.yellow' } }} />
          <Chip label={venueConfig.school.hours} sx={{ color: 'primary.contrastText' }} />
          <Chip label={venueConfig.school.days} sx={{ color: 'primary.contrastText' }} />
        </Stack>
      </Container>

      <Box sx={{ py: { xs: 9, md: 14 } }}>
        <Container maxWidth="lg">
          <SectionHeader eyebrow="مو بس طلعة" title="ليش البرنامج ينجح ويا الصف؟" description="صباح ممتع للطلاب، ومرتب وواضح للإدارة والكادر." />
          <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', sm: '1fr 1fr', lg: 'repeat(4, 1fr)' }, gap: 3 }}>
            {schoolContent.benefits.map((item, index) => <InfoCard key={item.title} {...item} tone={tones[index]} />)}
          </Box>
        </Container>
      </Box>

      <Box id="package" sx={{ py: { xs: 8, md: 12 }, bgcolor: 'accent.purpleSoft', scrollMarginTop: 100 }}>
        <Container maxWidth="lg">
          <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', md: '.8fr 1.2fr' }, gap: { xs: 5, md: 8 }, alignItems: 'center' }}>
            <Box><Typography variant="h2" sx={{ fontSize: { xs: '2.2rem', md: '3.5rem' }, mb: 2 }}>كلشي محسوب من البداية.</Typography><Typography color="text.secondary" sx={{ mb: 3 }}>السعر والوقت والمحتويات واضحة، وتكدرون تشوفون البرنامج التفصيلي قبل تأكيد الموعد.</Typography><CTAButton to="/school/program" variant="outlined">البرنامج خطوة بخطوة</CTAButton></Box>
            <PriceCard included={schoolContent.included} />
          </Box>
        </Container>
      </Box>

      <Box sx={{ py: { xs: 8, md: 12 } }}>
        <Container maxWidth="lg">
          <SectionHeader eyebrow="سلامة ولوجستيات" title="رحلة مريحة من أول اتصال" />
          <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', md: '1fr 1fr' }, gap: 3, mb: 8 }}>
            {schoolContent.logistics.map((item, index) => <InfoCard key={item.title} icon={['👩‍🏫','👟','🚌','🥪'][index]} title={item.title} body={item.body} tone={tones[index]} />)}
          </Box>
          <SectionHeader title="أسئلة تنسأل هواي" />
          <Box sx={{ maxWidth: 850, mx: 'auto' }}>
            {schoolContent.faqs.map((item) => <Accordion key={item.q}><AccordionSummary expandIcon={<ExpandMoreRounded />}><Typography variant="h6">{item.q}</Typography></AccordionSummary><AccordionDetails><Typography color="text.secondary">{item.a}</Typography></AccordionDetails></Accordion>)}
          </Box>
        </Container>
      </Box>

      <Box sx={{ bgcolor: 'accent.orange', py: { xs: 7, md: 9 } }}>
        <Container maxWidth="md" sx={{ textAlign: 'center' }}><Typography variant="h2" sx={{ fontSize: { xs: '2.15rem', md: '3.5rem' } }}>جاهزين نرتّب صباح صفكم؟</Typography><Typography sx={{ my: 2 }}>أرسلوا التفاصيل، ونراجع وياكم اليوم والعدد على واتساب.</Typography><CTAButton to="/school/book" startIcon={<WhatsApp />}>ابدأوا طلب الحجز</CTAButton></Container>
      </Box>
    </>
  );
}
