import { ArrowForwardRounded, CheckCircleRounded } from '@mui/icons-material';
import { Box, Button, Container, List, ListItem, ListItemIcon, ListItemText } from '@mui/material';
import { Link as RouterLink } from 'react-router-dom';
import { CTAButton, PageHero, SectionHeader, Timeline, nightPanelSx } from '../../components';
import { schoolContent } from '../../content/school';

export function SchoolProgramPage() {
  return (
    <>
      <PageHero eyebrow="من 9 للـ 12:30" title="برنامج صباح الصف" description="كل مرحلة إلها وقتها، وفريقنا يبقى ويا المجموعة حتى نهاية اليوم." actions={<><Button component={RouterLink} to="/school" variant="outlined" startIcon={<ArrowForwardRounded />}>رجوع للتفاصيل</Button><CTAButton to="/school/book">اطلبوا الموعد</CTAButton></>} />
      <Box sx={{ py: { xs: 8, md: 12 } }}>
        <Container maxWidth="md"><Timeline items={schoolContent.timeline} /></Container>
      </Box>
      <Box sx={{ pb: { xs: 8, md: 12 } }}>
        <Container maxWidth="md">
          <Box sx={nightPanelSx}>
            <SectionHeader align="right" eyebrow="قبل لا تجون" title="قائمة المدرسة السريعة" />
            <List>{['تأكيد العدد النهائي قبل الرحلة','إرسال قائمة الحساسية الغذائية','توزيع موافقات أولياء الأمور','تأكيد وسيلة النقل ووقت الوصول'].map((item)=><ListItem key={item}><ListItemIcon sx={{ color: 'primary.main' }}><CheckCircleRounded /></ListItemIcon><ListItemText primary={item} /></ListItem>)}</List>
          </Box>
        </Container>
      </Box>
    </>
  );
}
