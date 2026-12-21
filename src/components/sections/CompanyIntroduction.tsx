import Img from '../common/Img';
import { experience, scenes } from '../../data/content';
import { clamp, narrow, useScroll } from '../../lib/scroll';

const SPEED = [-0.05, 0.09, 0.05, -0.08]; // 사진마다 조금씩 다른 속도로 흘러요

const CompanyIntroduction = () => {
  const ref = useScroll<HTMLElement>((el) => {
    el.querySelectorAll<HTMLElement>('.drift').forEach((f, i) => {
      if (narrow.matches) { f.style.transform = ''; return; }
      const r = f.parentElement!.getBoundingClientRect();
      const d = clamp((r.top + r.height / 2 - innerHeight / 2) / innerHeight, -1, 1);
      f.style.transform = `translateY(${d * SPEED[i] * innerHeight}px)`;
    });
  });

  return (
    <section className="company" aria-labelledby="exp-title" ref={ref}>
      <div className="wander">
        {scenes.map((s) => (
          <div key={s.src}><Img className="drift" src={s.src} alt={s.alt} sizes="(max-width: 760px) 60vw, 46vw" /></div>
        ))}
        <div className="exp">
          <h2 id="exp-title"><span className="thin">다양하고, 폭 넓은</span><br /> 조경 경험</h2>
          {experience.ranges.map(([from, to]) => (
            <p className="range" key={to}><span>{from}</span> <strong>{to}</strong></p>
          ))}
          <p className="kinds">{experience.fields}</p>
          <p className="close">{experience.close}</p>
          <div className="logo" role="img" aria-label="㈜스페이스 서정 로고" />
        </div>
      </div>
    </section>
  );
};

export default CompanyIntroduction;
