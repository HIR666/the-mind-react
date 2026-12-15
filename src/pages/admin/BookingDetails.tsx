import { useState } from 'react';
import { Alert, Box, Button, Chip, CircularProgress, Dialog, DialogActions, DialogContent, DialogTitle, Divider, Drawer, IconButton, Stack, TextField, Typography } from '@mui/material';
import { CloseRounded, CheckRounded, EventAvailableRounded } from '@mui/icons-material';
import { isAxiosError } from 'axios';
import { updateBooking, type Booking, type BookingStatus } from '../../services/admin';
import { ink as night } from '../../theme/moods';
import { useAdmin } from './AdminContext';
import type { MessageKey } from './translations';

const statusColors: Record<BookingStatus, string> = { pending: '#E2B65E', confirmed: '#3CF0A6', declined: '#FF8195', completed: '#A9B8FF', cancelled: '#9BA6A2' };
export function StatusChip({ status }: { status: BookingStatus }) { const { t } = useAdmin(); return <Chip size="small" label={t(status)} sx={{ color: statusColors[status], bgcolor: `${statusColors[status]}14`, borderColor: `${statusColors[status]}30`, height: 28, fontSize: 11 }} />; }

export function BookingDetails({ booking, close, changed }: { booking: Booking; close: () => void; changed: (booking: Booking) => void }) {
  const { t, language } = useAdmin();
  const [notes, setNotes] = useState(booking.staffNotes ?? '');
  const [action, setAction] = useState<BookingStatus | null>(null);
  const [date, setDate] = useState(booking.date);
  const [time, setTime] = useState('09:00');
  const [reason, setReason] = useState('');
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');
  const titles: Partial<Record<BookingStatus, MessageKey>> = { confirmed: 'confirmTitle', declined: 'declineTitle', completed: 'completeTitle', cancelled: 'cancelTitle' };
  const help: Partial<Record<BookingStatus, MessageKey>> = { confirmed: 'confirmHelp', declined: 'declineHelp', completed: 'completeHelp', cancelled: 'cancelHelp' };
  const save = async (status: BookingStatus) => {
    setError('');
    if (status === 'declined' && !reason.trim()) { setError(t('required')); return; }
    if (status === 'confirmed' && (!date || !time || ![0, 1, 2, 3].includes(new Date(`${date}T12:00:00`).getDay()) || time < '09:00' || time > '13:00')) { setError(t('confirmHelp')); return; }
    setBusy(true);
    try {
      const updated = await updateBooking(booking.id, { status, staffNotes: status === 'declined' ? reason : notes, ...(status === 'confirmed' ? { confirmedDate: date, confirmedTime: time } : {}) });
      changed(updated); setAction(null);
    } catch (error) {
      const errors = isAxiosError<{ errors?: Record<string, string[]> }>(error) ? error.response?.data.errors : undefined;
      setError(language === 'ar' && errors ? Object.values(errors).flat().join(' · ') : t('updateError'));
    } finally { setBusy(false); }
  };
  const field = (label: string, value: string | number | null, ltr = false) => <Box><Typography color="text.secondary" variant="caption">{label}</Typography><Typography sx={{ mt: .5, overflowWrap: 'anywhere', whiteSpace: 'pre-wrap' }} dir={ltr ? 'ltr' : undefined}>{value || '—'}</Typography></Box>;
  return <>
    <Drawer anchor={language === 'ar' ? 'left' : 'right'} open onClose={busy ? undefined : close} PaperProps={{ sx: { width: { xs: '100%', sm: 520 }, bgcolor: 'background.paper' } }}>
      <Stack direction="row" justifyContent="space-between" alignItems="center" sx={{ px: 3, py: 2.5, borderBottom: `1px solid ${night.line}` }}><Typography fontWeight={800}>{t('bookingDetails')}</Typography><IconButton disabled={busy} aria-label={t('close')} onClick={close}><CloseRounded /></IconButton></Stack>
      <Box sx={{ p: 3, overflowY: 'auto' }}>
        <Stack direction="row" alignItems="center" justifyContent="space-between"><Typography color="primary" fontSize={13} dir="ltr">{booking.reference}</Typography><StatusChip status={booking.status} /></Stack>
        <Typography variant="h4" component="h2" sx={{ mt: 2, mb: 1, overflowWrap: 'anywhere' }}>{booking.schoolName}</Typography>
        <Typography color="text.secondary" variant="caption">{t('submitted')} · <bdi>{new Intl.DateTimeFormat(language === 'ar' ? 'ar-IQ-u-nu-latn' : 'en-GB', { dateStyle: 'medium', timeStyle: 'short', timeZone: 'Asia/Baghdad' }).format(new Date(booking.createdAt))}</bdi></Typography>
        <Box sx={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 3, my: 4 }}>{field(t('contact'), booking.contactPerson)}{field(t('phone'), booking.phone, true)}{field(t('date'), booking.date, true)}{field(t('students'), booking.students)}{field(t('grade'), language === 'en' ? ({ 'الأول الابتدائي': 'Primary 1', 'الثاني الابتدائي': 'Primary 2', 'الثالث الابتدائي': 'Primary 3', 'الرابع الابتدائي': 'Primary 4', 'الخامس الابتدائي': 'Primary 5', 'السادس الابتدائي': 'Primary 6', 'صفوف مختلطة': 'Mixed grades' }[booking.grade] ?? booking.grade) : booking.grade)}</Box>
        {booking.confirmedDate && <Alert icon={<EventAvailableRounded />} severity="success" sx={{ mb: 3 }}>{t('confirmed')} · <bdi>{booking.confirmedDate} / {booking.confirmedTime}</bdi></Alert>}
        <Box sx={{ p: 2.5, bgcolor: 'background.default', borderRadius: '14px', mb: 3 }}>{field(t('schoolNotes'), booking.notes || t('noNotes'))}</Box>
        <Stack direction="row" justifyContent="space-between" sx={{ mb: 1 }}><Typography color="text.secondary" variant="body2">{t('price')}</Typography><Typography variant="body2">{booking.pricePerStudent.toLocaleString('en-US')} {t('iqd')}</Typography></Stack>
        <Stack direction="row" justifyContent="space-between"><Typography fontWeight={700}>{t('estimatedTotal')}</Typography><Typography color="primary" fontWeight={800}>{(booking.pricePerStudent * booking.students).toLocaleString('en-US')} {t('iqd')}</Typography></Stack><Typography variant="caption" color="text.secondary">{t('teachersFree')}</Typography>
        <Divider sx={{ my: 3 }} /><TextField label={t('internalNotes')} multiline minRows={3} value={notes} onChange={event => setNotes(event.target.value)} slotProps={{ inputLabel: { shrink: true }, htmlInput: { maxLength: 2000 } }} />
        <Button onClick={() => save(booking.status)} disabled={busy || notes === (booking.staffNotes ?? '')} sx={{ mt: 1 }}>{t('saveNotes')}</Button>
        {!action && error && <Alert severity="error" sx={{ mt: 2 }}>{error}</Alert>}
        <Divider sx={{ my: 3 }} /><Stack spacing={1.5}>
          {booking.status === 'pending' && <><Button variant="contained" startIcon={<CheckRounded />} disabled={busy} onClick={() => { setError(''); setAction('confirmed'); }}>{t('confirm')}</Button><Button variant="outlined" color="error" disabled={busy} onClick={() => { setError(''); setAction('declined'); }}>{t('decline')}</Button></>}
          {booking.status === 'confirmed' && <Button variant="contained" disabled={busy} onClick={() => { setError(''); setAction('completed'); }}>{t('complete')}</Button>}
          {['pending', 'confirmed'].includes(booking.status) && <Button color="inherit" disabled={busy} onClick={() => { setError(''); setAction('cancelled'); }}>{t('cancel')}</Button>}
        </Stack>
      </Box>
    </Drawer>
    <Dialog open={!!action} onClose={busy ? undefined : () => setAction(null)} fullWidth maxWidth="xs"><DialogTitle>{action && t(titles[action]!)}</DialogTitle><DialogContent><Typography color="text.secondary" variant="body2" sx={{ mb: 3 }}>{action && t(help[action]!)}</Typography>
      {action === 'confirmed' && <Stack spacing={3} sx={{ pt: 1 }}><TextField label={t('confirmedDate')} type="date" required value={date} onChange={event => setDate(event.target.value)} slotProps={{ inputLabel: { shrink: true }, htmlInput: { min: new Intl.DateTimeFormat('en-CA', { timeZone: 'Asia/Baghdad' }).format(new Date()) } }} /><TextField label={t('confirmedTime')} type="time" required value={time} onChange={event => setTime(event.target.value)} slotProps={{ inputLabel: { shrink: true }, htmlInput: { min: '09:00', max: '13:00' } }} /></Stack>}
      {action === 'declined' && <TextField label={t('reason')} required multiline minRows={3} value={reason} onChange={event => setReason(event.target.value)} slotProps={{ htmlInput: { maxLength: 2000 } }} />}
      {error && <Alert severity="error" sx={{ mt: 2 }}>{error}</Alert>}
    </DialogContent><DialogActions sx={{ p: 3, pt: 0 }}><Button disabled={busy} onClick={() => setAction(null)}>{t('goBack')}</Button><Button variant="contained" disabled={busy} color={action === 'declined' || action === 'cancelled' ? 'error' : 'primary'} startIcon={busy ? <CircularProgress size={16} color="inherit" /> : undefined} onClick={() => action && save(action)}>{t(busy ? 'saving' : 'save')}</Button></DialogActions></Dialog>
  </>;
}
