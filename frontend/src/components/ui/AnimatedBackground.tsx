export function AnimatedBackground() {
  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
      <div className="absolute inset-0 bg-[color:var(--bg)]" />
      <div className="aurora-band absolute inset-x-[-15%] top-[-12rem] h-[42rem]" />
      <div className="grid-layer absolute inset-0 opacity-70" />
      <div className="scanline-layer absolute inset-0" />
      <div className="noise-layer absolute inset-0 opacity-[0.035]" />
    </div>
  );
}
