import { Box, Container, Typography } from '@mui/material';
import { CTAButton } from '../components';

export function NotFoundPage() {
  return <Box sx={{ py: 14, textAlign: 'center' }}><Container maxWidth="sm"><Typography sx={{ fontSize: '5rem' }}>🎳</Typography><Typography variant="h1" sx={{ fontSize: { xs: '3rem', md: '5rem' } }}>الكرة راحت يم غير ممر!</Typography><Typography color="text.secondary" sx={{ my: 3 }}>الصفحة اللي تدور عليها مو موجودة.</Typography><CTAButton to="/">ارجع للرئيسية</CTAButton></Container></Box>;
}
