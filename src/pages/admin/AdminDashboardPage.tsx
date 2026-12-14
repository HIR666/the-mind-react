import { useEffect, useState } from 'react';
import { Alert, Box, Button, Card, Chip, CircularProgress, IconButton, InputAdornment, MenuItem, Pagination, Skeleton, Snackbar, Stack, Table, TableBody, TableCell, TableContainer, TableHead, TableRow, TextField, Typography } from '@mui/material';
import { ArrowForwardRounded, CalendarMonthRounded, DownloadRounded, InboxOutlined, PendingActionsRounded, RefreshRounded, SearchRounded, SchoolOutlined, TodayRounded } from '@mui/icons-material';
import { isCancel } from 'axios';
import { Link } from 'react-router-dom';
import { exportBookings, getBookings, getSummary, type Booking, type BookingFilters, type BookingPage, type Summary } from '../../services/admin';
import { night } from '../../theme';
import { useAdmin } from './AdminContext';
import { BookingDetails, StatusChip } from './BookingDetails';
import type { MessageKey } from './translations';

const initialFilters: BookingFilters = { search: '', status: '', from: '', until: '', page: 1 };
export function AdminDashboardPage({ all = false }: { all?: boolean }) {
  const { t, language } = useAdmin();
  const [filters, setFilters] = useState(initialFilters);
  const [search, setSearch] = useState('');
  const [data, setData] = useState<BookingPage | null>(null);
  const [summary, setSummary] = useState<Summary | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<'connectionError' | 'dateRange' | null>(null);
  const [selected, setSelected] = useState<Booking | null>(null);
  const [revision, setRevision] = useState(0);
  const [exporting, setExporting] = useState(false);
  const [toast, setToast] = useState<'updated' | 'connectionError' | null>(null);
  useEffect(() => { const timer = setTimeout(() => setFilters(current => current.search === search ? current : { ...current, search, page: 1 }), 300); return () => clearTimeout(timer); }, [search]);
  useEffect(() => {
    const controller = new AbortController();
    if (filters.from && filters.until && filters.until < filters.from) { setLoading(false); setError('dateRange'); return; }
    setLoading(true); setError(null);
    Promise.all([getBookings(filters, controller.signal), getSummary(controller.signal)]).then(([page, summary]) => { setData(page); setSummary(summary); }).catch(error => { if (!isCancel(error)) setError('connectionError'); }).finally(() => { if (!controller.signal.aborted) setLoading(false); });
    return () => controller.abort();
  }, [filters, revision]);
  const filter = (key: keyof BookingFilters, value: string) => setFilters(current => ({ ...current, [key]: value, page: 1 }));
  const hasFilters = !!(filters.status || filters.search || filters.from || filters.until);
  const cards: { key: keyof Summary; title: MessageKey; subtitle: MessageKey; icon: React.ReactNode; color: string }[] = [
    { key: 'pending', title: 'pending', subtitle: 'needsReview', icon: <PendingActionsRounded />, color: '#E2B65E' },
    { key: 'confirmed', title: 'confirmed', subtitle: 'visitsPlanned', icon: <CalendarMonthRounded />, color: night.neon },
    { key: 'today', title: 'today', subtitle: 'baghdadTime', icon: <TodayRounded />, color: '#A9B8FF' },
    { key: 'total', title: 'total', subtitle: 'allTime', icon: <SchoolOutlined />, color: '#B2CEC1' },
  ];
  return <>
    <Stack direction={{ xs: 'column', sm: 'row' }} justifyContent="space-between" alignItems={{ xs: 'stretch', sm: 'center' }} gap={3} sx={{ mb: 4 }}><Box><Typography color="primary" variant="caption" fontWeight={800} sx={{ letterSpacing: 1.4 }}>{all ? t('bookings') : t('workspace')}</Typography><Typography component="h1" variant="h4" sx={{ mt: 1, fontSize: { xs: '1.7rem', lg: '2.1rem' } }}>{t(all ? 'bookingsTitle' : 'welcome')}</Typography><Typography color="text.secondary" variant="body2" sx={{ mt: 1 }}>{t(all ? 'bookingsSubtitle' : 'overviewSubtitle')}</Typography></Box><Button variant="outlined" disabled={exporting || !data?.meta.total} startIcon={exporting ? <CircularProgress size={16} /> : <DownloadRounded />} onClick={async () => { setExporting(true); try { await exportBookings(filters); } catch { setToast('connectionError'); } finally { setExporting(false); } }} sx={{ whiteSpace: 'nowrap', minHeight: 44 }}>{t(exporting ? 'exporting' : 'export')}</Button></Stack>
    {!all && <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr 1fr', lg: 'repeat(4, 1fr)' }, gap: { xs: 1.5, sm: 2.5 }, mb: 4 }}>{cards.map(card => <Card key={card.key} sx={{ p: { xs: 2, sm: 3 }, position: 'relative', overflow: 'hidden', background: `linear-gradient(135deg, ${card.color}08, transparent 70%), ${night.surface}` }}><Stack direction="row" alignItems="center" justifyContent="space-between" gap={1}><Typography variant="body2" color="text.secondary">{t(card.title)}</Typography><Box sx={{ color: card.color, display: { xs: 'none', sm: 'block' } }}>{card.icon}</Box></Stack><Typography sx={{ fontSize: { xs: 34, sm: 42 }, fontWeight: 800, my: 1.5, lineHeight: 1.2, fontVariantNumeric: 'tabular-nums' }}>{summary ? summary[card.key] : <Skeleton width={50} />}</Typography><Typography color="text.secondary" variant="caption">{t(card.subtitle)}</Typography></Card>)}</Box>}
    <Card sx={{ overflow: 'hidden' }}>
      <Stack direction="row" alignItems="center" justifyContent="space-between" sx={{ px: { xs: 2, sm: 3 }, py: 2.5, gap: 1, borderBottom: `1px solid ${night.line}` }}><Stack direction="row" alignItems="center" spacing={1.5}><Typography component="h2" variant="h6" fontSize={17}>{t(all ? 'allBookings' : 'recent')}</Typography>{data && <Chip size="small" label={data.meta.total} sx={{ height: 26, minWidth: 26, px: 0, fontSize: 11 }} />}</Stack><IconButton aria-label={t('refresh')} disabled={loading} onClick={() => setRevision(value => value + 1)}><RefreshRounded fontSize="small" /></IconButton></Stack>
      <Box sx={{ p: { xs: 2, sm: 3 }, display: 'flex', flexWrap: 'wrap', gap: 2 }}><TextField size="small" label={t('search')} value={search} onChange={event => setSearch(event.target.value)} sx={{ flex: '1 1 280px' }} slotProps={{ input: { startAdornment: <InputAdornment position="start"><SearchRounded sx={{ fontSize: 20 }} /></InputAdornment> } }} />
        <TextField size="small" select label={t('status')} value={filters.status} onChange={event => filter('status', event.target.value)} sx={{ flex: '1 1 160px' }}><MenuItem value="">{t('allStatuses')}</MenuItem>{(['pending', 'confirmed', 'declined', 'completed', 'cancelled'] as const).map(status => <MenuItem key={status} value={status}>{t(status)}</MenuItem>)}</TextField>
        {all && <><TextField size="small" type="date" label={t('from')} value={filters.from} onChange={event => filter('from', event.target.value)} sx={{ flex: '1 1 150px' }} slotProps={{ inputLabel: { shrink: true } }} /><TextField size="small" type="date" label={t('until')} value={filters.until} onChange={event => filter('until', event.target.value)} sx={{ flex: '1 1 150px' }} slotProps={{ inputLabel: { shrink: true }, htmlInput: { min: filters.from || undefined } }} /></>}
        {hasFilters && <Button size="small" onClick={() => { setSearch(''); setFilters(initialFilters); }}>{t('clear')}</Button>}
      </Box>
      {error ? <Box sx={{ p: 4, textAlign: 'center' }}><Alert severity="error">{t(error)}</Alert><Button sx={{ mt: 2 }} onClick={() => setRevision(value => value + 1)}>{t('retry')}</Button></Box> : loading ? <Box aria-label={t('loading')} sx={{ p: 3 }}>{[1, 2, 3, 4].map(row => <Skeleton key={row} height={65} sx={{ my: 1 }} />)}</Box> : !data?.data.length ? <Box sx={{ py: 8, px: 3, textAlign: 'center' }}><InboxOutlined sx={{ fontSize: 52, color: 'text.secondary', mb: 2 }} /><Typography variant="h6">{t(hasFilters ? 'noResults' : 'emptyTitle')}</Typography><Typography color="text.secondary" variant="body2" sx={{ mt: 1 }}>{t(hasFilters ? 'noResultsBody' : 'emptyBody')}</Typography></Box> : <>
        <TableContainer sx={{ display: { xs: 'none', md: 'block' } }}><Table aria-label={t('bookings')}><TableHead><TableRow>{(['school', 'date', 'students', 'status'] as const).map(key => <TableCell key={key} sx={{ color: 'text.secondary', fontSize: 12, bgcolor: 'background.default', py: 2 }}>{t(key)}</TableCell>)}<TableCell sx={{ bgcolor: 'background.default' }} /></TableRow></TableHead><TableBody>{data.data.map(booking => <TableRow key={booking.id} hover sx={{ '& td': { borderColor: night.line, py: 2.5 } }}><TableCell><Typography fontWeight={700} fontSize={14}>{booking.schoolName}</Typography><Typography color="text.secondary" fontSize={11} sx={{ mt: .5 }}><bdi>{booking.reference}</bdi> · {booking.contactPerson}</Typography></TableCell><TableCell sx={{ fontSize: 13 }}><bdi>{booking.date}</bdi></TableCell><TableCell sx={{ fontSize: 13 }}>{booking.students}</TableCell><TableCell><StatusChip status={booking.status} /></TableCell><TableCell><Button size="small" onClick={() => setSelected(booking)} sx={{ minHeight: 34, px: 1.5 }}>{t('details')}</Button></TableCell></TableRow>)}</TableBody></Table></TableContainer>
        <Stack sx={{ display: { xs: 'flex', md: 'none' } }}>{data.data.map(booking => <Box key={booking.id} sx={{ p: 2.5, borderTop: `1px solid ${night.line}` }}><Stack direction="row" justifyContent="space-between" alignItems="center" gap={1}><Typography fontWeight={700}>{booking.schoolName}</Typography><StatusChip status={booking.status} /></Stack><Typography color="text.secondary" variant="caption"><bdi>{booking.reference}</bdi></Typography><Stack direction="row" alignItems="center" justifyContent="space-between" sx={{ mt: 2 }}><Typography variant="body2"><bdi>{booking.date}</bdi> · {booking.students} {t('students')}</Typography><Button size="small" onClick={() => setSelected(booking)} sx={{ minHeight: 34, px: 1 }}>{t('details')}</Button></Stack></Box>)}</Stack>
        <Stack direction={{ xs: 'column', sm: 'row' }} alignItems="center" justifyContent="space-between" spacing={2} sx={{ px: 3, py: 2.5, borderTop: `1px solid ${night.line}` }}><Typography color="text.secondary" variant="caption">{data.meta.total} {t('results')} · {t('page')} {data.meta.currentPage} {t('of')} {data.meta.lastPage}</Typography><Pagination aria-label={t('pagination')} getItemAriaLabel={(type, page) => type === 'page' ? `${t('page')} ${page}` : t(type === 'previous' ? 'previousPage' : 'nextPage')} count={data.meta.lastPage} page={filters.page} onChange={(_, page) => setFilters(current => ({ ...current, page }))} size="small" color="primary" /></Stack>
      </>}
    </Card>
    {!all && <Button component={Link} to="/admin/bookings" endIcon={<ArrowForwardRounded sx={{ transform: language === 'ar' ? 'rotate(180deg)' : undefined }} />} sx={{ mt: 2, px: 0 }}>{t('viewAll')}</Button>}
    {selected && <BookingDetails key={selected.id} booking={selected} close={() => setSelected(null)} changed={booking => { setSelected(booking); setRevision(value => value + 1); setToast('updated'); }} />}
    <Snackbar open={!!toast} autoHideDuration={5000} onClose={() => setToast(null)}><Alert closeText={t('close')} severity={toast === 'updated' ? 'success' : 'error'} onClose={() => setToast(null)}>{toast && t(toast)}</Alert></Snackbar>
  </>;
}
