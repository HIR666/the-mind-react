import { useEffect, useState } from 'react';
import { Box, Button, Dialog, DialogActions, DialogContent, DialogContentText, DialogTitle, Link, Paper, Stack, Typography } from '@mui/material';
import { getMarketingConsent, setMarketingConsent } from '../services/analytics';

/** Public site is Arabic; this notice also offers English without altering site language. */
export function MarketingConsent() {
  const [bannerOpen, setBannerOpen] = useState(() => getMarketingConsent() === null);
  const [detailsOpen, setDetailsOpen] = useState(false);
  const [english, setEnglish] = useState(false);
  const [consent, setConsent] = useState(getMarketingConsent);
  useEffect(() => {
    const update = () => {
      const preference = getMarketingConsent();
      setConsent(preference);
      setBannerOpen(preference === null);
    };
    window.addEventListener('mind:marketing-consent', update);
    return () => window.removeEventListener('mind:marketing-consent', update);
  }, []);
  const choose = (allowed: boolean) => { setMarketingConsent(allowed); setBannerOpen(false); setDetailsOpen(false); };
  const choices = <Stack direction="row" gap={1} sx={{ width: '100%' }}>
    <Button variant="contained" color="primary" fullWidth onClick={() => choose(true)}>{english ? 'Accept optional' : 'قبول الاختياري'}</Button>
    <Button variant="outlined" fullWidth onClick={() => choose(false)}>{english ? 'Reject optional' : 'رفض الاختياري'}</Button>
  </Stack>;
  return <Box className="no-print" sx={{ textAlign: 'center', py: 1, bgcolor: 'background.paper' }}>
    <Button size="small" onClick={() => setBannerOpen(true)}>الخصوصية وإعدادات التسويق / Privacy & marketing settings</Button>
    {bannerOpen && <Paper
      component="section" role="region" aria-labelledby="marketing-banner-title" aria-describedby="marketing-banner-description"
      dir={english ? 'ltr' : 'rtl'} lang={english ? 'en' : 'ar'} elevation={6}
      sx={{ position: 'fixed', bottom: { xs: 8, sm: 16 }, insetInline: { xs: 8, sm: 16 }, mx: 'auto', maxWidth: 960, p: { xs: 1.5, sm: 2 }, zIndex: theme => theme.zIndex.snackbar, border: '1px solid', borderColor: 'divider', borderRadius: 2, textAlign: 'start' }}
    >
      <Stack direction={{ xs: 'column', md: 'row' }} gap={{ xs: 1, md: 3 }} alignItems={{ md: 'center' }}>
        <Box sx={{ flex: 1 }}>
          <Stack direction="row" alignItems="center" justifyContent="space-between" gap={2}>
            <Typography component="h2" id="marketing-banner-title" sx={{ fontSize: '.95rem', fontWeight: 800 }}>{english ? 'Your privacy matters' : 'خصوصيتكم تهمنا'}</Typography>
            <Button size="small" onClick={() => setEnglish(value => !value)} sx={{ minWidth: 0 }}>{english ? 'العربية' : 'English'}</Button>
          </Stack>
          <Typography id="marketing-banner-description" color="text.secondary" sx={{ fontSize: '.85rem', lineHeight: 1.8 }}>
            {english ? 'We use optional cookies to understand site use and improve our advertising. You can accept or reject them and change your choice at any time.' : 'نستخدم ملفات ارتباط اختيارية حتى نفهم استخدام الموقع ونحسّن إعلاناتنا. تگدرون تقبلون أو ترفضون وتغيّرون اختياركم بأي وقت.'}
          </Typography>
        </Box>
        <Box sx={{ width: { xs: '100%', md: 300 }, flexShrink: 0 }}>
          {choices}
          <Button size="small" onClick={() => setDetailsOpen(true)} aria-haspopup="dialog" sx={{ display: 'flex', mx: 'auto', mt: .25 }}>{english ? 'Details' : 'التفاصيل'}</Button>
        </Box>
      </Stack>
    </Paper>}
    <Dialog open={detailsOpen} onClose={() => setDetailsOpen(false)} aria-labelledby="marketing-title" aria-describedby="marketing-description" fullWidth maxWidth="sm" sx={{ zIndex: theme => theme.zIndex.snackbar + 1 }}>
      <Box dir={english ? 'ltr' : 'rtl'} lang={english ? 'en' : 'ar'}>
        <DialogTitle id="marketing-title">{english ? 'Privacy & marketing' : 'الخصوصية والتسويق'}</DialogTitle>
        <DialogContent>
          <Button size="small" onClick={() => setEnglish(value => !value)}>{english ? 'العربية' : 'English'}</Button>
          <DialogContentText id="marketing-description" sx={{ mt: 1 }}>
            {english
              ? 'With your permission, we use Meta Pixel to measure public page visits, menu and activity views, contact and directions clicks, and successful school inquiries, to understand advertising performance. Meta receives browser and device information, IP address, page address and cookie identifiers. We do not send form values or contact details. Marketing is optional; all site features work if you decline.'
              : 'بموافقتكم نستخدم Meta Pixel لقياس زيارات الصفحات العامة، مشاهدة المنيو والأنشطة، ضغطات التواصل والاتجاهات وطلبات المدارس الناجحة لفهم أداء الإعلانات. تستلم Meta معلومات المتصفح والجهاز وعنوان IP وعنوان الصفحة ومعرّفات ملفات الارتباط. لا نرسل محتويات النماذج أو بيانات التواصل. التسويق اختياري وكل ميزات الموقع تعمل عند الرفض.'}
          </DialogContentText>
          <Typography color="text.secondary" sx={{ mt: 2 }}>
            {english ? 'Your choice is saved in this browser. Change or withdraw it here at any time. Withdrawal stops future tracking; it does not erase data already received by Meta.' : 'نحفظ اختياركم بهذا المتصفح. تگدرون تغيرونه أو تسحبون الموافقة من هنا بأي وقت. السحب يوقف التتبع القادم ولا يمسح البيانات التي استلمتها Meta سابقاً.'}
          </Typography>
          <Link href="https://www.facebook.com/privacy/policy/" target="_blank" rel="noreferrer" sx={{ display: 'inline-block', mt: 2 }}>{english ? 'Meta privacy policy' : 'سياسة خصوصية Meta'}</Link>
          <Typography role="status" variant="body2" sx={{ mt: 2 }}>{english ? `Marketing: ${consent === true ? 'allowed' : 'off'}` : `التسويق: ${consent === true ? 'مسموح' : 'متوقف'}`}</Typography>
        </DialogContent>
        <DialogActions sx={{ flexDirection: 'column', gap: 1 }}>
          {choices}
          <Button size="small" onClick={() => setDetailsOpen(false)}>{english ? 'Back' : 'رجوع'}</Button>
        </DialogActions>
      </Box>
    </Dialog>
  </Box>;
}
