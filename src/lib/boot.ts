import { refresh } from './scroll';

const wait = (ms: number) => new Promise<void>((r) => setTimeout(r, ms));
const ready = (img: HTMLImageElement) =>
  (img.complete ? Promise.resolve() : new Promise<void>((r) => {
    img.addEventListener('load', () => r(), { once: true });
    img.addEventListener('error', () => r(), { once: true });
  })).then(() => img.decode?.().catch(() => {}));

/* 대기 화면을 1.5초 보여 주는 동안, 뒤에서 모든 사진을 첫 화면부터 차례로 받아 풀고 화면 배치를 맞춰 둬요.
   1.5초가 지나면 바로 열고, 덜 받은 사진은 보면서 이어서 받아요 */
export function boot() {
  const screen = document.getElementById('boot');
  if (!screen) return;
  const imgs = [...document.images];
  imgs[0]?.setAttribute('fetchpriority', 'high');
  imgs.forEach((i) => { i.loading = 'eager'; });
  const fonts = document.fonts?.ready ?? Promise.resolve();
  fonts.then(refresh);
  Promise.all([fonts, ...imgs.map(ready)]).then(refresh); // 사진이 다 오면 자리를 한 번 더 맞춰요
  wait(1500).then(() => {
    refresh();
    requestAnimationFrame(() => {
      document.documentElement.classList.remove('booting');
      screen.classList.add('gone');
      setTimeout(() => screen.remove(), 1200);
    });
  });
}
