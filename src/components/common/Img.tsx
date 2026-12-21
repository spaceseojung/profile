type Props = { src: string; alt: string; sizes: string; className?: string };

/* 화면 폭에 맞는 크기의 사진을 골라 받아요 */
const Img = ({ src, alt, sizes, className }: Props) => (
  <img
    className={className}
    src={`${src}.webp`}
    srcSet={`${src}-s.webp 800w, ${src}.webp 1600w`}
    sizes={sizes}
    alt={alt}
    loading="lazy"
    decoding="async"
  />
);

export default Img;
