import { AddRounded, DeleteOutlineRounded, EditOutlined, SearchRounded } from '@mui/icons-material';
import { Alert, Box, Button, Chip, CircularProgress, Dialog, DialogActions, DialogContent, DialogTitle, FormControlLabel, InputAdornment, MenuItem, Snackbar, Stack, Switch, TextField, Typography } from '@mui/material';
import axios from 'axios';
import { useEffect, useState, type FormEvent } from 'react';
import { useAdmin } from './AdminContext';
import { fields } from './catalogueFields';
import { deleteCatalogue, listCatalogue, removeCatalogueImage, saveCatalogue, uploadCatalogueImage, type CatalogueKind, type CatalogueRecord } from '../../services/catalogueAdmin';

type Values = Record<string, string | number | boolean>;
export function CatalogueManager({ kind }: { kind: CatalogueKind }) {
  const { language } = useAdmin();
  const ar = language === 'ar';
  const label = (arabic: string, english: string) => ar ? arabic : english;
  const recordLabel = { groups: label('مجموعة', 'group'), categories: label('قسم', 'category'), items: label('صنف', 'item'), boardgames: label('لعبة', 'game') }[kind];
  const [rows, setRows] = useState<CatalogueRecord[]>([]);
  const [categories, setCategories] = useState<CatalogueRecord[]>([]);
  const [groups, setGroups] = useState<CatalogueRecord[]>([]);
  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState(false);
  const [version, refresh] = useState(0);
  const [query, setQuery] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('');
  const [editor, setEditor] = useState<{ id?: number } | null>(null);
  const [values, setValues] = useState<Values>({});
  const [imageUrl, setImageUrl] = useState<string | null>(null);
  const [file, setFile] = useState<File | null>(null);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);
  const [deleting, setDeleting] = useState<CatalogueRecord | null>(null);
  const [notice, setNotice] = useState('');
  useEffect(() => {
    if (!file) { setPreviewUrl(null); return; }
    const url = URL.createObjectURL(file);
    setPreviewUrl(url);
    return () => URL.revokeObjectURL(url);
  }, [file]);
  useEffect(() => {
    const controller = new AbortController();
    setLoading(true); setLoadError(false);
    Promise.all([listCatalogue(kind, controller.signal), kind === 'items' ? listCatalogue('categories', controller.signal) : Promise.resolve([]), kind === 'categories' ? listCatalogue('groups', controller.signal) : Promise.resolve([])])
      .then(([records, cats, parentGroups]) => { if (!controller.signal.aborted) { setRows(records); setCategories(cats); setGroups(parentGroups); } })
      .catch(() => { if (!controller.signal.aborted) setLoadError(true); })
      .finally(() => { if (!controller.signal.aborted) setLoading(false); });
    return () => controller.abort();
  }, [kind, version]);
  function open(row?: CatalogueRecord) {
    const next: Values = { name: '', name_en: '', slug: '', code: '', description: '', aliases: '', price: 0, sort_order: 0, icon: 'food', is_active: true, is_available: true, is_featured: false, is_quick_order: false, is_published: false, category: 'family', players: '', minutes: '', difficulty: 'سهلة', art: 'cards', display_name: '', ingredients: '', category_id: categories[0]?.id ?? '', menu_group_id: groups[0]?.id ?? '', has_hours: false, hours_from: '09:00', hours_to: '12:00', hours_timezone: 'Asia/Baghdad' };
    if (row) {
      for (const field of fields[kind]) if (row[field.key] !== undefined && row[field.key] !== null) next[field.key] = row[field.key] as string | number | boolean;
      if (kind === 'items') next.ingredients = (row.ingredients as string[] ?? []).join('\n');
      if (kind === 'categories') {
        next.menu_group_id = row.group_id as number ?? '';
        const hours = row.service_hours as { from: string; to: string; timezone: string } | null;
        next.has_hours = !!hours; next.hours_from = hours?.from ?? '09:00'; next.hours_to = hours?.to ?? '12:00'; next.hours_timezone = hours?.timezone ?? 'Asia/Baghdad';
      }
    }
    setValues(next); setEditor({ id: row?.id }); setImageUrl(row?.image_url ?? null); setFile(null); setErrors({}); setError('');
  }
  function report(exception: unknown) {
    if (axios.isAxiosError(exception)) {
      const body = exception.response?.data;
      setErrors(Object.fromEntries(Object.entries(body?.errors ?? {}).map(([key, messages]) => [key.replace('service_hours.timezone', 'hours_timezone').replace('service_hours.from', 'hours_from').replace('service_hours.to', 'hours_to').replace(/^ingredients\.\d+$/, 'ingredients'), (messages as string[]).join(' ')])));
      setError(exception.response?.status === 409 ? label('انقلوا أو احذفوا المحتويات أولاً، بعدها يمكن حذف هذا القسم أو المجموعة.', 'Move or delete the contents first, then delete this category or group.') : exception.response?.status === 422 ? label('راجعوا الحقول الموضحة أدناه.', 'Please review the highlighted fields.') : label('تعذر حفظ التغيير. حاولوا مرة ثانية.', 'Could not save this change. Please try again.'));
    } else setError(label('تعذر الاتصال. حاولوا مرة ثانية.', 'Connection failed. Please try again.'));
  }
  async function submit(event: FormEvent) {
    event.preventDefault(); if (!editor || busy) return;
    setBusy(true); setError(''); setErrors({});
    const payload: Record<string, unknown> = Object.fromEntries(fields[kind].map(field => [field.key, values[field.key]]));
    if (kind === 'items') payload.ingredients = String(values.ingredients).split('\n').map(value => value.trim()).filter(Boolean);
    if (kind === 'categories') {
      payload.service_hours = values.has_hours ? { timezone: values.hours_timezone, from: values.hours_from, to: values.hours_to } : null;
      for (const key of ['has_hours','hours_timezone','hours_from','hours_to']) delete payload[key];
    }
    let recordSaved = false;
    try {
      const saved = await saveCatalogue(kind, editor.id, payload);
      recordSaved = true;
      setEditor({ id: saved.id }); // A failed upload must never create a second record on retry.
      refresh(value => value + 1);
      if (file) await uploadCatalogueImage(kind, saved.id, file);
      setEditor(null); setNotice(label('تم الحفظ بنجاح', 'Saved successfully')); refresh(value => value + 1);
    } catch (exception) {
      report(exception);
      if (recordSaved && file) setError(label('تم حفظ البيانات، لكن تعذر رفع الصورة. اختاروا صورة أخرى أو حاولوا الحفظ مرة ثانية.', 'The details were saved, but the image upload failed. Choose another image or try saving again.'));
    }
    finally { setBusy(false); }
  }
  const imageEditor = kind === 'items' || kind === 'boardgames';
  const filtered = rows.filter(row => (!categoryFilter || String(row.category_id) === categoryFilter) && `${row.name} ${row.name_en ?? ''} ${row.code ?? ''}`.toLocaleLowerCase().includes(query.trim().toLocaleLowerCase()));
  return <>
    <Stack direction={{ xs: 'column', sm: 'row' }} gap={2} sx={{ my: 3 }}>
      <TextField label={label('ابحث بالاسم أو الرمز', 'Search by name or code')} value={query} onChange={event => setQuery(event.target.value)} InputProps={{ startAdornment: <InputAdornment position="start"><SearchRounded /></InputAdornment> }} />
      {kind === 'items' && <TextField select label={label('القسم', 'Category')} value={categoryFilter} onChange={event => setCategoryFilter(event.target.value)} sx={{ minWidth: 180 }}><MenuItem value="">{label('كل الأقسام', 'All categories')}</MenuItem>{categories.map(category => <MenuItem key={category.id} value={String(category.id)}>{category.name}</MenuItem>)}</TextField>}
      <Button variant="contained" startIcon={<AddRounded />} onClick={() => open()} disabled={loading || loadError || (kind === 'items' && !categories.length) || (kind === 'categories' && !groups.length)} sx={{ flexShrink: 0 }}>{label('إضافة جديد', 'Add new')}</Button>
    </Stack>
    {loading ? <Stack alignItems="center" sx={{ py: 6 }}><CircularProgress aria-label={label('جاري التحميل', 'Loading')} /></Stack> : loadError ? <Alert severity="error" action={<Button onClick={() => refresh(value => value + 1)}>{label('إعادة المحاولة', 'Retry')}</Button>}>{label('تعذر تحميل البيانات.', 'Could not load the records.')}</Alert> : <>
      {kind === 'items' && !categories.length && <Alert severity="info">{label('أضيفوا مجموعة وقسماً قبل إضافة الأصناف.', 'Create a group and a category before adding items.')}</Alert>}
      {!filtered.length && <Box sx={{ p: 5, textAlign: 'center', border: '1px dashed', borderColor: 'divider' }}><Typography>{query || categoryFilter ? label('ما لقينا نتائج. جرّبوا بحثاً آخر.', 'No matching records. Try another search.') : label('ماكو سجلات بعد. اضغطوا «إضافة جديد» للبدء.', 'Nothing here yet. Choose “Add new” to get started.')}</Typography></Box>}
      <Stack gap={1.5}>{filtered.map(row => <Box key={row.id} sx={{ p: { xs: 2, sm: 2.5 }, bgcolor: 'background.paper', border: '1px solid', borderColor: 'divider', display: 'flex', gap: 2, alignItems: 'center', flexWrap: 'wrap' }}>
        <Box sx={{ minWidth: 0, flex: '1 1 200px' }}><Typography fontWeight={800}>{row.name}</Typography><Typography variant="body2" color="text.secondary"><bdi>{String(row.name_en || row.code || row.slug || '')}</bdi>{kind === 'items' && <> · <bdi>{new Intl.NumberFormat('en-IQ').format(Number(row.price))} {label('د.ع', 'IQD')}</bdi></>}</Typography><Chip size="small" sx={{ mt: 1 }} label={kind === 'items' ? row.is_available ? label('متوفر', 'Available') : label('نفد حالياً', 'Sold out') : (kind === 'boardgames' ? row.is_published : row.is_active) ? label('منشور', 'Published') : label('مخفي', 'Hidden')} /></Box>
        <Stack direction="row" gap={1}><Button variant="outlined" startIcon={<EditOutlined />} aria-label={`${label('تعديل', 'Edit')} ${row.name}`} onClick={() => open(row)}>{label('تعديل', 'Edit')}</Button><Button color="error" startIcon={<DeleteOutlineRounded />} aria-label={`${label('حذف', 'Delete')} ${row.name}`} onClick={() => { setDeleting(row); setError(''); }}>{label('حذف', 'Delete')}</Button></Stack>
      </Box>)}</Stack>
    </>}
    <Dialog open={!!editor} onClose={() => { if (!busy) setEditor(null); }} fullWidth maxWidth="md" aria-labelledby="catalogue-editor-title">
      <Box component="form" onSubmit={submit}>
        <DialogTitle id="catalogue-editor-title">{editor?.id ? label('تعديل', 'Edit') : label('إضافة', 'Add')} {recordLabel}</DialogTitle>
        <DialogContent dividers>
          {error && <Alert severity="error" sx={{ mb: 3 }}>{error}</Alert>}
          <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', sm: '1fr 1fr' }, gap: 2.5, pt: 1 }}>
            {fields[kind].filter(field => !field.key.startsWith('hours_') || values.has_hours).map(field => {
              const options = field.key === 'menu_group_id' ? groups.map(group => ({ value: group.id, ar: group.name, en: String(group.name_en || group.name) })) : field.key === 'category_id' ? categories.map(category => ({ value: category.id, ar: category.name, en: String(category.name_en || category.name) })) : field.options;
              return field.type === 'switch' ? <FormControlLabel key={field.key} control={<Switch checked={!!values[field.key]} disabled={busy} onChange={(_, checked) => setValues(previous => ({ ...previous, [field.key]: checked }))} />} label={label(field.ar, field.en)} /> :
                <TextField key={field.key} label={label(field.ar, field.en)} value={values[field.key] ?? ''} disabled={busy} required={field.required || (field.key.startsWith('hours_') && !!values.has_hours)} select={field.type === 'select'} type={field.type === 'number' ? 'number' : field.type === 'time' ? 'time' : 'text'} multiline={field.type === 'multiline'} minRows={field.type === 'multiline' ? 3 : undefined} error={!!errors[field.key]} helperText={errors[field.key] || label(field.hintAr ?? '', field.hintEn ?? '')} InputLabelProps={field.type === 'time' ? { shrink: true } : undefined} inputProps={field.type === 'number' ? { min: 0, step: 1, max: field.key === 'price' ? 100000000 : 1000000 } : field.key === 'slug' ? { pattern: '[a-z0-9]+(-[a-z0-9]+)*', maxLength: 80 } : undefined} onChange={event => setValues(previous => ({ ...previous, [field.key]: field.type === 'number' || field.key.endsWith('_id') ? event.target.value === '' ? '' : Number(event.target.value) : event.target.value }))} sx={{ gridColumn: field.type === 'multiline' ? '1 / -1' : undefined }}>{options?.map(option => <MenuItem key={option.value} value={option.value}>{label(option.ar, option.en)}</MenuItem>)}</TextField>;
            })}
          </Box>
          {imageEditor && <Box sx={{ mt: 4, pt: 3, borderTop: '1px solid', borderColor: 'divider' }}><Typography variant="h6">{label('صورة الصنف', 'Photo')}</Typography>{(previewUrl || imageUrl) && <Box component="img" src={previewUrl || imageUrl!} alt={String(values.name)} sx={{ display: 'block', maxWidth: '100%', height: 160, objectFit: 'contain', my: 2 }} />}
            {errors.image && <Typography color="error" variant="body2" sx={{ my: 1 }}>{errors.image}</Typography>}
            <Button component="label" variant="outlined" disabled={busy} sx={{ mt: 1 }}>{file ? file.name : label('اختيار صورة', 'Choose image')}<input type="file" accept="image/png,image/jpeg,image/webp" hidden onChange={event => { const image = event.target.files?.[0]; if (image && (image.size > 5 * 1024 * 1024 || !['image/png','image/jpeg','image/webp'].includes(image.type))) { setError(label('اختاروا صورة PNG أو JPG أو WebP بحجم لا يزيد عن 5MB.', 'Choose a PNG, JPG or WebP image up to 5MB.')); return; } setFile(image ?? null); }} /></Button>
            {file && <Button disabled={busy} onClick={() => setFile(null)}>{label('إلغاء الصورة المختارة', 'Clear selection')}</Button>}
            {editor?.id && imageUrl && <Button color="error" disabled={busy} onClick={async () => { setBusy(true); setError(''); try { await removeCatalogueImage(kind, editor.id!); setImageUrl(null); refresh(value => value + 1); } catch (exception) { report(exception); } finally { setBusy(false); } }}>{label('إزالة الصورة الحالية', 'Remove current image')}</Button>}
            <Typography variant="caption" display="block" color="text.secondary" sx={{ mt: 1 }}>{label('PNG / JPG / WebP · حتى 5MB. تُحفظ الصورة عند الضغط على حفظ.', 'PNG / JPG / WebP · Up to 5MB. The selected image uploads when you save.')}</Typography>
          </Box>}
        </DialogContent><DialogActions><Button disabled={busy} onClick={() => setEditor(null)}>{label('إلغاء', 'Cancel')}</Button><Button type="submit" variant="contained" disabled={busy}>{busy ? label('جاري الحفظ…', 'Saving…') : label('حفظ', 'Save')}</Button></DialogActions>
      </Box>
    </Dialog>
    <Dialog open={!!deleting} onClose={() => { if (!busy) setDeleting(null); }} aria-labelledby="delete-title" fullWidth maxWidth="xs"><DialogTitle id="delete-title">{label('حذف', 'Delete')} {deleting?.name}؟</DialogTitle><DialogContent>{error && <Alert severity="error" sx={{ mb: 2 }}>{error}</Alert>}<Typography>{label('سيُحذف هذا السجل نهائياً. يمكنكم إخفاؤه من التعديل بدلاً من حذفه.', 'This permanently deletes the record. You can hide it from the editor instead.')}</Typography>{(kind === 'groups' || kind === 'categories') && <Typography color="text.secondary" sx={{ mt: 2 }}>{label('يجب نقل أو حذف محتوياته أولاً.', 'Its contents must be moved or deleted first.')}</Typography>}</DialogContent><DialogActions><Button disabled={busy} onClick={() => setDeleting(null)}>{label('إلغاء', 'Cancel')}</Button><Button color="error" variant="contained" disabled={busy} onClick={async () => { if (!deleting) return; setBusy(true); try { await deleteCatalogue(kind, deleting.id); setDeleting(null); setNotice(label('تم الحذف', 'Deleted')); refresh(value => value + 1); } catch (exception) { report(exception); } finally { setBusy(false); } }}>{label('تأكيد الحذف', 'Confirm deletion')}</Button></DialogActions></Dialog>
    <Snackbar open={!!notice} autoHideDuration={4000} onClose={() => setNotice('')}><Alert severity="success" onClose={() => setNotice('')}>{notice}</Alert></Snackbar>
  </>;
}
