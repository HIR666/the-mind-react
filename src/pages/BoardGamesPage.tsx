import { SearchRounded, CloseRounded } from '@mui/icons-material';
import { Alert, Box, Button, Chip, Container, IconButton, InputAdornment, Skeleton, Stack, TextField, Typography } from '@mui/material';
import { useEffect, useState } from 'react';
import { CollectionArt, MindCard, MindLabel, MindSection } from '../components/Mind';
import { HeroCarousel } from '../components/HeroCarousel';
import { boardGameSlides } from '../content/bowlingSlides';
import { fetchBoardGames, gameCategories, type ManagedBoardGame } from '../services/boardgames';

function GameArtwork({ game }: { game: ManagedBoardGame }) {
  const [failedUrl, setFailedUrl] = useState<string | null>(null);
  if (!game.image_url || game.image_url === failedUrl) return <CollectionArt kind={game.art} />;
  return <Box sx={{ height: '100%', display: 'grid', placeItems: 'center' }}><Box component="img" src={game.image_url} alt={`علبة لعبة ${game.name}`} loading="lazy" decoding="async" onError={() => setFailedUrl(game.image_url)} sx={{ maxHeight: 140, maxWidth: '78%', objectFit: 'contain', display: 'block', borderRadius: '3px', filter: 'drop-shadow(0 6px 8px rgba(0,0,0,.18))' }} /></Box>;
}

export function BoardGamesPage() {
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState<keyof typeof gameCategories>('all');
  const [records, setRecords] = useState<ManagedBoardGame[]>([]);
  const [loading, setLoading] = useState(true);
  const [failed, setFailed] = useState(false);
  const [revision, setRevision] = useState(0);
  useEffect(() => {
    const controller = new AbortController();
    setLoading(true); setFailed(false);
    let started = Date.now();
    const refresh = () => { if (document.visibilityState === 'visible' && Date.now() - started >= 60000) { started = Date.now(); setRevision(value => value + 1); } };
    window.addEventListener('focus', refresh);
    document.addEventListener('visibilitychange', refresh);
    fetchBoardGames(controller.signal).then(data => { if (!controller.signal.aborted) setRecords(data); })
      .catch(() => { if (!controller.signal.aborted) setFailed(true); })
      .finally(() => { if (!controller.signal.aborted) setLoading(false); });
    return () => { controller.abort(); window.removeEventListener('focus', refresh); document.removeEventListener('visibilitychange', refresh); };
  }, [revision]);
  const games = records.filter(game => (category === 'all' || game.category === category) && `${game.name} ${game.name_en} ${game.aliases}`.toLocaleLowerCase().includes(query.trim().toLocaleLowerCase()));
  const clear = () => { setQuery(''); setCategory('all'); };
  return <>
    <Container sx={{ pt: { xs: 5, md: 8 } }}>
      <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', md: '1.4fr 1fr' }, alignItems: 'center', gap: 3, borderBottom: '2px solid', borderColor: 'var(--mind-borderStrong)', pb: 4 }}>
        <Box><MindLabel>THE MIND / BOARD GAMES — 02</MindLabel><Typography variant="h1" sx={{ fontSize: { xs: '3.2rem', md: '5.5rem' } }}>على نفس الطاولة.</Typography><Typography color="text.secondary" sx={{ maxWidth: 550, mt: 2, fontSize: '1.1rem' }}>ورق، ضحك، وخطّة تتغيّر بكل دور. استكشفوا ألعاب الطاولة واختاروا اللعبة اللي تناسب جمعتكم.</Typography></Box>
        <Box sx={{ height: { xs: 220, md: 260 }, border: '1px solid', borderColor: 'divider', bgcolor: 'background.paper', position: 'relative', overflow: 'hidden' }}><HeroCarousel slides={boardGameSlides} fill effect="fade" controls="none" /></Box>
      </Box>
    </Container>
    <MindSection sx={{ pt: { xs: 4, md: 5 } }}>
      <Stack direction={{ xs: 'column', sm: 'row' }} gap={3} alignItems={{ sm: 'center' }} justifyContent="space-between" sx={{ mb: 3 }}>
        <Box><Typography variant="h2" sx={{ fontSize: '2rem' }}>دليل الألعاب</Typography><Typography variant="body2" color="text.secondary">استكشفوا ألعاب الطاولة. الأوقات تقريبية وتختلف حسب الإصدار وقواعد اللعب.</Typography></Box>
        <TextField label="ابحث باسم اللعبة" value={query} onChange={event => setQuery(event.target.value)} sx={{ width: { xs: '100%', sm: 320 }, flexShrink: 0 }} InputProps={{ startAdornment: <InputAdornment position="start"><SearchRounded /></InputAdornment>, endAdornment: query ? <InputAdornment position="end"><IconButton aria-label="مسح البحث" onClick={() => setQuery('')}><CloseRounded /></IconButton></InputAdornment> : undefined }} />
      </Stack>
      <Stack component="div" role="group" aria-label="تصنيف الألعاب" direction="row" useFlexGap flexWrap="wrap" gap={1} sx={{ mb: 3 }}>{Object.entries(gameCategories).map(([id, label]) => <Chip key={id} label={label} clickable color={id === category ? 'primary' : 'default'} aria-pressed={id === category} onClick={() => setCategory(id as keyof typeof gameCategories)} />)}</Stack>
      {loading && <Box role="status" aria-label="جاري تحميل الألعاب"><Skeleton height={240} /></Box>}
      {failed && <Alert severity="error" action={<Button onClick={() => setRevision(value => value + 1)}>إعادة المحاولة</Button>}>تعذر تحميل الألعاب.</Alert>}
      {!loading && !failed && <><Typography role="status" aria-live="polite" variant="body2" color="text.secondary" sx={{ mb: 3 }}>{games.length} لعبة</Typography>
      <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', sm: 'repeat(2, minmax(0, 1fr))', md: 'repeat(3, minmax(0, 1fr))' }, gap: 3 }}>
        {games.map(game => <MindCard key={game.id} component="article" aria-labelledby={`game-${game.id}`} sx={{ p: 0 }}>
          <Box sx={{ height: 180, bgcolor: 'accent.yellowSoft', borderBottom: '1px solid', borderColor: 'divider', position: 'relative' }}><GameArtwork game={game} /><Typography sx={{ position: 'absolute', top: 12, insetInlineStart: 16, fontSize: '.65rem', letterSpacing: '.1em', color: 'text.secondary' }} dir="ltr">{game.slug.toUpperCase()}</Typography></Box>
          <Box sx={{ p: 3, display: 'flex', flexDirection: 'column', flexGrow: 1 }}><MindLabel>{gameCategories[game.category]}</MindLabel><Typography id={`game-${game.id}`} component="h3" variant="h5" dir="auto" sx={{ textAlign: 'start', mb: 1 }}>{game.name}</Typography>{game.name_en && <Typography variant="body2" dir="ltr" color="text.secondary" sx={{ mb: 1 }}>{game.name_en}</Typography>}<Typography color="text.secondary" variant="body2" sx={{ flexGrow: 1, mb: 3 }}>{game.description}</Typography><Box component="dl" sx={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 1, m: 0, pt: 2, borderTop: '1px dashed', borderColor: 'divider', '& dt': { color: 'text.secondary', fontSize: '.72rem', mb: .5 }, '& dd': { m: 0, fontSize: '.85rem', fontWeight: 700 } }}><Box><dt>اللاعبون</dt><dd><bdi>{game.players}</bdi></dd></Box><Box><dt>دقيقة تقريباً</dt><dd><bdi>{game.minutes}</bdi></dd></Box><Box><dt>المستوى</dt><dd>{game.difficulty}</dd></Box></Box></Box>
        </MindCard>)}
      </Box>
      {games.length === 0 && <Box sx={{ textAlign: 'center', py: 8, border: '1px dashed', borderColor: 'divider' }}><Typography variant="h3">{records.length ? 'ما لقينا لعبة بهذا الاسم' : 'الألعاب راح تظهر هنا قريباً'}</Typography><Typography color="text.secondary" sx={{ my: 2 }}>جرّبوا اسماً آخر أو اختاروا كل الألعاب.</Typography><Button variant="outlined" onClick={clear}>مسح البحث والفلاتر</Button></Box>}
    </>}</MindSection>
  </>;
}
