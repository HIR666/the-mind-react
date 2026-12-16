import { Box, Container, Divider, FormControlLabel, TextField, Typography, Checkbox, Stack } from '@mui/material';
import { PrintButton, nightPanelSx } from '../../components';
import { radiusPx } from '../../theme';
import { formatIqd, venueConfig } from '../../config';

export function PermissionPage() {
  return (
    <Box className="print-root" sx={{ py: { xs: 6, md: 8 } }}>
      <Container maxWidth="md">
        <Stack className="no-print" direction="row" justifyContent="flex-end" sx={{ mb: 2 }}><PrintButton /></Stack>
        <Box className="print-page" sx={{ ...nightPanelSx, p: { xs: 2.5, sm: 4, md: 5 }, minHeight: '270mm' }}>
          <Box sx={{ display: 'flex', justifyContent: 'space-between', gap: 2, alignItems: 'flex-start' }}><Box><Typography variant="h2" component="h1" sx={{ fontSize: { xs: '1.9rem', md: '2.6rem' } }}>موافقة ولي الأمر</Typography><Typography variant="h5" sx={{ color: 'primary.main' }} dir="ltr">Morning Mind Trip</Typography></Box><Box sx={{ textAlign: 'left' }}><Typography sx={{ fontWeight: 800, letterSpacing: '.12em' }}>THE MIND</Typography><Typography variant="caption">{venueConfig.tagline.toUpperCase()}</Typography></Box></Box>
          <Divider sx={{ my: 4 }} />
          <Typography sx={{ mb: 3 }}>أوافق يشارك ابني/بنتي بسفرة الصف لـ {venueConfig.name}، باليوم اللي تحدده المدرسة. البرنامج صباحي وتحت إشراف، ويشمل بولينج ووجبة.</Typography>
          <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', sm: '1fr 1fr' }, gap: { xs: 2, md: 3 } }}><TextField label="اسم الطالب/ة" /><TextField label="الصف والشعبة" /><TextField label="اسم ولي الأمر" /><TextField label="رقم للطوارئ" inputMode="tel" /><TextField label="حساسية أو حالة صحية؟" multiline minRows={3} sx={{ gridColumn: { sm: '1 / 3' } }} /></Box>
          <FormControlLabel sx={{ mt: 3, alignItems: 'flex-start' }} control={<Checkbox />} label="أوافق يطلع ابني/بنتي بصور الصف (اختياري)." />
          <Box sx={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 5, mt: 8 }}><Box><Typography>التوقيع:</Typography><Divider sx={{ mt: 4, borderColor: 'primary.main' }} /></Box><Box><Typography>التاريخ:</Typography><Divider sx={{ mt: 4, borderColor: 'primary.main' }} /></Box></Box>
          <Box sx={{ mt: 8, bgcolor: 'accent.yellowSoft', border: 1, borderColor: 'divider', borderRadius: radiusPx.md, p: 2.5 }}><Typography variant="h6">باختصار</Typography><Typography variant="body2">الوقت: {venueConfig.school.hours} · المكان: {venueConfig.address}<br />الكلفة: {formatIqd(venueConfig.school.pricePerStudent)} {venueConfig.school.currency} · يشمل: ساعة بولينج ويه كابتن، برجر + بيبسي، ومشروب يختاره الطالب.</Typography></Box>
        </Box>
      </Container>
    </Box>
  );
}
