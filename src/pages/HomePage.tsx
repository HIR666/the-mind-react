import { sketchPaperSx } from '../theme/paper';
import { ArrowBackRounded, BackpackRounded, Instagram, LocationOnRounded, MenuBookRounded, PhoneRounded, SchoolRounded } from '@mui/icons-material';
import { Box, Button, Container, Stack, Typography } from '@mui/material';
import { Link as RouterLink } from 'react-router-dom';
import { MindCard, MindLabel, MindSection, MoodScope, CollectionArt } from '../components/Mind';
import { formatIqd, venueConfig } from '../config';
import { generalContent } from '../content/general';
import lounge from '../assets/venue/lounge.png';
const external = { target: '_blank', rel: 'noreferrer' } as const;
export function HomePage() {
  return <>
    <Container sx={{ pt: { xs: 4, md: 7 }, pb: { xs: 5, md: 8 } }}>
      <MindLabel>THE MIND / CAFÉ · BOARD GAMES · BOWLING</MindLabel>
      <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', md: '1fr 1fr' }, gap: { xs: 4, md: 6 }, alignItems: 'center' }}>
        <Box><Typography variant="h1" sx={{ fontSize: { xs: '3.8rem', md: '6.1rem' }, mb: 2 }}>صنّاع<br />الذكريات<span style={{ color: 'var(--mind-secondary)' }}>.</span></Typography><Typography color="text.secondary" sx={{ maxWidth: 470, fontSize: '1.1rem', mb: 3 }}>بولينج، ألعاب طاولة، وقهوة على مهلكم. تعالوا العبوا ويه ناسكم، وخلّوا صباح المدرسة علينا.</Typography><Button component={RouterLink} to="/menu" variant="contained" startIcon={<MenuBookRounded />}>شوفوا المنيو</Button><Typography sx={{ mt: 3, fontSize: '.8rem', color: 'text.secondary', display: 'flex', gap: .75, alignItems: 'center' }}><LocationOnRounded fontSize="small" />{venueConfig.address}</Typography></Box>
        <Box component="figure" sx={{ ...sketchPaperSx, m: 0, p: 1.5, bgcolor: 'background.paper', border: '2px solid', borderColor: 'var(--mind-borderStrong)', boxShadow: 'var(--mind-shadow)', transform: { md: 'rotate(-1deg)' } }}><Box component="img" src={lounge} alt="جلسات ذا مايند ورسومات الجدران في المكان" sx={{ width: '100%', height: { xs: 280, md: 390 }, objectFit: 'cover', display: 'block' }} /><Typography component="figcaption" sx={{ pt: 1.5, pb: .5, fontSize: '.75rem', display: 'flex', justifyContent: 'space-between' }}><span>قعدة، لعبة، ووقت إلكم.</span><span dir="ltr">ZIYOUNA / BAGHDAD</span></Typography></Box>
      </Box>
    </Container>
    <MindSection sx={{ borderTop: '1px solid', borderColor: 'divider' }}>
      <MindLabel>01 / اختاروا جوّكم</MindLabel><Typography variant="h2" sx={{ mb: 4 }}>كل جمعة إلها لعبة.</Typography>
      <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', md: 'repeat(3, minmax(0, 1fr))' }, gap: 3 }}>
        {generalContent.experiences.map((item, index) => <MindCard key={item.title}><Box sx={{ height: 150, mb: 2, bgcolor: 'accent.yellowSoft' }}><CollectionArt kind={index === 0 ? 'bowling' : index === 1 ? 'cards' : 'cafe'} /></Box><Typography variant="h3" sx={{ fontSize: '1.9rem', mb: 1 }}>{item.title}</Typography><Typography color="text.secondary" sx={{ flexGrow: 1, mb: 3 }}>{item.body}</Typography>{index < 2 ? <Button component={RouterLink} to={index === 0 ? '/bowling' : '/boardgames'} endIcon={<ArrowBackRounded />} sx={{ alignSelf: 'flex-start', px: 0 }}>استكشفوا {item.title}</Button> : <Button component={RouterLink} to="/menu" endIcon={<ArrowBackRounded />} sx={{ alignSelf: 'flex-start', px: 0 }}>شوفوا المنيو</Button>}</MindCard>)}
      </Box>
    </MindSection>
    <MoodScope mood="bowling"><MindSection>
      <MindLabel>THE MIND / AFTER DARK</MindLabel><Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', md: '1.3fr 1fr' }, gap: 4, alignItems: 'center' }}><Box><Typography variant="h2">صباح البولينج للمدارس</Typography><Typography color="text.secondary" sx={{ mt: 2, mb: 3 }}>سفرة صف كاملة: بولينج، ألعاب، فطور وجوائز. من الأحد للأربعاء، 9 الصبح.</Typography><Typography sx={{ color: 'secondary.main', fontWeight: 700 }}>{formatIqd(venueConfig.school.pricePerStudent)} {venueConfig.school.currency} للطالب · دخول المعلمات مجاناً</Typography></Box><Stack gap={2}><Button component={RouterLink} to="/school" variant="outlined" startIcon={<SchoolRounded />}>للمدارس والمعلمات — البرنامج، الأسعار، والحجز</Button><Button component={RouterLink} to="/student" variant="outlined" startIcon={<BackpackRounded />}>للطلاب وأولياء الأمور — يومنا وورقة الموافقة</Button></Stack></Box>
    </MindSection></MoodScope>
    <MindSection><Stack direction={{ xs: 'column', md: 'row' }} gap={3} justifyContent="space-between" alignItems={{ md: 'center' }}><Box><MindLabel>EVERY DAY IS A MIND DAY</MindLabel><Typography variant="h2">خلّينا على تواصل.</Typography><Typography color="text.secondary" sx={{ mt: 1 }}>بطولات ألعاب، سهرات بولينج، ومنيو كامل للفطور والقهوة والحلو. شوفوا الجديد أول بأول على حسابنا.</Typography></Box><Button href={venueConfig.social.instagram} {...external} variant="outlined" startIcon={<Instagram />} sx={{ flexShrink: 0 }}><bdi>{venueConfig.social.instagramHandle}</bdi></Button></Stack></MindSection>
    <MindSection id="location" sx={{ pt: 0, scrollMarginTop: 100 }}><Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', md: '1fr 1.2fr' }, border: '2px solid', borderColor: 'var(--mind-borderStrong)', bgcolor: 'background.paper', boxShadow: 'var(--mind-shadow)' }}><Box sx={{ p: { xs: 3, md: 5 }, alignSelf: 'center' }}><MindLabel>03 / FIND US</MindLabel><Typography variant="h3" sx={{ mb: 2 }}>نلتقي في ذا مايند</Typography><Typography color="text.secondary">{venueConfig.address}</Typography><Button href={`tel:+${venueConfig.whatsappNumber}`} startIcon={<PhoneRounded />} sx={{ px: 0, my: 1 }}><bdi>{venueConfig.phoneDisplay}</bdi></Button><Box><Button href={venueConfig.mapLink} {...external} variant="outlined" startIcon={<LocationOnRounded />}>افتح الاتجاهات</Button></Box></Box><Box component="iframe" src={venueConfig.mapEmbed} title="موقع ذا مايند على الخريطة" loading="lazy" referrerPolicy="no-referrer-when-downgrade" sx={{ width: '100%', minHeight: 320, height: '100%', border: 0 }} /></Box></MindSection>
  </>;
}
