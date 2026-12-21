import { contact } from '../../data/content';
import { clamp, narrow, put, useScroll } from '../../lib/scroll';

const ContactInformation = () => {
  /* 둥근 언덕이 올라오면서 평평해져요 */
  const ref = useScroll<HTMLElement>((el, rect) => {
    if (narrow.matches) { put(el, 'border-radius', ''); return; }
    const c = (1 - clamp((innerHeight - rect.top) / (innerHeight * 0.8))) * 16;
    put(el, 'border-radius', `50% 50% 0 0 / ${c}vw ${c}vw 0 0`);
  });

  return (
  <section id="contact" className="contact" ref={ref}>
    <div className="wrap contact-in">
      <div>
        <h2>회사 연락처 및 정보</h2>
        <div className="logo" role="img" aria-label="㈜스페이스 서정 로고" />
      </div>
      <dl>
        {contact.map((c) => (
          <div key={c.label} className={c.big ? 'big' : ''}>
            <dt>{c.label}</dt>
            <dd>{c.href ? <a href={c.href}>{c.text}</a> : c.text}</dd>
          </div>
        ))}
      </dl>
    </div>
  </section>
  );
};

export default ContactInformation;
