import { ArrowForwardRounded, CheckCircleRounded } from '@mui/icons-material';
import { Box, Button, Container, List, ListItem, ListItemIcon, ListItemText } from '@mui/material';
import { Link as RouterLink } from 'react-router-dom';
import { CTAButton, PageHero, SectionHeader, Timeline, nightPanelSx } from '../../components';
import { schoolContent } from '../../content/school';

export function SchoolProgramPage() {
  return (
    <>
      <PageHero eyebrow="9:00 – 12:30" title="برنامج اليوم" description="كل محطة بوقتها، وفريقنا ويا الصف لآخر اليوم." actions={<><Button component={RouterLink} to="/school" variant="outlined" startIcon={<ArrowForwardRounded />}>رجوع</Button><CTAButton to="/school/book">Book Now</CTAButton></>} />
      <Box sx={{ py: { xs: 6, md: 8 } }}>
        <Container maxWidth="md"><Timeline items={schoolContent.timeline} /></Container>
      </Box>
      <Box sx={{ pb: { xs: 6, md: 8 } }}>
        <Container maxWidth="md">
          <Box sx={nightPanelSx}>
            <SectionHeader align="right" eyebrow="Checklist" title="قبل يوم السفرة" />
            <List>{['العدد النهائي','قائمة الحساسية','موافقات الأهل','النقل ووقت الوصول'].map((item)=><ListItem key={item}><ListItemIcon sx={{ color: 'primary.main' }}><CheckCircleRounded /></ListItemIcon><ListItemText primary={item} /></ListItem>)}</List>
          </Box>
        </Container>
      </Box>
    </>
  );
}
