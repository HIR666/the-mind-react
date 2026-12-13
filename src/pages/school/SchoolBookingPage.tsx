import { CheckCircleRounded, WhatsApp } from '@mui/icons-material';
import { Alert, Box, Button, Chip, CircularProgress, Container, Divider, FormControl, FormHelperText, InputLabel, MenuItem, Select, Snackbar, TextField, Typography } from '@mui/material';
import { type FormEvent, useState } from 'react';
import { nightPanelSx } from '../../components';
import { night } from '../../theme';
import { venueConfig } from '../../config';
import { bookingWhatsAppUrl, saveSchoolBooking, type SchoolBookingPayload } from '../../services/booking';

const initialForm: SchoolBookingPayload = { schoolName: '', contactPerson: '', phone: '', date: '', students: 20, grade: '', notes: '' };
/** Every label sits above its field, so date/number fields match the text fields. */
const shrunk = { shrink: true } as const;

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
      {/* Heading and form share one card, so the title lines up with the fields. */}
      <Box component="section" sx={{ py: { xs: 5, md: 7 } }}>
        <Container maxWidth="md">
          <Box component="form" onSubmit={submit} noValidate sx={nightPanelSx}>
            <Chip label="خطوة واحدة" sx={{ mb: 2, color: 'primary.main', borderColor: 'primary.dark' }} />
            <Typography variant="h2" component="h1" sx={{ fontSize: { xs: '1.9rem', md: '2.4rem' } }}>اطلبوا موعد للصف</Typography>
            <Typography sx={{ color: 'text.secondary', maxWidth: 560, mt: 1 }}>عبّوا التفاصيل الأساسية. بعدها تنفتح رسالة واتساب جاهزة حتى نثبت الموعد وياكم.</Typography>
            <Divider sx={{ borderColor: night.line, my: 3 }} />
            <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', sm: '1fr 1fr' }, gap: { xs: 2, md: 2.5 } }}>
              <TextField label="اسم المدرسة" value={form.schoolName} onChange={(e)=>setField('schoolName',e.target.value)} error={!!errors.schoolName} helperText={errors.schoolName} required placeholder="مثال: مدرسة النور" slotProps={{ inputLabel: shrunk }} />
              <TextField label="مسؤول التواصل" value={form.contactPerson} onChange={(e)=>setField('contactPerson',e.target.value)} error={!!errors.contactPerson} helperText={errors.contactPerson} required placeholder="الاسم الكامل" slotProps={{ inputLabel: shrunk }} />
              <TextField label="رقم واتساب" inputMode="tel" dir="ltr" value={form.phone} onChange={(e)=>setField('phone',e.target.value)} error={!!errors.phone} helperText={errors.phone} required placeholder="07XX XXX XXXX" slotProps={{ inputLabel: shrunk }} />
              <TextField label="التاريخ المقترح" type="date" value={form.date} onChange={(e)=>setField('date',e.target.value)} error={!!errors.date} helperText={errors.date} required slotProps={{ inputLabel: shrunk, htmlInput: { min: new Date().toISOString().slice(0,10) } }} />
              <TextField label="عدد الطلاب" type="number" value={form.students} onChange={(e)=>setField('students',Number(e.target.value))} error={!!errors.students} helperText={errors.students} required slotProps={{ inputLabel: shrunk, htmlInput: { min: venueConfig.school.minGroupSize, max: venueConfig.school.maxGroupSize } }} />
              <FormControl error={!!errors.grade} required><InputLabel shrink>الصف</InputLabel><Select label="الصف" notched displayEmpty renderValue={(v) => v || <Box component="span" sx={{ color: 'text.disabled' }}>اختاروا الصف</Box>} value={form.grade} onChange={(e)=>setField('grade',e.target.value)}>{['الأول الابتدائي','الثاني الابتدائي','الثالث الابتدائي','الرابع الابتدائي','الخامس الابتدائي','السادس الابتدائي','صفوف مختلطة'].map((grade)=><MenuItem key={grade} value={grade}>{grade}</MenuItem>)}</Select><FormHelperText>{errors.grade}</FormHelperText></FormControl>
              <TextField label="ملاحظات" placeholder="حساسية، وقت مفضل، احتياج خاص" slotProps={{ inputLabel: shrunk }} multiline minRows={4} value={form.notes} onChange={(e)=>setField('notes',e.target.value)} sx={{ gridColumn: { sm: '1 / 3' } }} />
            </Box>
            <Alert icon={<CheckCircleRounded />} severity="info" sx={{ mt: 3 }}>إرسال الطلب ما يثبت الحجز تلقائياً. نؤكد اليوم والوقت وياكم على واتساب.</Alert>
            <Button type="submit" variant="contained" size="large" fullWidth disabled={loading} startIcon={loading ? <CircularProgress size={20} color="inherit" /> : <WhatsApp />} sx={{ mt: 2 }}>{loading ? 'جاري تجهيز الرسالة...' : 'أرسل الطلب على واتساب'}</Button>
          </Box>
        </Container>
      </Box>
      <Snackbar open={!!apiError} autoHideDuration={6000} onClose={()=>setApiError('')}><Alert severity="error" onClose={()=>setApiError('')}>{apiError}</Alert></Snackbar>
    </>
  );
}
