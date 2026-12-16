import { SearchRounded, CloseRounded } from '@mui/icons-material';
import { Box, Button, Chip, Container, IconButton, InputAdornment, Stack, TextField, Typography } from '@mui/material';
import { useState } from 'react';
import { CollectionArt, MindCard, MindLabel, MindSection } from '../components/Mind';
import { HeroCarousel } from '../components/HeroCarousel';
import { boardGameSlides } from '../content/bowlingSlides';
import { filterGames, gameCategories } from '../content/boardgames';

export function BoardGamesPage() {
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState<keyof typeof gameCategories>('all');
  const games = filterGames(query, category);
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
        <Box><Typography variant="h2" sx={{ fontSize: '2rem' }}>دليل الألعاب</Typography><Typography variant="body2" color="text.secondary">كتالوج تجريبي للتعرّف على الألعاب؛ لا يمثّل المخزون الفعلي. الأوقات تقريبية وتختلف حسب الإصدار.</Typography></Box>
        <TextField label="ابحث باسم اللعبة" value={query} onChange={event => setQuery(event.target.value)} sx={{ width: { xs: '100%', sm: 320 }, flexShrink: 0 }} InputProps={{ startAdornment: <InputAdornment position="start"><SearchRounded /></InputAdornment>, endAdornment: query ? <InputAdornment position="end"><IconButton aria-label="مسح البحث" onClick={() => setQuery('')}><CloseRounded /></IconButton></InputAdornment> : undefined }} />
      </Stack>
      <Stack component="div" role="group" aria-label="تصنيف الألعاب" direction="row" useFlexGap flexWrap="wrap" gap={1} sx={{ mb: 3 }}>{Object.entries(gameCategories).map(([id, label]) => <Chip key={id} label={label} clickable color={id === category ? 'primary' : 'default'} aria-pressed={id === category} onClick={() => setCategory(id as keyof typeof gameCategories)} />)}</Stack>
      <Typography role="status" aria-live="polite" variant="body2" color="text.secondary" sx={{ mb: 3 }}>{games.length} لعبة تجريبية</Typography>
      <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', sm: 'repeat(2, minmax(0, 1fr))', md: 'repeat(3, minmax(0, 1fr))' }, gap: 3 }}>
        {games.map(game => <MindCard key={game.id} component="article" aria-labelledby={`game-${game.id}`} sx={{ p: 0 }}>
          <Box sx={{ height: 180, bgcolor: 'accent.yellowSoft', borderBottom: '1px solid', borderColor: 'divider', position: 'relative' }}>{game.image
            // Every box sits the same way: cut out, same size, on one soft backdrop with the same shadow.
            ? <Box sx={{ height: '100%', display: 'grid', placeItems: 'center', background: 'radial-gradient(circle at 50% 45%, var(--mind-paper, #fffaf0) 0%, transparent 75%)' }}><Box component="img" src={game.image} alt={`علبة لعبة ${game.name}`} loading="lazy" sx={{ maxHeight: 140, maxWidth: '78%', objectFit: 'contain', display: 'block', borderRadius: '3px', filter: 'drop-shadow(0 10px 14px rgba(0,0,0,.28))' }} /></Box>
            : <CollectionArt kind={game.art} />}<Typography sx={{ position: 'absolute', top: 12, insetInlineStart: 16, fontSize: '.65rem', letterSpacing: '.1em', color: 'text.secondary' }} dir="ltr">{game.id.toUpperCase()}</Typography></Box>
          <Box sx={{ p: 3, display: 'flex', flexDirection: 'column', flexGrow: 1 }}><MindLabel>{gameCategories[game.category]}</MindLabel><Typography id={`game-${game.id}`} component="h3" variant="h5" dir="ltr" sx={{ textAlign: 'start', mb: 1 }}>{game.name}</Typography><Typography color="text.secondary" variant="body2" sx={{ flexGrow: 1, mb: 3 }}>{game.description}</Typography><Box component="dl" sx={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 1, m: 0, pt: 2, borderTop: '1px dashed', borderColor: 'divider', '& dt': { color: 'text.secondary', fontSize: '.72rem', mb: .5 }, '& dd': { m: 0, fontSize: '.85rem', fontWeight: 700 } }}><Box><dt>اللاعبون</dt><dd><bdi>{game.players}</bdi></dd></Box><Box><dt>دقيقة تقريباً</dt><dd><bdi>{game.minutes}</bdi></dd></Box><Box><dt>المستوى</dt><dd>{game.difficulty}</dd></Box></Box></Box>
        </MindCard>)}
      </Box>
      {games.length === 0 && <Box sx={{ textAlign: 'center', py: 8, border: '1px dashed', borderColor: 'divider' }}><Typography variant="h3">ما لقينا لعبة بهذا الاسم</Typography><Typography color="text.secondary" sx={{ my: 2 }}>جرّبوا اسماً آخر أو اختاروا كل الألعاب.</Typography><Button variant="outlined" onClick={clear}>مسح البحث والفلاتر</Button></Box>}
    </MindSection>
  </>;
}
