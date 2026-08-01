export default function SectionTitle({
  eyebrow,
  title,
}) {
  return (
    <div className="mb-8 md:mb-12">
      {eyebrow && (
        <p className="mb-2 text-xs font-semibold uppercase tracking-[4px] text-[#F4DB25] sm:text-sm sm:tracking-[6px]">
          {eyebrow}
        </p>
      )}

      <h2 className="font-['Bebas_Neue'] text-3xl sm:text-4xl md:text-5xl leading-tight text-white tracking-wide">
        {title}
      </h2>
    </div>
  );
}
