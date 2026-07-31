export default function SectionTitle({
  eyebrow,
  title,
}) {
  return (
    <div className="mb-10">
      {eyebrow && (
        <p className="mb-3 uppercase tracking-[6px] text-[#F4DB25] text-sm">
          {eyebrow}
        </p>
      )}

      <h2 className="text-4xl md:text-5xl font-normal leading-none">
        {title}
      </h2>
    </div>
  );
}
