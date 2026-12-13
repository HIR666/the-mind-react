import { CheckCircleRounded } from '@mui/icons-material';
import { Box, Card, CardContent, Chip, List, ListItem, ListItemIcon, ListItemText, Typography } from '@mui/material';
import { formatIqd, venueConfig } from '../config';
import { CTAButton } from './CTAButton';

export function PriceCard({ included }: { included: readonly string[] }) {
  const { school } = venueConfig;
  return (
    <Card sx={{ bgcolor: 'primary.main', color: 'primary.contrastText', border: 3, borderColor: 'primary.main', boxShadow: 4, overflow: 'visible' }}>
      <CardContent sx={{ p: { xs: 3, md: 5 } }}>
        <Chip label="باقة الصف" sx={{ bgcolor: 'accent.yellow', color: 'primary.main', fontWeight: 800, mb: 2 }} />
        <Box sx={{ display: 'flex', alignItems: 'baseline', gap: 1, flexWrap: 'wrap', mb: 1 }}>
          <Typography variant="h2" sx={{ fontSize: { xs: '2.25rem', md: '3.6rem' }, color: 'accent.yellow' }}>{formatIqd(school.pricePerStudent)}</Typography>
          <Typography variant="h5">{school.currency} / للطالب</Typography>
        </Box>
        <Typography sx={{ opacity: .85, mb: 3 }}>من {school.minGroupSize} إلى {school.maxGroupSize} طالب · {school.includedTeachers}</Typography>
        <List disablePadding sx={{ mb: 3 }}>
          {included.map((item) => (
            <ListItem key={item} disableGutters sx={{ py: .5 }}>
              <ListItemIcon sx={{ minWidth: 36, color: 'accent.yellow' }}><CheckCircleRounded /></ListItemIcon>
              <ListItemText primary={item} />
            </ListItem>
          ))}
        </List>
        <CTAButton to="/school/book" sx={{ bgcolor: 'accent.orange', color: 'primary.main', '&:hover': { bgcolor: 'accent.yellow' } }}>
          اطلبوا موعد
        </CTAButton>
      </CardContent>
    </Card>
  );
}
