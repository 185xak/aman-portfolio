import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import TechText from '../reactbits/TechText.jsx';
import { theme } from '../../data/theme.js';
import './TechHeading.css';

const FONT_FAMILY = 'Syne, Inter, sans-serif';
const FONT_WEIGHT = 700;
const LETTER_SPACING = -0.03;
const LINE_ADVANCE = 1.04;
const FIT_WIDTH_FACTOR = 0.9;
const FIT_HEIGHT_FACTOR = 0.55;

let measureCtx = null;
const getMeasureCtx = () => {
  if (!measureCtx) {
    const canvas = document.createElement('canvas');
    measureCtx = canvas.getContext('2d');
  }
  return measureCtx;
};

const clamp = (v, min, max) => Math.min(max, Math.max(min, v));

const measureLine = line => {
  const ctx = getMeasureCtx();
  if (!ctx) return { width: 1, ascent: 1, descent: 0 };
  const ref = 100;
  ctx.font = `${FONT_WEIGHT} ${ref}px ${FONT_FAMILY}`;
  if ('letterSpacing' in ctx) ctx.letterSpacing = `${LETTER_SPACING * ref}px`;
  const m = ctx.measureText(line || ' ');
  return {
    width: Math.max((m.actualBoundingBoxLeft + m.actualBoundingBoxRight) / ref, 0.0001),
    ascent: m.actualBoundingBoxAscent / ref,
    descent: m.actualBoundingBoxDescent / ref
  };
};

const wrapText = (rawText, sizePx, maxWidthPx) => {
  const paragraphs = String(rawText || '').split('\n');
  const lines = [];
  paragraphs.forEach(paragraph => {
    const words = paragraph.split(/\s+/).filter(Boolean);
    if (words.length === 0) {
      lines.push('');
      return;
    }
    let current = '';
    words.forEach(word => {
      const candidate = current ? `${current} ${word}` : word;
      const width = measureLine(candidate).width * sizePx;
      if (!current || width <= maxWidthPx) {
        current = candidate;
      } else {
        lines.push(current);
        current = word;
      }
    });
    if (current) lines.push(current);
  });
  return lines.join('\n');
};

const measureBlock = text => {
  const lines = String(text || '').split('\n');
  let maxWidth = 0;
  let maxAscent = 0;
  let maxDescent = 0;
  lines.forEach(line => {
    const m = measureLine(line);
    maxWidth = Math.max(maxWidth, m.width);
    maxAscent = Math.max(maxAscent, m.ascent);
    maxDescent = Math.max(maxDescent, m.descent);
  });
  const heightRatio = maxAscent + (lines.length - 1) * LINE_ADVANCE + maxDescent;
  return { widthRatio: maxWidth || 1, heightRatio: heightRatio || 1 };
};

export default function TechHeading({
  as: Tag = 'h2',
  text,
  size = 'md',
  align = 'left',
  className = '',
  ...rest
}) {
  const safeText = String(text || '');
  const wrapRef = useRef(null);
  const [displayText, setDisplayText] = useState(safeText);
  const [height, setHeight] = useState(null);
  const [inView, setInView] = useState(false);

  // Trigger intro animation once when the heading scrolls into view
  useEffect(() => {
    const el = wrapRef.current;
    if (!el) return undefined;
    if (typeof IntersectionObserver === 'undefined') {
      setInView(true);
      return undefined;
    }
    const io = new IntersectionObserver(
      entries => {
        if (entries.some(entry => entry.isIntersecting)) {
          setInView(true);
          io.disconnect();
        }
      },
      { rootMargin: '0px 0px -8% 0px', threshold: 0.1 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  // Wrap + compute exact height so TechText's fitted size is consistent per size class
  useLayoutEffect(() => {
    const el = wrapRef.current;
    if (!el) return undefined;

    const recompute = () => {
      const width = el.clientWidth;
      if (!width) return;
      const vw = window.innerWidth || 1440;
      const target = size === 'lg'
        ? clamp(vw * 0.058, 44, 76)
        : clamp(vw * 0.046, 38, 60);
      const maxWidthPx = width * FIT_WIDTH_FACTOR;

      let wrapped = wrapText(safeText, target, maxWidthPx);
      let metrics = measureBlock(wrapped);
      let widthBound = maxWidthPx / Math.max(metrics.widthRatio, 0.01);
      let finalSize = Math.min(target, widthBound);

      if (finalSize < target - 0.5) {
        const wrappedAtFinal = wrapText(safeText, finalSize, maxWidthPx);
        const m2 = measureBlock(wrappedAtFinal);
        const wb2 = maxWidthPx / Math.max(m2.widthRatio, 0.01);
        const f2 = Math.min(finalSize, wb2);
        wrapped = wrappedAtFinal;
        metrics = m2;
        finalSize = f2;
      }

      const nextHeight = Math.max(24, (finalSize * metrics.heightRatio) / FIT_HEIGHT_FACTOR);
      setDisplayText(prev => (prev === wrapped ? prev : wrapped));
      setHeight(prev => (prev && Math.abs(prev - nextHeight) < 0.5 ? prev : nextHeight));
    };

    recompute();
    const ro = new ResizeObserver(recompute);
    ro.observe(el);
    window.addEventListener('resize', recompute);
    if (document.fonts?.ready) {
      document.fonts.ready.then(recompute).catch(() => {});
    }
    return () => {
      ro.disconnect();
      window.removeEventListener('resize', recompute);
    };
  }, [safeText, size]);

  return (
    <>
      <Tag className="sr-only">{safeText.replace(/\n/g, ' ')}</Tag>
      <div
        ref={wrapRef}
        className={`tech-heading tech-heading--${size} tech-heading--${align}${className ? ` ${className}` : ''}`}
        style={height ? { height: `${height}px` } : undefined}
        aria-hidden="true"
      >
        {inView ? (
          <TechText
            text={displayText}
            fontFamily={FONT_FAMILY}
            fontWeight={FONT_WEIGHT}
            fontSize={200}
            letterSpacing={LETTER_SPACING}
            color="currentColor"
            accentColor={theme.accent}
            align={align}
            reach={120}
            softness={0.7}
            dashLength={3}
            dashGap={2}
            strokeWidth={1.4}
            lineStyle="dashed"
            reveal="letter"
            specks={0}
            selection={true}
            labels={true}
            draggable={false}
            bounce={0.35}
            sweep={false}
            speed={0.55}
            clickKick={true}
            intro="type"
            introDuration={1.1}
            guides={false}
            {...rest}
          />
        ) : null}
      </div>
    </>
  );
}