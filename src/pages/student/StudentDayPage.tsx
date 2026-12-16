import { Box, Container } from '@mui/material';
import { CTAButton, PageHero, Timeline } from '../../components';
import { schoolContent } from '../../content/school';

export function StudentDayPage() {
  const kidsTimeline = schoolContent.timeline.map((item) => ({ ...item, description: item.description.replace('الطلاب', 'إحنا') }));
  return <><PageHero playful eyebrow="The Day" title="من الوصول للجوائز 🏆" description="لا تشيل هم، المعلمة والكابتن ويانا." actions={<CTAButton to="/student/permission">ورقة الموافقة</CTAButton>} /><Box sx={{ py: { xs: 6, md: 8 } }}><Container maxWidth="md"><Timeline items={kidsTimeline} /></Container></Box></>;
}
