import { MoodScope } from '../../components/Mind';
import { ExpandMoreRounded } from '@mui/icons-material';
import { Accordion, AccordionDetails, AccordionSummary, Box, Button, Chip, Container, Stack, Typography } from '@mui/material';
import { Link as RouterLink } from 'react-router-dom';
import { CTAButton, NeonEyebrow, NightCard, NightSectionTitle } from '../../components';
import { schoolContent } from '../../content/school';
import { formatIqd, venueConfig } from '../../config';
import { radiusPx } from '../../theme';
import { ink as night } from '../../theme/moods';
import { HeroCarousel } from '../../components/HeroCarousel';
import { schoolSlides } from '../../content/bowlingSlides';

const { night: copy } = schoolContent;
const price = `${formatIqd(venueConfig.school.pricePerStudent)} ${venueConfig.school.currency}`;
const cellSx = { px: { xs: 1, md: 2.5 }, py: 1.6, borderTop: `1px solid ${night.line}`, fontSize: { xs: '.82rem', md: '.95rem' } } as const;

export function SchoolHomePage() {
  return (
    <>
      {/* Hero: full-width photo card with the text laid over a dark gradient. */}
      <MoodScope mood="bowling"><Container maxWidth="lg" sx={{ pt: { xs: 2, md: 3 } }}>
        <Box sx={{ position: 'relative', overflow: 'hidden', borderRadius: radiusPx.lg, border: `1px solid ${night.line}`, minHeight: { xs: 540, md: 520 }, display: 'flex', alignItems: 'flex-end' }}>
          <HeroCarousel slides={schoolSlides} fill effect="fade" />
          <Box aria-hidden sx={{ position: 'absolute', inset: 0, pointerEvents: 'none', background: `linear-gradient(180deg, color-mix(in srgb, ${night.bg} 10%, transparent) 0%, color-mix(in srgb, ${night.bg} 60%, transparent) 45%, color-mix(in srgb, ${night.bg} 95%, transparent) 100%), linear-gradient(270deg, rgba(0,0,0,.45) 0%, transparent 60%)` }} />
          <Box sx={{ position: 'relative', p: { xs: 2.5, md: 4 }, width: '100%' }}>
            <NeonEyebrow>{copy.kicker}</NeonEyebrow>
            <Chip label={copy.badge} sx={{ bgcolor: 'background.paper', borderColor: 'secondary.main', color: night.pink, mb: 2 }} />
            <Typography variant="h1" sx={{ fontSize: { xs: '2.8rem', sm: '3.6rem', md: '4.7rem' }, lineHeight: 1.05 }}>
              {copy.titleLead}{' '}
              <Box component="span" sx={{ color: night.neon, textShadow: night.textGlow }}>{copy.titleGlow}</Box>
            </Typography>
            <Typography sx={{ mt: .5, fontWeight: 800, letterSpacing: '.22em', textTransform: 'uppercase', fontSize: { xs: '.8rem', md: '.95rem' }, color: night.neon }}>{copy.titleEn}</Typography>
            <Typography sx={{ color: 'text.secondary', fontSize: { xs: '1.05rem', md: '1.2rem' }, mt: 1.5 }}>{copy.subtitle}</Typography>
            <Stack direction="row" sx={{ flexWrap: 'wrap', gap: 1, mt: 3 }}>
              <Chip label={venueConfig.school.days} />
              <Chip label={venueConfig.school.hours} />
              <Chip label="📍 Zayouna Branch" />
              <Chip label={`${price} للطالب`} sx={{ bgcolor: night.pink, borderColor: night.pink, color: 'primary.contrastText' }} />
            </Stack>
            <Stack direction={{ xs: 'column', sm: 'row' }} spacing={1.5} sx={{ mt: 3 }}>
              <CTAButton to="/school/book" showArrow={false} size="large">Book a Trip</CTAButton>
              <Button component={RouterLink} to="/school/program" variant="outlined" size="large">The Day</Button>
            </Stack>
          </Box>
        </Box>
      </Container></MoodScope>

      {/* The idea */}
      <Container maxWidth="lg" sx={{ py: { xs: 6, md: 8 } }}>
        <NightSectionTitle eyebrow={copy.ideaEyebrow} title={copy.ideaTitle} />
        <Typography sx={{ color: 'text.secondary', fontSize: { xs: '1rem', md: '1.12rem' }, maxWidth: 760, mt: -1.5, mb: 4 }}>{copy.ideaBody}</Typography>
        <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', sm: '1fr 1fr', md: 'repeat(4, 1fr)' }, gap: { xs: 2, md: 3 } }}>
          {copy.perks.map((item) => <NightCard key={item.title} {...item} />)}
        </Box>
      </Container>

      {/* Price */}
      <Container maxWidth="lg" id="package" sx={{ scrollMarginTop: 100 }}>
        <Box sx={{ borderRadius: radiusPx.lg, border: `1px solid ${night.neonDeep}`, p: { xs: 3, md: 5 }, background: 'var(--mind-elevated)' }}>
          <Typography sx={{ color: 'text.secondary' }}>{copy.priceLabel}</Typography>
          <Typography sx={{ fontWeight: 800, fontSize: { xs: '3.05rem', md: '4.95rem' }, lineHeight: 1.15, color: night.neon, textShadow: night.textGlow }}>{price}</Typography>
          <Typography sx={{ color: night.pink }}>{copy.priceNote}</Typography>
        </Box>
      </Container>

      {/* What each student gets */}
      <Container maxWidth="lg" sx={{ py: { xs: 6, md: 8 } }}>
        <NightSectionTitle title={copy.perStudentTitle} />
        <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', sm: '1fr 1fr', md: 'repeat(4, 1fr)' }, gap: { xs: 2, md: 3 } }}>
          {copy.perStudent.map((item) => <NightCard key={item.title} {...item} />)}
        </Box>
      </Container>

      {/* Schedule table */}
      <Container maxWidth="lg" sx={{ pb: { xs: 6, md: 8 } }}>
        <NightSectionTitle title={copy.scheduleTitle} subtitle={copy.scheduleSubtitle} />
        <Box sx={{ bgcolor: night.surface, border: `1px solid ${night.line}`, borderRadius: radiusPx.lg, overflow: 'hidden' }}>
          <Box role="table" aria-label={copy.scheduleTitle}>
            <Box role="row" sx={{ display: 'grid', gridTemplateColumns: { xs: '56px repeat(3, 1fr)', md: '120px repeat(3, 1fr)' }, bgcolor: night.surfaceRaised }}>
              {['الوقت', ...copy.groups].map((label) => <Box role="columnheader" key={label} sx={{ px: { xs: 1, md: 2.5 }, py: 1.8, color: night.neon, fontWeight: 800, fontSize: { xs: '.78rem', md: '.95rem' }, textAlign: label === 'الوقت' ? 'start' : 'center' }}>{label}</Box>)}
            </Box>
            {copy.schedule.map((row) => (
              <Box role="row" key={row.time} sx={{ display: 'grid', gridTemplateColumns: { xs: '56px repeat(3, 1fr)', md: '120px repeat(3, 1fr)' }, bgcolor: 'all' in row ? `color-mix(in srgb, ${night.neonDeep} 20%, transparent)` : 'transparent' }}>
                <Box role="cell" sx={{ ...cellSx, fontWeight: 800, color: 'all' in row ? 'text.primary' : night.neon }}>{row.time}</Box>
                {'all' in row
                  ? <Box role="cell" sx={{ ...cellSx, gridColumn: '2 / 5', textAlign: 'center' }}>{row.all}</Box>
                  : row.groups.map((station, index) => <Box role="cell" key={index} sx={{ ...cellSx, textAlign: 'center' }}>{station}</Box>)}
              </Box>
            ))}
          </Box>
        </Box>
        <Typography sx={{ color: 'text.secondary', fontSize: '.9rem', mt: 2 }}>{copy.scheduleNote}</Typography>
      </Container>

      {/* Logistics + FAQ */}
      <Container maxWidth="lg" sx={{ pb: { xs: 6, md: 8 } }}>
        <NightSectionTitle eyebrow="Safety & Logistics" title="كلشي مرتب من أول اتصال" />
        <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', sm: 'repeat(3, minmax(0, 1fr))' }, gap: { xs: 2, md: 3 } }}>
          {schoolContent.logistics.map((item, index) => <NightCard key={item.title} icon={['👩‍🏫', '🚌', '🥪'][index]} title={item.title} body={item.body} />)}
        </Box>
        <Typography sx={{ height: { xs: 48, md: 64 }, display: 'flex', alignItems: 'flex-end', justifyContent: 'center', color: 'text.secondary', opacity: .75, fontSize: { xs: '1.1rem', md: '1.25rem' } }}>The Mind يرحب بكم كل وقت ✨</Typography>
        <NightSectionTitle title="FAQ" />
        <Box sx={{ maxWidth: 860 }}>
          {schoolContent.faqs.map((item) => (
            <Accordion key={item.q}>
              <AccordionSummary expandIcon={<ExpandMoreRounded sx={{ color: night.neon }} />}><Typography variant="h6" sx={{ fontSize: '1.05rem' }}>{item.q}</Typography></AccordionSummary>
              <AccordionDetails><Typography color="text.secondary">{item.a}</Typography></AccordionDetails>
            </Accordion>
          ))}
        </Box>
      </Container>

      {/* Closing CTA */}
      <Container maxWidth="lg" sx={{ pb: { xs: 6, md: 8 } }}>
        <Box sx={{ textAlign: 'center', borderRadius: radiusPx.lg, border: `1px solid ${night.line}`, bgcolor: night.surface, p: { xs: 3, md: 5 } }}>
          <Typography variant="h2" sx={{ fontSize: { xs: '1.75rem', md: '2.5rem' } }}>جاهزين لصباح صفكم؟</Typography>
          <Typography sx={{ color: 'text.secondary', my: 2 }}>دزوا التفاصيل، ونرتب وياكم اليوم والعدد.</Typography>
          <CTAButton to="/school/book" showArrow={false} size="large">Book a Trip</CTAButton>
        </Box>
      </Container>
    </>
  );
}
