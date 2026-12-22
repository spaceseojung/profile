import Img from '../common/Img';
import { processes } from '../../data/content';
import { at, box, clamp, narrow, put, settle, useScroll } from '../../lib/scroll';

/* 12장을 한 화면에. 살짝 어긋나 있던 사진이 스크롤을 따라 한 줄로 맞아떨어져요 */
const DetailedProcesses = () => {
  const ref = useScroll<HTMLElement>((el) => {
    el.querySelectorAll<HTMLElement>('.wave').forEach((row) => {
      if (narrow.matches) { put(row, '--t', ''); settle(row); return; }
      const t = clamp((innerHeight - (box(row).top - at())) / (innerHeight * 0.3));
      put(row, '--t', t.toFixed(4));
    });
  });

  return (
    <section id="processes" className="processes" ref={ref}>
      <div className="wrap">
        <h2>세부 공종</h2>
        <div className="waves">
          {[processes.slice(0, 6), processes.slice(6)].map((row, i) => (
            <div className="wave" key={i}>
              {row.map((p) => (
                <figure key={p.src}>
                  <Img src={p.src} alt={p.alt} sizes="(max-width: 760px) 33vw, 210px" />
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

export default DetailedProcesses;
