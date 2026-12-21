import Img from '../common/Img';
import { career } from '../../data/content';
import { clamp, useScroll } from '../../lib/scroll';

const CEOIntroduction = () => {
  /* 사진은 그대로 두고, 지나가는 동안 아주 조금만 작아져요 */
  const ref = useScroll<HTMLElement>((el) => {
    const f = el.querySelector<HTMLElement>('.tall')!, r = f.getBoundingClientRect();
    const t = clamp((innerHeight - r.top) / (innerHeight + r.height));
    f.querySelector('img')!.style.transform = `scale(${1.06 - 0.06 * t})`;
  });

  return (
    <section id="ceo" className="ceo" ref={ref}>
      <div className="wrap ceo-in">
        <div className="tall">
          <Img src="/images/ceo/ceo_1" alt="정원에서 분재를 손질하는 이미선 대표이사" sizes="(max-width: 760px) 100vw, 45vw" />
        </div>
        <div>
          <h2>대표이사 주요약력</h2>
          <p className="name">이미선 <span>{career[0]}</span></p>
          <ul>{career.slice(1).map((c) => <li key={c}>{c}</li>)}</ul>
        </div>
      </div>
    </section>
  );
};

export default CEOIntroduction;
