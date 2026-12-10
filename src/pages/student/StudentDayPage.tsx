import { Box, Container } from '@mui/material';
import { CTAButton, PageHero, Timeline } from '../../components';
import { schoolContent } from '../../content/school';

export function StudentDayPage() {
  const kidsTimeline = schoolContent.timeline.map((item) => ({ ...item, description: item.description.replace('الطلاب', 'إحنا') }));
  return <><PageHero playful eyebrow="يومنا خطوة خطوة" title="من نوصل لحد الجوائز" description="لا تشيل هم، كلشي مرتب والمعلمة والكابتن ويانا." actions={<CTAButton to="/student/permission">خذ ورقة الموافقة</CTAButton>} /><Box sx={{ py: { xs: 8, md: 12 } }}><Container maxWidth="md"><Timeline items={kidsTimeline} /></Container></Box></>;
}
