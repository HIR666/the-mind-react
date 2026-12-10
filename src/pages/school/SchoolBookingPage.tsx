import { CheckCircleRounded, WhatsApp } from '@mui/icons-material';
import { Alert, Box, Button, CircularProgress, Container, FormControl, FormHelperText, InputLabel, MenuItem, Select, Snackbar, TextField } from '@mui/material';
import { type FormEvent, useState } from 'react';
import { PageHero } from '../../components';
import { venueConfig } from '../../config';
import { bookingWhatsAppUrl, saveSchoolBooking, type SchoolBookingPayload } from '../../services/booking';

const initialForm: SchoolBookingPayload = { schoolName: '', contactPerson: '', phone: '', date: '', students: 20, grade: '', notes: '' };
type FieldErrors = Partial<Record<keyof SchoolBookingPayload, string>>;

function validate(values: SchoolBookingPayload): FieldErrors {
  const errors: FieldErrors = {};
  if (values.schoolName.trim().length < 2) errors.schoolName = 'اكتبوا اسم المدرسة';
  if (values.contactPerson.trim().length < 2) errors.contactPerson = 'اكتبوا اسم مسؤول التواصل';
  if (!/^(?:\+?964|0)?7[3-9]\d{8}$/.test(values.phone.replace(/[\s-]/g, ''))) errors.phone = 'اكتبوا رقم موبايل عراقي صحيح';
  if (!values.date) errors.date = 'اختاروا تاريخاً مقترحاً';
  if (values.students < venueConfig.school.minGroupSize || values.students > venueConfig.school.maxGroupSize) errors.students = `العدد بين ${venueConfig.school.minGroupSize} و${venueConfig.school.maxGroupSize}`;
  if (!values.grade) errors.grade = 'اختاروا الصف';
  return errors;
}

export function SchoolBookingPage() {
  const [form, setForm] = useState(initialForm);
  const [errors, setErrors] = useState<FieldErrors>({});
  const [loading, setLoading] = useState(false);
  const [apiError, setApiError] = useState('');
  const setField = <K extends keyof SchoolBookingPayload>(field: K, value: SchoolBookingPayload[K]) => { setForm((current) => ({ ...current, [field]: value })); setErrors((current) => ({ ...current, [field]: undefined })); };

  const submit = async (event: FormEvent) => {
    event.preventDefault();
    const nextErrors = validate(form);
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length) return;
    setLoading(true);
    const whatsappWindow = window.open('', '_blank');
    try {
      await saveSchoolBooking(form);
      const url = bookingWhatsAppUrl(form);
      if (whatsappWindow) whatsappWindow.location.href = url; else window.location.href = url;
    } catch (error) {
      whatsappWindow?.close();
      setApiError(error instanceof Error ? error.message : 'صار خطأ غير متوقع');
    } finally { setLoading(false); }
  };

  return (
    <>
      <PageHero eyebrow="خطوة واحدة" title="اطلبوا موعد للصف" description="عبّوا التفاصيل الأساسية. بعدها تنفتح رسالة واتساب جاهزة حتى نثبت الموعد وياكم." />
      <Box sx={{ py: { xs: 7, md: 10 } }}>
        <Container maxWidth="md">
          <Box component="form" onSubmit={submit} noValidate sx={{ bgcolor: 'background.paper', border: 3, borderColor: 'primary.main', borderRadius: 5, p: { xs: 2.5, sm: 4, md: 6 }, boxShadow: 4 }}>
            <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', sm: '1fr 1fr' }, gap: 2.5 }}>
              <TextField label="اسم المدرسة" value={form.schoolName} onChange={(e)=>setField('schoolName',e.target.value)} error={!!errors.schoolName} helperText={errors.schoolName} required />
              <TextField label="مسؤول التواصل" value={form.contactPerson} onChange={(e)=>setField('contactPerson',e.target.value)} error={!!errors.contactPerson} helperText={errors.contactPerson} required />
              <TextField label="رقم واتساب" inputMode="tel" dir="ltr" value={form.phone} onChange={(e)=>setField('phone',e.target.value)} error={!!errors.phone} helperText={errors.phone} required />
              <TextField label="التاريخ المقترح" type="date" value={form.date} onChange={(e)=>setField('date',e.target.value)} error={!!errors.date} helperText={errors.date} required slotProps={{ inputLabel: { shrink: true }, htmlInput: { min: new Date().toISOString().slice(0,10) } }} />
              <TextField label="عدد الطلاب" type="number" value={form.students} onChange={(e)=>setField('students',Number(e.target.value))} error={!!errors.students} helperText={errors.students} required slotProps={{ htmlInput: { min: venueConfig.school.minGroupSize, max: venueConfig.school.maxGroupSize } }} />
              <FormControl error={!!errors.grade} required><InputLabel>الصف</InputLabel><Select label="الصف" value={form.grade} onChange={(e)=>setField('grade',e.target.value)}>{['الأول الابتدائي','الثاني الابتدائي','الثالث الابتدائي','الرابع الابتدائي','الخامس الابتدائي','السادس الابتدائي','صفوف مختلطة'].map((grade)=><MenuItem key={grade} value={grade}>{grade}</MenuItem>)}</Select><FormHelperText>{errors.grade}</FormHelperText></FormControl>
              <TextField label="ملاحظات (حساسية، وقت، احتياج خاص)" multiline minRows={4} value={form.notes} onChange={(e)=>setField('notes',e.target.value)} sx={{ gridColumn: { sm: '1 / 3' } }} />
            </Box>
            <Alert icon={<CheckCircleRounded />} severity="info" sx={{ mt: 3 }}>إرسال الطلب ما يثبت الحجز تلقائياً. نؤكد اليوم والوقت وياكم على واتساب.</Alert>
            <Button type="submit" variant="contained" size="large" fullWidth disabled={loading} startIcon={loading ? <CircularProgress size={20} color="inherit" /> : <WhatsApp />} sx={{ mt: 3, bgcolor: 'success.main' }}>{loading ? 'جاري تجهيز الرسالة...' : 'أرسل الطلب على واتساب'}</Button>
          </Box>
        </Container>
      </Box>
      <Snackbar open={!!apiError} autoHideDuration={6000} onClose={()=>setApiError('')}><Alert severity="error" onClose={()=>setApiError('')}>{apiError}</Alert></Snackbar>
    </>
  );
}
