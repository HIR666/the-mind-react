import { Instagram, MenuBookRounded } from '@mui/icons-material';
import { Box, Button, Container, Divider, Stack, Typography, useTheme } from '@mui/material';
import { Link as RouterLink } from 'react-router-dom';
import { venueConfig } from '../config';
import { colors, night } from '../theme';

export function SiteFooter() {
  const dark = useTheme().palette.mode === 'dark';
  return (
    <Box component="footer" className="no-print" sx={dark ? { bgcolor: night.surface, color: night.text, borderTop: `1px solid ${night.line}`, py: 6 } : { bgcolor: colors.ink, color: colors.surface, py: 6 }}>
      <Container maxWidth="lg">
        <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', md: '1.2fr 1fr 1fr' }, gap: 4 }}>
          <Box><Typography variant="h4" sx={{ mb: 1 }}>{venueConfig.name.toUpperCase()}</Typography><Typography sx={{ opacity: .75 }}>مكان للّعب، القعدة، وصناعة ذكريات حلوة ببغداد.</Typography></Box>
          <Stack alignItems="flex-start"><Typography variant="h6" sx={{ mb: 1 }}>روابط سريعة</Typography><Button color="inherit" component={RouterLink} to="/school">برنامج المدارس</Button><Button color="inherit" component={RouterLink} to="/student">صفحة الطلاب</Button></Stack>
          <Box><Typography variant="h6" sx={{ mb: 1 }}>تواصلوا ويانا</Typography><Typography dir="ltr" sx={{ textAlign: 'right' }}>{venueConfig.phoneDisplay}</Typography><Typography sx={{ opacity: .75 }}>{venueConfig.address}</Typography><Stack direction="row" spacing={1} sx={{ mt: 1.5, flexWrap: 'wrap' }}><Button color="inherit" variant="outlined" size="small" href={venueConfig.social.instagram} target="_blank" rel="noreferrer" startIcon={<Instagram />}><Box component="span" dir="ltr">{venueConfig.social.instagramHandle}</Box></Button><Button color="inherit" variant="outlined" size="small" href={venueConfig.social.menu} target="_blank" rel="noreferrer" startIcon={<MenuBookRounded />}>المنيو</Button></Stack></Box>
        </Box>
        <Divider sx={{ borderColor: dark ? night.line : colors.inkSoft, my: 4 }} />
        <Typography variant="body2" sx={{ opacity: .7 }}>© {new Date().getFullYear()} The Mind. كل الحقوق محفوظة.</Typography>
      </Container>
    </Box>
  );
}
