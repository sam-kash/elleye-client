export default function ProjectorBeam() {
  return (
    <div
      data-projector-beam
      aria-hidden="true"
      className="pointer-events-none absolute left-[-32%] top-[-18%] h-[950px] w-[950px] rotate-[18deg] will-change-[opacity]"
    >
      <div className="absolute inset-0 bg-[conic-gradient(from_70deg_at_8%_20%,rgba(244,219,37,.24),rgba(244,219,37,.08),transparent_42%)] blur-3xl" />
      <div className="absolute inset-[12%] bg-[conic-gradient(from_72deg_at_8%_20%,rgba(255,248,192,.18),transparent_36%)] blur-2xl" />
    </div>
  );
}
