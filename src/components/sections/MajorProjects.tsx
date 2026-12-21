import Img from '../common/Img';
import { pairs, projects } from '../../data/content';
import { clamp, narrow, passed, preload, useScroll } from '../../lib/scroll';

/* 큰 사진과 작은 사진을 두 장씩 묶어요 */
const pairUp = projects.flatMap((p, i) => (i % 2 ? [] : [[p, projects[i + 1]] as const]));

/* 산책로를 따라 시공 사례를 지나가요. 넓은 화면은 옆으로, 폰은 아래로 걸어요 */
const Walk = () => {
  const ref = useScroll<HTMLElement>((el, rect) => {
    preload(el);
    const stage = el.querySelector<HTMLElement>('.stage')!, track = el.querySelector<HTMLElement>('.track')!;
    const [across, down] = el.querySelectorAll<HTMLElement>('.path');
    if (narrow.matches) {
      el.style.height = track.style.transform = '';
      down.style.clipPath = `inset(0 0 ${clamp(1 - (innerHeight * 0.72 - rect.top) / rect.height) * 100}% 0)`;
      el.querySelectorAll<HTMLElement>('figure').forEach((f, i) => {
        const t = clamp((innerHeight - f.getBoundingClientRect().top) / (innerHeight * 0.45));
        f.style.transform = `translateX(${(1 - t) * (i % 2 ? 1 : -1) * 16}px)`;
      });
      return;
    }
    el.querySelectorAll<HTMLElement>('.big').forEach((f) => { f.style.transform = ''; });
    const travel = Math.max(0, track.scrollWidth - stage.offsetWidth);
    const height = `${travel + stage.offsetHeight}px`;
    if (el.style.height !== height) { el.style.height = height; rect = el.getBoundingClientRect(); }
    const x = passed(rect, stage) * travel;
    track.style.transform = `translateX(${-x}px)`;
    /* 작은 사진은 조금 더 멀리 있는 것처럼 살짝 다르게 움직여요 */
    el.querySelectorAll<HTMLElement>('.small').forEach((f) => {
      const r = f.parentElement!.getBoundingClientRect();
      f.style.transform = `translateX(${clamp((r.left + r.width / 2) / stage.offsetWidth - 0.5, -1, 1) * stage.offsetWidth * 0.05}px)`;
    });
    across.style.clipPath =
      `inset(0 ${Math.max(0, track.scrollWidth - x - stage.offsetWidth * 0.72)}px 0 0)`;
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
                  <Img src={p.src} alt={p.alt} sizes="(max-width: 760px) 82vw, 34vw" />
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
  const ref = useScroll<HTMLElement>((el, rect) => {
    const stage = el.querySelector<HTMLElement>('.stage')!, frame = el.querySelector<HTMLElement>('.frame')!;
    const t = clamp((passed(rect, stage) - 0.04) / 0.82);
    const r = (Math.hypot(frame.offsetWidth, frame.offsetHeight) / 2 + 4) * t;
    el.querySelector<HTMLElement>('.after')!.style.clipPath = `circle(${r}px at 50% 50%)`;
    const ring = el.querySelector<HTMLElement>('.edge')!;
    ring.style.width = ring.style.height = `${r * 2}px`;
    const [a, b] = el.querySelectorAll<HTMLElement>('.state span');
    a.style.opacity = String(1 - 0.55 * t);
    b.style.opacity = String(0.45 + 0.55 * t);
    el.querySelector<HTMLElement>('.state i')!.style.transform = `scaleX(${t})`;
  });

  return (
    <article className="turn" ref={ref}>
      <div className="stage">
        <div className="frame">
          <Img src={pair.before} alt={`시공 중: ${pair.a}`} sizes="(max-width: 760px) 100vw, 1280px" />
          <Img className="after" src={pair.after} alt={`완성: ${pair.b}`} sizes="(max-width: 760px) 100vw, 1280px" />
          <div className="edge" />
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
