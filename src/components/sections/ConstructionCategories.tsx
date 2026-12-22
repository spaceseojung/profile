import Img from '../common/Img';
import { categories } from '../../data/content';
import { at, box, clamp, narrow, put, settle, useScroll } from '../../lib/scroll';

/* 17장을 한 화면에. 폭이 제각각인 사진을 돌담처럼 맞물려 쌓고, 화면에 들어올 때 원에서 네모로 열려요 */
const ConstructionCategories = () => {
  const ref = useScroll<HTMLElement>((el) => {
    el.querySelectorAll<HTMLElement>('.pic').forEach((pic, i) => {
      if (narrow.matches) { put(pic, 'clip-path', ''); settle(pic); return; }
      const t = clamp((innerHeight - (box(pic).top - at())) / (innerHeight * 0.14) - (i % 3) * 0.06);
      put(pic, 'clip-path', t === 1 ? 'none' : `circle(${28 + t * 74}% at 50% 50%)`);
    });
  });

  return (
    <section id="categories" className="categories" ref={ref}>
      <div className="wrap">
        <h2>시공 분야</h2>
        <div className="wall">
          {categories.map((c) => (
            <figure key={c.src}>
              <div className="pic"><Img src={c.src} alt={c.alt} sizes="(max-width: 760px) 45vw, 300px" /></div>
              <figcaption>{c.title}</figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ConstructionCategories;
