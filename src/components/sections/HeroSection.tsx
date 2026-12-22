import { philosophy } from '../../data/content';
import { box, clamp, mix, passed, put, useScroll } from '../../lib/scroll';

const IMG = { w: 1714, h: 800, x: 830, y: 400 }; // 원 안에 담을 사진의 중심

/* 둥근 문을 지나 정원으로 들어가요. 이어서 철학 문구가 한 줄씩 나타나요 */
const HeroSection = () => {
  const ref = useScroll<HTMLElement>((el, rect) => {
    const $ = <E extends HTMLElement>(s: string) => el.querySelector<E>(s)!;
    const stage = $('.stage'), { w: W, h: H } = box(stage);
    const p = passed(rect, stage), t = clamp(p / 0.36);
    const slot = box($('.slot')), base = box(stage), R = slot.w * 0.39;
    const cx0 = slot.left - base.left + slot.w / 2, cy0 = slot.top - base.top + slot.h / 2;
    const cx = mix(cx0, W / 2, t), cy = mix(cy0, H / 2, t);
    const r = mix(R, Math.hypot(W, H) / 2 + 8, t * t * 0.5 + t * 0.5);

    const edge = { l: Math.max(0, cx - r), r: Math.min(W, cx + r), t: Math.max(0, cy - r), b: Math.min(H, cy + r) };
    const cover = Math.max(W / IMG.w, H / IMG.h) * mix(1, 1.1, clamp((p - 0.36) / 0.64));
    const s = Math.max(mix((2 * R) / IMG.h, cover, t), (edge.b - edge.t) / IMG.h, (edge.r - edge.l) / IMG.w);
    const x = clamp(cx - IMG.x * s, edge.r - IMG.w * s, edge.l), y = clamp(cy - IMG.y * s, edge.b - IMG.h * s, edge.t);

    /* 원을 다시 그리지 않고, 둥근 창을 키우면서 안쪽 사진은 반대로 줄여 제자리에 둬요 */
    const full = Math.hypot(W, H) / 2 + 8, k = r / full, lens = $('.lens'), size = `${full * 2}px`;
    put(lens, 'width', size);
    put(lens, 'height', size);
    put(lens, 'border-radius', t === 1 ? '0' : '50%');
    put(lens, 'transform', `translate(${cx - r}px, ${cy - r}px) scale(${k})`);
    put($('.lens img'), 'transform', `translate(${(x - cx + r) / k}px, ${(y - cy + r) / k}px) scale(${s / k})`);
    put($('.shade'), 'opacity', String(clamp((p - 0.24) / 0.14) * 0.72));
    const rings = $('.rings'), wide = `${Math.round((R * 400) / 78)}px`;
    put(rings, 'width', wide);
    put(rings, 'height', wide);
    put(rings, 'transform', `translate(${cx}px, ${cy}px) scale(${r / (R * 2)}) translate(-50%, -50%)`);
    /* 사파리는 크기가 바뀌는 선 그림을 매 프레임 다시 그려요. 움직이는 동안에는 미리 그려 둔 그림으로 바꿔요 */
    const still = $('.rings-still');
    put(still, 'width', wide);
    put(still, 'height', wide);
    put(still, 'transform', rings.style.transform);
    put(rings, 'visibility', t === 0 ? 'visible' : 'hidden');
    put(still, 'visibility', t > 0 && t < 1 ? 'visible' : 'hidden');
    const h1 = $('h1');
    put(h1, 'opacity', String(1 - clamp(t / 0.3)));
    put(h1, 'transform', `translateY(${-t * H * 0.35}px)`);
    put(h1, 'visibility', t > 0.3 ? 'hidden' : 'visible');
    put($('.poem h2'), 'opacity', String(clamp((p - 0.36) / 0.05)));
    /* 한 번에 한 문장씩: 작은 말이 먼저, 큰 말이 바로 뒤에 나와요 */
    const beats = el.querySelectorAll<HTMLElement>('.beat');
    beats.forEach((beat, i) => {
      const q = p - 0.38 - i * 0.205, last = i === beats.length - 1;
      const out = last ? 1 : 1 - clamp((q - 0.16) / 0.04);
      const [small, big] = beat.children as unknown as HTMLElement[];
      put(small, 'opacity', String(clamp(q / 0.04) * out));
      put(big, 'opacity', String(clamp((q - 0.025) / 0.045) * out));
      put(beat, 'transform', `translateY(${(0.08 - clamp(q, 0, 0.2)) * 260}px)`);
      put(beat, 'visibility', q > 0 && out > 0 ? 'visible' : 'hidden');
    });
  });

  return (
    <section className="hero" id="top" ref={ref}>
      <span id="company" className="mark" />
      <div className="stage">
        <div className="gate">
          <div className="lens">
            <img src="/images/grid/GRID0.webp" alt="큰 돌과 이끼, 고사리가 있는 정원" width={IMG.w} height={IMG.h} />
            <div className="shade" />
          </div>
        </div>
        {/* 로고의 이중 원 */}
        <svg className="rings" viewBox="0 0 200 200" width="200" height="200" aria-hidden="true">
          <path pathLength={1} d="M171 156 A91 91 0 1 1 186 72" />
          <path className="thin" pathLength={1} d="M160 160 A85 85 0 1 1 178 66" />
        </svg>
        <img className="rings-still" src="/images/company/rings.webp" alt="" aria-hidden="true" decoding="async" />
        <div className="wrap hero-in">
          <h1>
            <span className="lead">시간이 지날수록 가치있는 공간.</span>
            <span className="line"><ruby>徐庭<rt>서정</rt></ruby>의 가치를</span>{' '}
            <span className="line">이야기합니다</span>
          </h1>
          <div className="slot" />
        </div>
        <div className="wrap poem">
          <h2>쉬고 싶은 공간에 대한 철학</h2>
          <div className="beats">
            {philosophy.map(([small, big]) => (
              <p className="beat" key={big}><span>{small}</span> <strong>{big}</strong></p>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
