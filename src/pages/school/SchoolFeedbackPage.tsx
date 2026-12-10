import { CheckCircleRounded } from '@mui/icons-material';
import { Alert, Box, Button, Container, Divider, Rating, TextField, Typography } from '@mui/material';
import { type FormEvent, useState } from 'react';
import { PageHero, PrintButton } from '../../components';

const categories = ['الاستقبال', 'الكابتن', 'الأكل', 'النظافة', 'تعامل الكادر ويه الطلاب'] as const;
type Ratings = Record<(typeof categories)[number], number>;
const emptyRatings = Object.fromEntries(categories.map((category) => [category, 0])) as Ratings;

export function SchoolFeedbackPage() {
  const [ratings, setRatings] = useState<Ratings>(emptyRatings);
  const [comments, setComments] = useState('');
  const [details, setDetails] = useState({ school: '', className: '', date: '' });
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState('');

  const submit = (event: FormEvent) => {
    event.preventDefault();
    if (!details.school.trim() || Object.values(ratings).some((value) => value === 0)) { setError('اكتبوا اسم المدرسة وقيّموا كل الفقرات'); return; }
    localStorage.setItem('the-mind-teacher-feedback', JSON.stringify({ ...details, ratings, comments, submittedAt: new Date().toISOString() }));
    setSubmitted(true);
  };

  if (submitted) return <Container maxWidth="sm" sx={{ py: 14, textAlign: 'center' }}><CheckCircleRounded color="success" sx={{ fontSize: 84 }} /><Typography variant="h2" sx={{ my: 2 }}>شكراً لرأيكم!</Typography><Typography color="text.secondary">انحفظت الملاحظة على هذا الجهاز. رأيكم يساعدنا نخلي السفرة الجاية أحسن.</Typography><Button onClick={()=>setSubmitted(false)} variant="outlined" sx={{ mt: 4 }}>اكتب ملاحظة ثانية</Button></Container>;

  return (
    <>
      <PageHero eyebrow="بطاقة المعلمة" title="شلون كانت السفرة؟" description="ملاحظتكم تبقى للإدارة وتساعدنا نطوّر تجربة الصفوف الجاية." />
      <Box sx={{ py: { xs: 6, md: 9 } }}>
        <Container maxWidth="md">
          <Box component="form" onSubmit={submit} className="print-page" sx={{ bgcolor: 'background.paper', border: 2, borderColor: 'primary.main', borderRadius: 4, p: { xs: 2.5, md: 5 }, boxShadow: 1 }}>
            <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', sm: 'repeat(3, 1fr)' }, gap: 2, mb: 4 }}>
              <TextField label="المدرسة" value={details.school} onChange={(e)=>setDetails({...details,school:e.target.value})} required />
              <TextField label="الصف" value={details.className} onChange={(e)=>setDetails({...details,className:e.target.value})} />
              <TextField label="التاريخ" type="date" value={details.date} onChange={(e)=>setDetails({...details,date:e.target.value})} slotProps={{ inputLabel: { shrink: true } }} />
            </Box>
            <Divider sx={{ mb: 3 }} />
            <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', sm: '1fr 1fr' }, gap: 3 }}>
              {categories.map((category)=><Box key={category}><Typography variant="h6" sx={{ mb: 1 }}>{category}</Typography><Rating name={category} value={ratings[category]} onChange={(_,value)=>setRatings({...ratings,[category]:value??0})} size="large" /></Box>)}
            </Box>
            <TextField label="ملاحظتكم: شنو عجبكم، وشنو نكدر نحسّنه؟" multiline minRows={5} value={comments} onChange={(e)=>setComments(e.target.value)} sx={{ mt: 4 }} />
            {error && <Alert severity="error" sx={{ mt: 2 }}>{error}</Alert>}
            <Box className="no-print" sx={{ display: 'flex', flexDirection: { xs: 'column', sm: 'row' }, gap: 1.5, mt: 3 }}><Button type="submit" variant="contained">حفظ الملاحظة</Button><PrintButton /></Box>
          </Box>
        </Container>
      </Box>
    </>
  );
}
