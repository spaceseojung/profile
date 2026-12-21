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
  askAll();
});

export const clamp = (n: number, a = 0, b = 1) => Math.min(b, Math.max(a, n));
export const mix = (a: number, b: number, t: number) => a + (b - a) * t;

const draws = new Set<() => void>();
let id = 0, all = false;
const run = () => { id = 0; if (motion) draws.forEach((d) => d()); all = false; };
const ask = () => { id ||= requestAnimationFrame(run); };
addEventListener('scroll', ask, { passive: true });
/* 화면 크기가 바뀌면 멀리 있는 구역의 길이까지 한 번에 다시 계산해요 */
const askAll = () => { all = true; ask(); };
addEventListener('resize', askAll);
addEventListener('load', ask, true); // 사진이 늦게 도착해도 자리를 다시 맞춰요
document.fonts?.ready.then(ask);

/* 화면 근처에 있을 때만 draw를 불러요 */
export function useScroll<T extends HTMLElement>(draw: (el: T, rect: DOMRect) => void) {
  const ref = useRef<T>(null);
  useLayoutEffect(() => {
    const step = () => {
      const el = ref.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      if (all || rect.bottom > -innerHeight && rect.top < innerHeight * 2) draw(el, rect);
    };
    if (motion) draw(ref.current!, ref.current!.getBoundingClientRect());
    draws.add(step);
    ask();
    return () => { draws.delete(step); };
  }, []);
  return ref;
}

/* 고정 장면이 얼마나 지나갔는지 0~1. 폰 주소창이 접혀도 높이가 변하지 않는 .stage로 계산해요 */
export const passed = (rect: DOMRect, stage: HTMLElement) =>
  clamp(-rect.top / Math.max(1, rect.height - stage.offsetHeight));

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
