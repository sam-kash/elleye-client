export default function Container({
  children,
  className = "",
}) {
  return (
    <div
      className={`
        mx-auto
        w-full
        max-w-7xl
        px-5
        sm:px-8
        md:px-12
        lg:px-16
        ${className}
      `}
    >
      {children}
    </div>
  );
}
