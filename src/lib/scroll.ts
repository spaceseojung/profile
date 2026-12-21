import { useLayoutEffect, useRef } from 'react';

/* 모든 움직임은 지금 스크롤 위치로만 계산해요. 멈추면 멈추고, 올리면 그대로 되돌아가요 */
/* "동작 줄이기"를 켰거나 폰을 눕혀 화면이 너무 낮으면, 움직임 없는 배치로 보여줘요 */
const wide = matchMedia('(prefers-reduced-motion: no-preference) and (min-height: 480px), (prefers-reduced-motion: no-preference) and (orientation: portrait)');
export let motion = wide.matches;
document.documentElement.classList.toggle('motion', motion);
wide.addEventListener('change', () => {
  motion = wide.matches;
  document.documentElement.classList.toggle('motion', motion);
  if (!motion) document.querySelectorAll('main [style]').forEach((el) => el.removeAttribute('style'));
  last = new WeakMap();
  askAll();
});

export const clamp = (n: number, a = 0, b = 1) => Math.min(b, Math.max(a, n));
export const mix = (a: number, b: number, t: number) => a + (b - a) * t;

/* 구형 폰에서도 매끄럽도록: 위치는 화면 크기나 배치가 바뀔 때만 한 번 재고,
   스크롤 중에는 저장해 둔 값에 스크롤 거리만 빼서 계산해요. 화면에는 바뀐 값만 써요 */
let epoch = 1;
export const remeasure = () => { epoch++; };
type Box = { e: number; top: number; left: number; w: number; h: number };
const boxes = new WeakMap<Element, Box>();
export const box = (el: Element) => {
  let b = boxes.get(el);
  if (!b || b.e !== epoch) {
    const r = el.getBoundingClientRect();
    b = { e: epoch, top: r.top + scrollY, left: r.left, w: r.width, h: r.height };
    boxes.set(el, b);
  }
  return b;
};
/* 배치가 바뀔 때만 다시 계산하는 값 */
export const keep = <T,>(f: () => T) => {
  let v: T, e = 0;
  return () => (e === epoch ? v : ((e = epoch), (v = f())));
};
let last = new WeakMap<Element, Record<string, string>>();
export const put = (el: HTMLElement | SVGElement, k: string, v: string) => {
  let m = last.get(el);
  if (!m) last.set(el, (m = {}));
  if (m[k] === v) return;
  m[k] = v;
  el.style.setProperty(k, v);
};

export type Rect = { top: number; bottom: number; height: number };
const draws = new Set<(y: number) => void>();
let id = 0, all = false;
const run = () => {
  id = 0;
  if (motion) { const y = scrollY; draws.forEach((d) => d(y)); }
  all = false;
};
const ask = () => { id ||= requestAnimationFrame(run); };
addEventListener('scroll', ask, { passive: true });
/* 화면 크기·배치가 바뀌면 다시 재고, 멀리 있는 구역까지 한 번에 맞춰요 */
const askAll = () => { epoch++; all = true; ask(); };
export const refresh = askAll;
addEventListener('resize', askAll);
/* 사진 칸은 크기가 미리 정해져 있어서, 사진이 도착해도 다시 잴 필요가 없어요. 페이지 크기가 실제로 바뀔 때만 다시 재요 */
addEventListener('load', ask, true);
document.fonts?.ready.then(askAll);
if (typeof ResizeObserver !== 'undefined') new ResizeObserver(askAll).observe(document.documentElement);

/* 화면 근처에 있을 때만 draw를 불러요. 근처의 구역만 그래픽 메모리를 써요(.near) */
export function useScroll<T extends HTMLElement>(draw: (el: T, rect: Rect) => void) {
  const ref = useRef<T>(null);
  useLayoutEffect(() => {
    let near: boolean | undefined;
    const step = (y: number) => {
      const el = ref.current;
      if (!el) return;
      const b = box(el), top = b.top - y, rect = { top, bottom: top + b.h, height: b.h };
      const on = rect.bottom > -innerHeight && rect.top < innerHeight * 2;
      if (on !== near) {
        el.classList.toggle('near', (near = on));
        /* 화면에 들어오기 전에 사진을 미리 받아 풀어 둬요. 들어오는 순간 멈칫하지 않게 */
        if (on) el.querySelectorAll('img').forEach((i) => { i.loading = 'eager'; i.decode?.().catch(() => {}); });
      }
      if (all || on) draw(el, rect);
    };
    if (motion) step(scrollY);
    draws.add(step);
    ask();
    return () => { draws.delete(step); };
  }, []);
  return ref;
}

/* 고정 장면이 얼마나 지나갔는지 0~1. 폰 주소창이 접혀도 높이가 변하지 않는 .stage로 계산해요 */
export const passed = (rect: Rect, stage: HTMLElement) =>
  clamp(-rect.top / Math.max(1, rect.height - box(stage).h));

export const narrow = matchMedia('(max-width: 760px)');

/* 폰에서는 스크롤과 따로 노는 느낌이 없도록, 화면에 들어올 때 한 번만 부드럽게 자리를 잡아요 */
const seen = typeof IntersectionObserver === 'undefined' ? null : new IntersectionObserver((list) => {
  list.forEach((e) => { if (e.isIntersecting) { e.target.classList.add('in'); seen!.unobserve(e.target); } });
}, { rootMargin: '0px 0px -8% 0px' });
export const settle = (el: HTMLElement) => {
  if (el.dataset.s) return;
  el.dataset.s = '1';
  if (seen) seen.observe(el); else el.classList.add('in');
};

/* 옆으로 지나가는 사진은 미리 받아 둬요 */
export const preload = (el: HTMLElement) =>
  el.querySelectorAll<HTMLImageElement>('img[loading="lazy"]').forEach((i) => { i.loading = 'eager'; });

/* 새로고침하면 보던 자리로, #주소로 열면 그 구역으로 가요 */
export function restoreScroll() {
  const key = 'scroll:' + location.pathname;
  history.scrollRestoration = 'manual';
  addEventListener('pagehide', () => { try { sessionStorage.setItem(key, String(scrollY)); } catch { /* 저장이 막힌 브라우저 */ } });
  const [entry] = performance.getEntriesByType('navigation') as PerformanceNavigationTiming[];
  requestAnimationFrame(() => {
    let y = 0;
    try { y = Number(sessionStorage.getItem(key)); } catch { /* 저장이 막힌 브라우저 */ }
    if (entry?.type !== 'navigate' && y) scrollTo(0, y);
    else if (location.hash.length > 1) document.getElementById(location.hash.slice(1))?.scrollIntoView();
  });
}
