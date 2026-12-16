export function NoiseOverlay() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-40 hidden opacity-40 md:block"
      style={{
        backgroundImage:
          'radial-gradient(rgba(20, 54, 43, 0.08) 0.5px, transparent 0.5px)',
        backgroundSize: '4px 4px',
      }}
    />
  );
}
