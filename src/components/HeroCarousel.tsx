import { ChevronLeftRounded, ChevronRightRounded } from '@mui/icons-material';
import { Box, IconButton, type SxProps, type Theme } from '@mui/material';
import { useEffect, useRef, useState, type SyntheticEvent } from 'react';

/** A photo, or a short muted clip when `video` is set (`src` is then its poster). */
/** `contain` shows the whole image (for a logo or sign) on the paper background instead of cropping it. */
export interface HeroSlide { src: string; alt: string; video?: string; fit?: 'cover' | 'contain' }

function Slide({ slide, active, sx, onEnded }: { slide: HeroSlide; active: boolean; sx: object; onEnded?: (e: SyntheticEvent<HTMLVideoElement>) => void }) {
  const ref = useRef<HTMLVideoElement>(null);
  // A clip plays from the start while its slide shows; the carousel moves on when it ends.
  useEffect(() => {
    const video = ref.current;
    if (!video) return;
    if (active) { video.currentTime = 0; video.play().catch(() => undefined); } else video.pause();
  }, [active]);
  if (!slide.video) return <Box component="img" src={slide.src} alt={slide.alt} aria-hidden={!active} sx={slide.fit === 'contain' ? { ...sx, objectFit: 'contain', p: 0, transform: 'scale(1.18)', mixBlendMode: 'multiply' } : sx} />;
  return <Box component="video" ref={ref} src={slide.video} poster={slide.src} aria-label={slide.alt} aria-hidden={!active} muted loop={!onEnded} playsInline preload="auto" onEnded={onEnded} sx={sx} />;
}

interface HeroCarouselProps {
  slides: HeroSlide[];
  /** Fixed height; leave out with `fill` to cover the positioned parent. */
  height?: Record<string, string | number>;
  /** Cover the nearest positioned parent (photo behind hero text). */
  fill?: boolean;
  /** `slide` moves left/right; `fade` cross-fades in place. */
  effect?: 'slide' | 'fade';
  interval?: number;
  /** `top`: arrows and dots grouped in one row at the top centre, clear of text on the sides. */
  controls?: 'sides' | 'top' | 'none';
  /** Wait for a clip to end before moving on (default). `false` treats clips like photos: they loop and switch on the timer. */
  waitForClips?: boolean;
}

const arrowSx = { bgcolor: 'rgba(0,0,0,.45)', color: '#fff', '&:hover': { bgcolor: 'rgba(0,0,0,.65)' } } as const;
const imgSx = { width: '100%', height: '100%', objectFit: 'cover', display: 'block' } as const;

/** Photo carousel: auto-advances, arrows, dots and swipe. Slides or fades. */
export function HeroCarousel({ slides, height, fill = false, effect = 'slide', interval = 3000, controls = 'sides', waitForClips = true }: HeroCarouselProps) {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const touchX = useRef<number | null>(null);
  const count = slides.length;
  const go = (step: number) => setIndex((i) => (i + step + count) % count);

  const onVideo = waitForClips && Boolean(slides[index]?.video);
  const reducedMotion = typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const autoplay = count > 1 && !reducedMotion;

  // A photo stays `interval` ms; a clip slide waits for its clip to end instead.
  useEffect(() => {
    if (paused || !autoplay || onVideo) return;
    const timer = window.setTimeout(() => setIndex((i) => (i + 1) % count), interval);
    return () => window.clearTimeout(timer);
  }, [paused, autoplay, onVideo, index, count, interval]);
  // While hovered the clip replays instead of moving on.
  const onClipEnd = (e: SyntheticEvent<HTMLVideoElement>) => {
    if (paused) e.currentTarget.play().catch(() => undefined);
    else go(1);
  };

  // Behind hero text on phones the side arrows would cover the copy; swipe and the dots do the job there.
  const arrowBoxSx = { position: 'absolute', top: '50%', transform: 'translateY(-50%)', zIndex: 2, display: fill ? { xs: 'none', md: 'block' } : 'block' } as const;
  const prev = <IconButton aria-label="الصورة السابقة" onClick={() => go(-1)} size="small" sx={arrowSx}><ChevronLeftRounded /></IconButton>;
  const next = <IconButton aria-label="الصورة التالية" onClick={() => go(1)} size="small" sx={arrowSx}><ChevronRightRounded /></IconButton>;
  const dots = (
    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
      {slides.map((slide, i) => (
        <Box key={slide.src} component="button" type="button" aria-label={`الصورة ${i + 1}`} aria-current={i === index} onClick={() => setIndex(i)} sx={{ width: i === index ? 22 : 9, height: 9, p: 0, border: 0, borderRadius: 9, cursor: 'pointer', bgcolor: i === index ? '#fff' : 'rgba(255,255,255,.55)', transition: 'all .3s ease' }} />
      ))}
    </Box>
  );

  return (
    <Box
      role="region" aria-roledescription="carousel" aria-label="صور ذا مايند" dir="ltr"
      onMouseEnter={() => { if (controls !== 'none') setPaused(true); }} onMouseLeave={() => setPaused(false)}
      onTouchStart={(e) => { touchX.current = e.touches[0].clientX; }}
      onTouchEnd={(e) => { if (touchX.current === null) return; const dx = e.changedTouches[0].clientX - touchX.current; if (Math.abs(dx) > 40) go(dx < 0 ? 1 : -1); touchX.current = null; }}
      sx={(fill ? { position: 'absolute', inset: 0, overflow: 'hidden' } : { position: 'relative', overflow: 'hidden', height }) as SxProps<Theme>}
    >
      {effect === 'fade'
        ? slides.map((slide, i) => (
          <Slide key={slide.src} slide={slide} active={i === index} onEnded={autoplay && waitForClips ? onClipEnd : undefined} sx={{ ...imgSx, position: 'absolute', inset: 0, opacity: i === index ? 1 : 0, transition: 'opacity 1s ease' }} />
        ))
        : /* Inline style, not sx: the RTL stylis plugin would mirror translateX. */
        <Box style={{ transform: `translateX(-${index * 100}%)` }} sx={{ display: 'flex', height: '100%', transition: 'transform .6s ease' }}>
          {slides.map((slide, i) => <Slide key={slide.src} slide={slide} active={i === index} onEnded={autoplay && waitForClips ? onClipEnd : undefined} sx={{ ...imgSx, flex: '0 0 100%' }} />)}
        </Box>}
      {/* Same controls everywhere: arrows on the sides, dots centred. Behind hero text (fill) the dots
          sit at the top so they stay clear of the text and buttons, and zIndex keeps them above the overlay. */}
      {count > 1 && controls === 'top' && (
        <Box style={{ left: 0, right: 0 }} sx={{ position: 'absolute', top: 14, zIndex: 2, display: 'flex', justifyContent: 'center', alignItems: 'center', gap: 1.5 }}>{prev}{dots}{next}</Box>
      )}
      {count > 1 && controls === 'sides' && <>
        <Box style={{ left: 8 }} sx={arrowBoxSx}>{prev}</Box>
        <Box style={{ right: 8 }} sx={arrowBoxSx}>{next}</Box>
        <Box style={{ left: 0, right: 0 }} sx={{ position: 'absolute', ...(fill ? { top: 14 } : { bottom: 10 }), display: 'flex', justifyContent: 'center', zIndex: 2 }}>{dots}</Box>
      </>}
    </Box>
  );
}
