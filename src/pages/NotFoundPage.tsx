import { Box, Container, Typography } from '@mui/material';
import { CTAButton } from '../components';

export function NotFoundPage() {
  return <Box sx={{ py: { xs: 8, md: 10 }, textAlign: 'center' }}><Container maxWidth="sm"><Typography aria-hidden sx={{ fontSize: '4rem', fontWeight: 800, color: 'primary.main' }}>404</Typography><Typography variant="h1" sx={{ fontSize: { xs: '2.7rem', md: '4.5rem' } }}>الكرة راحت يم غير ممر!</Typography><Typography color="text.secondary" sx={{ my: 3 }}>الصفحة اللي تدور عليها مو موجودة.</Typography><CTAButton to="/">ارجع للرئيسية</CTAButton></Container></Box>;
}
