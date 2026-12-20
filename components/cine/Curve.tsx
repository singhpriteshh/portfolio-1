export default function Curve({ fill }: { fill: string }) {
  return (
    <svg className="c-curve" viewBox="0 0 100 26" preserveAspectRatio="none" aria-hidden>
      <path d="M0 26 C 18 4, 82 4, 100 26 L100 27 L0 27 Z" fill={fill} />
    </svg>
  );
}
