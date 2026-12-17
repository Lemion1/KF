const STATIC_GRAIN_TILE =
  "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='128' height='128' viewBox='0 0 128 128'%3E%3Cg fill='%231A1D1B'%3E%3Ccircle cx='12' cy='18' r='0.8' fill-opacity='0.35'/%3E%3Ccircle cx='48' cy='11' r='0.7' fill-opacity='0.25'/%3E%3Ccircle cx='87' cy='24' r='0.9' fill-opacity='0.3'/%3E%3Ccircle cx='116' cy='14' r='0.7' fill-opacity='0.22'/%3E%3Ccircle cx='28' cy='46' r='0.9' fill-opacity='0.28'/%3E%3Ccircle cx='66' cy='41' r='0.7' fill-opacity='0.32'/%3E%3Ccircle cx='103' cy='53' r='0.8' fill-opacity='0.26'/%3E%3Ccircle cx='9' cy='76' r='0.7' fill-opacity='0.3'/%3E%3Ccircle cx='44' cy='84' r='0.8' fill-opacity='0.25'/%3E%3Ccircle cx='79' cy='71' r='0.9' fill-opacity='0.34'/%3E%3Ccircle cx='118' cy='88' r='0.7' fill-opacity='0.28'/%3E%3Ccircle cx='22' cy='112' r='0.8' fill-opacity='0.32'/%3E%3Ccircle cx='59' cy='106' r='0.9' fill-opacity='0.24'/%3E%3Ccircle cx='94' cy='116' r='0.7' fill-opacity='0.3'/%3E%3Ccircle cx='111' cy='34' r='0.6' fill-opacity='0.2'/%3E%3Ccircle cx='35' cy='64' r='0.6' fill-opacity='0.22'/%3E%3Ccircle cx='72' cy='96' r='0.6' fill-opacity='0.25'/%3E%3C/g%3E%3C/svg%3E\")";

export function NoiseOverlay() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-40 hidden opacity-[0.04] md:block"
      style={{
        backgroundImage: STATIC_GRAIN_TILE,
        backgroundRepeat: 'repeat',
        backgroundSize: '128px 128px',
      }}
    />
  );
}
