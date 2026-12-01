import PrismBackground from './PrismBackground';

interface HeroVideoBackgroundProps {
  entranceDone?: boolean;
}

export function HeroVideoBackground({ entranceDone = true }: HeroVideoBackgroundProps) {
  void entranceDone;

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 z-0 overflow-hidden bg-black contain-layout contain-paint transform-gpu"
    >
      <PrismBackground
        animationType="rotate"
        timeScale={0.5}
        height={3.5}
        baseWidth={5.5}
        scale={3.6}
        hueShift={0}
        colorFrequency={1}
        noise={0.5}
        glow={1}
        suspendWhenOffscreen={true}
      />
      <div className="pointer-events-none absolute inset-x-0 top-0 h-28 bg-gradient-to-b from-black/65 to-transparent" />
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-44 bg-gradient-to-t from-black via-black/65 to-transparent" />
    </div>
  );
}
