const variants = {
  primary: `
    bg-[#F4DB25]
    text-black
    shadow-lg shadow-[#F4DB25]/20
    hover:bg-[#ffe94a]
  `,
  secondary: `
    bg-zinc-800
    text-white
    hover:bg-zinc-700
  `,
  outline: `
    border
    border-white/20
    bg-white/5
    text-zinc-200
    hover:border-white
    hover:bg-white/15
  `,
  accent: `
    border border-[#F4DB25]/40
    bg-[#F4DB25]/10
    text-[#F4DB25]
    hover:bg-[#F4DB25]
    hover:text-black
  `,
};

export default function Button({
  children,
  className = "",
  variant = "primary",
  size = "md",
  ...props
}) {
  const sizes = {
    sm: "px-5 py-2.5 text-xs sm:text-sm gap-2.5",
    md: "px-7 py-3.5 sm:px-8 sm:py-4 text-sm sm:text-base gap-3",
  };

  return (
    <button
      className={`
        inline-flex
        items-center
        justify-center
        whitespace-nowrap
        rounded-full
        font-semibold
        tracking-wide
        transition-all
        duration-300
        focus:outline-none
        focus-visible:ring-2
        focus-visible:ring-[#F4DB25]
        disabled:pointer-events-none
        disabled:opacity-50
        ${sizes[size]}
        ${variants[variant]}
        ${className}
      `}
      {...props}
    >
      {children}
    </button>
  );
}