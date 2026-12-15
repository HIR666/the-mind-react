import { ContentIcon } from '../../components/ContentIcon';
import { MoodScope } from '../../components/Mind';
import { Box, Button, Chip, Container, Stack, Typography } from '@mui/material';
import { useEffect, useMemo, useState } from 'react';
import { Link as RouterLink, useSearchParams } from 'react-router-dom';
import { CTAButton, NeonEyebrow, NightCard, NightSectionTitle } from '../../components';
import { studentContent } from '../../content/student';
import { venueConfig } from '../../config';
import { fonts, radiusPx } from '../../theme';
import { ink as night } from '../../theme/moods';
import lanes from '../../assets/venue/lanes.png';

const pastelGradient = `linear-gradient(90deg, ${'var(--mind-accent)'}, ${'var(--mind-accent)'} 50%, ${'var(--mind-accent)'})`;
const ruleTones = ['var(--mind-accent)', 'var(--mind-accent)', 'var(--mind-accent)', 'var(--mind-accent)', 'var(--mind-accent)', 'var(--mind-accent)'];

function getRemaining(date: string) {
  const difference = Math.max(0, new Date(`${date}T09:00:00`).getTime() - Date.now());
  return { days: Math.floor(difference / 86400000), hours: Math.floor((difference / 3600000) % 24), minutes: Math.floor((difference / 60000) % 60) };
}

export function StudentHomePage() {
  const [params] = useSearchParams();
  const tripDate = params.get('date') || venueConfig.school.defaultTripDate;
  const [remaining, setRemaining] = useState(() => getRemaining(tripDate));
  useEffect(() => { const timer = window.setInterval(() => setRemaining(getRemaining(tripDate)), 60000); return () => window.clearInterval(timer); }, [tripDate]);
  const dateLabel = useMemo(() => new Intl.DateTimeFormat('ar-IQ-u-nu-latn', { dateStyle: 'long' }).format(new Date(`${tripDate}T09:00:00`)), [tripDate]);
  const { hero } = studentContent;
  const countdown = [
    { label: 'يوم', value: remaining.days, tone: 'var(--mind-accent)' },
    { label: 'ساعة', value: remaining.hours, tone: 'var(--mind-accent)' },
    { label: 'دقيقة', value: remaining.minutes, tone: 'var(--mind-accent)' },
  ];

  return (
    <>
      {/* Hero: one big photo with text over it, same frame as the school page, pastel accents. */}
      <MoodScope mood="bowling"><Container maxWidth="lg" sx={{ pt: { xs: 2, md: 3 } }}>
        <Box sx={{ position: 'relative', overflow: 'hidden', borderRadius: radiusPx.lg, border: `1px solid ${night.line}`, minHeight: { xs: 520, md: 520 }, display: 'flex', alignItems: 'flex-end' }}>
          <Box component="img" src={lanes} alt="ممرات البولينج في ذا مايند" sx={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover' }} />
          <Box aria-hidden sx={{ position: 'absolute', inset: 0, background: `linear-gradient(180deg, color-mix(in srgb, ${night.bg} 10%, transparent) 0%, color-mix(in srgb, ${night.bg} 60%, transparent) 45%, color-mix(in srgb, ${night.bg} 95%, transparent) 100%), linear-gradient(270deg, #2B1F5C99 0%, transparent 60%)` }} />
          <Box sx={{ position: 'absolute', top: { xs: 16, md: 28 }, insetInlineStart: { xs: 16, md: 28 }, bgcolor: 'var(--mind-accent)', color: night.bg, borderRadius: radiusPx.pill, px: 2.5, py: 1, fontFamily: fonts.display, fontWeight: 800, fontSize: { xs: '1rem', md: '1.2rem' }, transform: 'rotate(-6deg)', boxShadow: `0 0 26px color-mix(in srgb, ${'var(--mind-accent)'} 40%, transparent)` }}>{hero.sticker}</Box>
          <Box sx={{ position: 'relative', p: { xs: 2.5, md: 4 }, width: '100%' }}>
            <Chip label={hero.eyebrow} sx={{ bgcolor: `color-mix(in srgb, ${'var(--mind-accent)'} 13%, transparent)`, borderColor: `color-mix(in srgb, ${'var(--mind-accent)'} 40%, transparent)`, color: 'var(--mind-accent)', mb: 2 }} />
            <Typography variant="h1" sx={{ fontSize: { xs: '2.95rem', sm: '3.8rem', md: '5rem' }, lineHeight: 1.05 }}>
              {hero.titleLead}{' '}
              <Box component="span" sx={{ background: pastelGradient, WebkitBackgroundClip: 'text', backgroundClip: 'text', color: 'transparent', filter: `drop-shadow(0 0 18px color-mix(in srgb, ${'var(--mind-accent)'} 33%, transparent))` }}>{hero.titleGlow}</Box>
            </Typography>
            <Typography sx={{ color: 'text.secondary', fontSize: { xs: '1.05rem', md: '1.2rem' }, mt: 1.5, maxWidth: 560 }}>{hero.description}</Typography>
            <Stack direction="row" sx={{ flexWrap: 'wrap', gap: 1, mt: 3 }}>
              <Chip label={venueConfig.school.hours} sx={{ borderColor: `color-mix(in srgb, ${'var(--mind-accent)'} 33%, transparent)` }} />
              <Chip label="فرع زيونة" sx={{ borderColor: `color-mix(in srgb, ${'var(--mind-accent)'} 33%, transparent)` }} />
              <Chip label="ويه معلماتكم" sx={{ borderColor: `color-mix(in srgb, ${'var(--mind-accent)'} 33%, transparent)` }} />
            </Stack>
            <Stack direction={{ xs: 'column', sm: 'row' }} spacing={1.5} sx={{ mt: 3 }}>
              <CTAButton to="/student/day" size="large">شنو راح نسوي؟</CTAButton>
              <Button component={RouterLink} to="/student/permission" variant="outlined" size="large">ورقة ولي الأمر</Button>
            </Stack>
          </Box>
        </Box>
      </Container></MoodScope>

      {/* Countdown */}
      <Container maxWidth="lg" sx={{ pt: { xs: 6, md: 8 } }}>
        <Box sx={{ textAlign: 'center', bgcolor: night.surface, border: `1px solid ${night.line}`, borderRadius: radiusPx.lg, p: { xs: 2.5, md: 4 } }}>
          <NeonEyebrow>موعد السفرة: {dateLabel}</NeonEyebrow>
          <Typography variant="h2" sx={{ fontSize: { xs: '1.8rem', md: '2.5rem' }, mb: 3 }}>باقي على اللعب</Typography>
          <Stack direction="row" justifyContent="center" spacing={{ xs: 1.25, sm: 2 }}>
            {countdown.map((item) => (
              <Box key={item.label} sx={{ minWidth: { xs: 92, sm: 130 }, borderRadius: radiusPx.md, p: { xs: 1.5, sm: 2.5 }, bgcolor: `color-mix(in srgb, ${item.tone} 8%, transparent)`, border: `1px solid color-mix(in srgb, ${item.tone} 40%, transparent)` }}>
                <Typography variant="h3" sx={{ color: item.tone, textShadow: `0 0 18px color-mix(in srgb, ${item.tone} 40%, transparent)` }}>{item.value}</Typography>
                <Typography sx={{ color: 'text.secondary' }}>{item.label}</Typography>
              </Box>
            ))}
          </Stack>
        </Box>
      </Container>

      {/* Levels from the flyer */}
      <Container maxWidth="lg" sx={{ py: { xs: 6, md: 8 } }}>
        <NightSectionTitle eyebrow="جاهز تلعب؟" title="شنو ينتظرك؟" />
        <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', sm: '1fr 1fr', md: 'repeat(4, 1fr)' }, gap: { xs: 2, md: 3 } }}>
          {studentContent.levels.map((item) => <NightCard key={item.tag} icon={item.icon} title={item.title} body={item.body} tag={item.tag} tone={'var(--mind-accent)'} />)}
        </Box>
      </Container>

      {/* Champions board */}
      <Container maxWidth="lg">
        <Box sx={{ display: 'flex', gap: { xs: 2, md: 3 }, alignItems: 'center', borderRadius: radiusPx.lg, border: `1px solid ${'var(--mind-accent)'}`, p: { xs: 2.5, md: 4 }, background: 'var(--mind-elevated)' }}>
          <Box aria-hidden sx={{ fontSize: { xs: '3rem', md: '4.5rem' }, filter: `drop-shadow(0 0 18px color-mix(in srgb, ${'var(--mind-accent)'} 53%, transparent))` }}><ContentIcon value="🏆" /></Box>
          <Box>
            <Typography variant="h3" sx={{ fontSize: { xs: '1.5rem', md: '2.1rem' }, color: 'var(--mind-accent)', mb: 1 }}>{studentContent.champions.title}</Typography>
            <Typography sx={{ color: 'text.secondary' }}>{studentContent.champions.body}</Typography>
          </Box>
        </Box>
      </Container>

      {/* Rules */}
      <Container maxWidth="lg" sx={{ py: { xs: 6, md: 8 } }}>
        <NightSectionTitle eyebrow="قوانين الأبطال" title="نلعب ونحافظ على بعض" />
        <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr 1fr', md: 'repeat(3, 1fr)' }, gap: { xs: 2, md: 3 } }}>
          {studentContent.rules.map((rule, index) => {
            const tone = ruleTones[index % ruleTones.length];
            return (
              <Box key={rule.text} sx={{ display: 'flex', alignItems: 'center', gap: 1.5, bgcolor: night.surface, border: `1px solid ${night.line}`, borderRadius: radiusPx.md, p: { xs: 1.75, md: 2.25 } }}>
                <Box aria-hidden sx={{ flexShrink: 0, width: { xs: 42, md: 50 }, height: { xs: 42, md: 50 }, borderRadius: '50%', bgcolor: `color-mix(in srgb, ${tone} 12%, transparent)`, border: `1px solid color-mix(in srgb, ${tone} 47%, transparent)`, display: 'grid', placeItems: 'center', fontSize: { xs: '1.25rem', md: '1.5rem' } }}><ContentIcon value={rule.icon} /></Box>
                <Typography sx={{ fontWeight: 800, fontSize: { xs: '.9rem', md: '1.05rem' }, lineHeight: 1.5 }}>{rule.text}</Typography>
              </Box>
            );
          })}
        </Box>
      </Container>

      {/* Ask your teacher */}
      <Container maxWidth="lg" sx={{ pb: { xs: 6, md: 8 } }}>
        <Box sx={{ textAlign: 'center', borderRadius: radiusPx.lg, bgcolor: `color-mix(in srgb, ${'var(--mind-accent)'} 8%, transparent)`, border: `1px solid color-mix(in srgb, ${'var(--mind-accent)'} 33%, transparent)`, p: { xs: 3, md: 5 } }}>
          <Typography variant="h2" sx={{ fontSize: { xs: '1.75rem', md: '2.35rem' } }}>{studentContent.askTeacher.title}</Typography>
          <Typography sx={{ color: 'text.secondary', my: 2 }}>{studentContent.askTeacher.body}</Typography>
          <CTAButton to="/student/permission" size="large">افتح ورقة الموافقة</CTAButton>
        </Box>
      </Container>
    </>
  );
}
