// Fondo global continuo: un solo campo fijo detrás de todas las secciones,
// para que no se note ninguna división entre ellas.
export default function AmbientBg() {
  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 -z-10 bg-ink">
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(55% 40% at 18% 12%, rgba(255,122,24,0.09), transparent 60%)," +
            "radial-gradient(50% 45% at 85% 48%, rgba(255,158,61,0.07), transparent 62%)," +
            "radial-gradient(65% 50% at 50% 100%, rgba(255,122,24,0.08), transparent 66%)",
        }}
      />
      <div
        className="absolute inset-0"
        style={{
          background:
            "linear-gradient(180deg, rgba(0,0,0,0.35) 0%, transparent 18%, transparent 82%, rgba(0,0,0,0.45) 100%)",
        }}
      />
      <div className="grain absolute inset-0" />
    </div>
  );
}
