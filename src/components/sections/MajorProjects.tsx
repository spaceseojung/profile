import Img from '../common/Img';
import { pairs, projects } from '../../data/content';
import { at, box, clamp, keep, narrow, passed, preload, put, remeasure, settle, useScroll } from '../../lib/scroll';

/* 큰 사진과 작은 사진을 두 장씩 묶어요 */
const pairUp = projects.flatMap((p, i) => (i % 2 ? [] : [[p, projects[i + 1]] as const]));

/* 산책로를 따라 시공 사례를 지나가요. 넓은 화면은 옆으로, 폰은 아래로 걸어요 */
const Walk = () => {
  /* 배치가 바뀔 때만 재는 값 */
  const geo = keep(() => {
    const el = ref.current!, stage = el.querySelector<HTMLElement>('.stage')!, track = el.querySelector<HTMLElement>('.track')!;
    return {
      sw: track.scrollWidth, w: stage.offsetWidth, h: stage.offsetHeight,
      smalls: [...el.querySelectorAll<HTMLElement>('.small')].map((f) => ({ f, c: f.parentElement!.offsetLeft + f.parentElement!.offsetWidth / 2 })),
    };
  });
  const ref = useScroll<HTMLElement>((el, rect) => {
    const stage = el.querySelector<HTMLElement>('.stage')!, track = el.querySelector<HTMLElement>('.track')!;
    const across = el.querySelector<HTMLElement>('.path')!;
    if (narrow.matches) {
      put(el, 'height', '');
      put(track, 'transform', '');
      el.querySelectorAll<HTMLElement>('figure').forEach((f) => { put(f, 'transform', ''); settle(f); });
      return;
    }
    preload(el);
    el.querySelectorAll<HTMLElement>('.big').forEach((f) => put(f, 'transform', ''));
    const g = geo(), travel = Math.max(0, g.sw - g.w), height = `${travel + g.h}px`;
    if (el.style.height !== height) {
      put(el, 'height', height);
      remeasure();
      const b = box(el), top = b.top - at();
      rect = { top, bottom: top + b.h, height: b.h };
    }
    const x = passed(rect, stage) * travel;
    put(track, 'transform', `translateX(${-x}px)`);
    /* 작은 사진은 조금 더 멀리 있는 것처럼 살짝 다르게 움직여요 */
    g.smalls.forEach(({ f, c }) => put(f, 'transform', `translateX(${clamp((c - x) / g.w - 0.5, -1, 1) * g.w * 0.05}px)`));
    put(across, 'clip-path', `inset(0 ${Math.max(0, g.sw - x - g.w * 0.72)}px 0 0)`);
  });

  return (
    <section id="projects" className="walk" ref={ref}>
      <div className="stage">
        <div className="track">
          <svg className="path" viewBox="0 0 1200 100" preserveAspectRatio="none" aria-hidden="true">
            <path d="M0 62 C60 62 80 20 150 24 S250 88 330 80 S440 18 520 26 S640 90 720 78 S830 14 920 28 S1050 86 1110 70 S1180 44 1200 44" />
          </svg>
          <svg className="path down" viewBox="0 0 100 1200" preserveAspectRatio="none" aria-hidden="true">
            <path d="M50 0 C50 40 88 50 86 110 S14 170 14 240 S88 300 88 380 S12 440 12 520 S86 590 86 670 S14 730 14 810 S88 870 88 950 S14 1010 14 1090 S50 1150 50 1200" />
          </svg>
          <h2>주요 시공 경력</h2>
          {pairUp.map(([a, b], i) => (
            <div className="post" key={a.src}>
              {(i % 2 ? [b, a] : [a, b]).map((p) => (
                <figure key={p.src} className={p === a ? 'big' : 'small'}>
                  <Img src={p.src} alt={p.alt} sizes="(max-width: 760px) 60vw, 34vw" />
                  <figcaption>{p.title}</figcaption>
                </figure>
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

/* 작업 중인 현장 위로 완성된 모습이 원으로 열려요 */
const Turn = ({ pair }: { pair: (typeof pairs)[number] }) => {
  const frameSize = keep(() => { const f = ref.current!.querySelector<HTMLElement>('.frame')!; return [f.offsetWidth, f.offsetHeight]; });
  const ref = useScroll<HTMLElement>((el, rect) => {
    const stage = el.querySelector<HTMLElement>('.stage')!;
    const t = clamp((passed(rect, stage) - 0.04) / 0.82);
    /* 둥근 창을 키우고 안쪽 사진은 반대로 줄여요. 다시 그리지 않아서 폰에서도 매끄러워요 */
    const [w, h] = frameSize(), full = Math.hypot(w, h) / 2 + 4, k = Math.max(t, 0.002);
    const lens = el.querySelector<HTMLElement>('.lens')!, edge = el.querySelector<HTMLElement>('.edge')!, photo = el.querySelector<HTMLElement>('.after')!;
    const d = `${full * 2}px`;
    [lens, edge].forEach((e) => { put(e, 'width', d); put(e, 'height', d); });
    put(photo, 'width', `${w}px`);
    put(photo, 'height', `${h}px`);
    put(lens, 'transform', `translate(-50%, -50%) scale(${k})`);
    put(edge, 'transform', `translate(-50%, -50%) scale(${t ? k + 2 / full : 0})`);
    put(photo, 'transform', `translate(-50%, -50%) scale(${1 / k})`);
    const [a, b] = el.querySelectorAll<HTMLElement>('.state span');
    put(a, 'opacity', String(1 - 0.55 * t));
    put(b, 'opacity', String(0.45 + 0.55 * t));
    put(el.querySelector<HTMLElement>('.state i')!, 'transform', `scaleX(${t})`);
  });

  return (
    <article className="turn" ref={ref}>
      <div className="stage">
        <div className="frame">
          <Img src={pair.before} alt={`시공 중: ${pair.a}`} sizes="(max-width: 760px) 100vw, 1280px" />
          <div className="edge"><span /></div>
          <div className="lens">
            <Img className="after" src={pair.after} alt={`완성: ${pair.b}`} sizes="(max-width: 760px) 100vw, 1280px" />
          </div>
        </div>
        <div className="note">
          <h3>{pair.title}</h3>
          <p className="state"><span>시공 중</span><b><i /></b><span>완성</span></p>
        </div>
      </div>
    </article>
  );
};

const MajorProjects = () => (
  <>
    <Walk />
    <section className="time" aria-labelledby="time-title">
      <h2 id="time-title" className="wrap"><span className="thin">시간이 지날수록</span><br /> 완성되는 공간</h2>
      {pairs.map((p) => <Turn key={p.title} pair={p} />)}
    </section>
  </>
);

export default MajorProjects;
