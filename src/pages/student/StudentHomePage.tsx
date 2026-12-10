import { Box, Button, Container, Stack, Typography } from '@mui/material';
import { useEffect, useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { CTAButton, InfoCard, PageHero, SectionHeader } from '../../components';
import { studentContent } from '../../content/student';
import { venueConfig } from '../../config';
import balls from '../../assets/venue/balls.png';

function getRemaining(date: string) {
  const difference = Math.max(0, new Date(`${date}T09:00:00`).getTime() - Date.now());
  return { days: Math.floor(difference / 86400000), hours: Math.floor((difference / 3600000) % 24), minutes: Math.floor((difference / 60000) % 60) };
}

export function StudentHomePage() {
  const [params] = useSearchParams();
  const tripDate = params.get('date') || venueConfig.school.defaultTripDate;
  const [remaining, setRemaining] = useState(() => getRemaining(tripDate));
  useEffect(() => { const timer = window.setInterval(() => setRemaining(getRemaining(tripDate)), 60000); return () => window.clearInterval(timer); }, [tripDate]);
  const dateLabel = useMemo(() => new Intl.DateTimeFormat('ar-IQ', { dateStyle: 'long' }).format(new Date(`${tripDate}T09:00:00`)), [tripDate]);
  const tones = ['purple', 'yellow', 'pink', 'sky'] as const;

  return (
    <>
      <PageHero playful {...studentContent.hero} actions={<><CTAButton to="/student/day">شنو راح نسوي؟</CTAButton><Button component="a" href="/student/permission" variant="outlined">ورقة ولي الأمر</Button></>} visual={<Box component="img" src={balls} alt="كرات بولينج ملونة" sx={{ width: '100%', borderRadius: 6, border: 3, borderColor: 'primary.main', boxShadow: 4, transform: 'rotate(-2deg)' }} />} />
      <Box sx={{ py: { xs: 7, md: 10 }, bgcolor: 'primary.main', color: 'primary.contrastText' }}>
        <Container maxWidth="md" sx={{ textAlign: 'center' }}><Typography variant="h5" sx={{ color: 'accent.yellow', mb: 1 }}>موعد السفرة: {dateLabel}</Typography><Typography variant="h2" sx={{ fontSize: { xs: '2rem', md: '3rem' }, mb: 3 }}>باقي على اللعب</Typography><Stack direction="row" justifyContent="center" spacing={{ xs: 1, sm: 2 }}>{Object.entries({ يوم: remaining.days, ساعة: remaining.hours, دقيقة: remaining.minutes }).map(([label,value])=><Box key={label} sx={{ bgcolor: 'accent.purple', minWidth: { xs: 88, sm: 130 }, borderRadius: 4, p: { xs: 1.5, sm: 2.5 }, border: 2, borderColor: 'accent.yellow' }}><Typography variant="h3">{value}</Typography><Typography>{label}</Typography></Box>)}</Stack></Container>
      </Box>
      <Box sx={{ py: { xs: 8, md: 12 } }}><Container maxWidth="lg"><SectionHeader eyebrow="خطتنا الحلوة" title="اللعبة تبدأ من هنا" /><Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr 1fr', md: 'repeat(4, 1fr)' }, gap: { xs: 2, md: 3 } }}>{studentContent.activities.map((item,index)=><InfoCard key={item.title} {...item} tone={tones[index]} />)}</Box></Container></Box>
      <Box sx={{ py: { xs: 8, md: 10 }, bgcolor: 'accent.yellowSoft' }}><Container maxWidth="md"><SectionHeader eyebrow="قوانين الأبطال" title="نلعب ونحافظ على بعض" /><Box sx={{ display: 'grid', gap: 2 }}>{studentContent.rules.map((rule,index)=><Box key={rule} sx={{ bgcolor: 'background.paper', border: 2, borderColor: 'primary.main', borderRadius: 4, p: 2.5, display: 'flex', gap: 2, alignItems: 'center', boxShadow: 4 }}><Box sx={{ bgcolor: 'accent.orange', borderRadius: 10, minWidth: 40, height: 40, display: 'grid', placeItems: 'center', fontWeight: 800 }}>{index+1}</Box><Typography variant="h6">{rule}</Typography></Box>)}</Box></Container></Box>
    </>
  );
}
