import { Box, Tab, Tabs, Typography } from '@mui/material';
import { useState } from 'react';
import { CatalogueManager } from './CatalogueManager';
import { useAdmin } from './AdminContext';
import type { CatalogueKind } from '../../services/catalogueAdmin';
export function AdminMenuPage() {
  const { language } = useAdmin(); const ar = language === 'ar';
  const [kind, setKind] = useState<CatalogueKind>('items');
  return <><Typography component="h1" variant="h3">{ar ? 'إدارة المنيو' : 'Menu management'}</Typography><Typography color="text.secondary" sx={{ mt: 1, mb: 3 }}>{ar ? 'المجموعات الرئيسية ← الأقسام ← الأصناف. التغييرات المحفوظة تظهر في المنيو العام.' : 'Top groups → categories → items. Saved changes appear on the public menu.'}</Typography><Tabs value={kind} onChange={(_, value) => setKind(value)} variant="scrollable" aria-label={ar ? 'أقسام إدارة المنيو' : 'Menu management sections'}>{[['items', 'الأصناف', 'Items'], ['categories', 'الأقسام', 'Categories'], ['groups', 'المجموعات', 'Groups']].map(([value, arabic, english]) => <Tab key={value} id={`admin-menu-tab-${value}`} aria-controls="admin-menu-panel" value={value} label={ar ? arabic : english} />)}</Tabs><Box id="admin-menu-panel" role="tabpanel" aria-labelledby={`admin-menu-tab-${kind}`}><CatalogueManager key={kind} kind={kind} /></Box></>;
}
export function AdminBoardGamesPage() {
  const { language } = useAdmin(); const ar = language === 'ar';
  return <><Typography component="h1" variant="h3">{ar ? 'إدارة ألعاب الطاولة' : 'Board games'}</Typography><Typography color="text.secondary" sx={{ mt: 1 }}>{ar ? 'أضيفوا الألعاب وصورها وتفاصيلها. فعّلوا النشر حتى تظهر اللعبة للزوار.' : 'Add games, images and details. Publish a game when it is ready for visitors.'}</Typography><CatalogueManager kind="boardgames" /></>;
}
