const variants = {
  primary: `
    bg-white
    text-black
    hover:bg-white/85
  `,
  secondary: `
    bg-[rgba(109,109,110,0.7)]
    text-white
    backdrop-blur-sm
    hover:bg-[rgba(109,109,110,0.5)]
  `,
  outline: `
    border
    border-white/70
    bg-transparent
    text-white
    hover:border-white
    hover:bg-white/10
  `,
  accent: `
    border border-[#fff48a]/80
    bg-[#F4DB25]
    text-black
    shadow-[0_8px_22px_rgba(244,219,37,0.18),inset_0_1px_0_rgba(255,255,255,0.6)]
    hover:bg-[#ffe94a]
    hover:shadow-[0_12px_28px_rgba(244,219,37,0.28),inset_0_1px_0_rgba(255,255,255,0.7)]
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
    sm: "px-4 py-1.5 text-[0.85rem] gap-1.5",
    md: "px-6 py-2 text-[1.05rem] gap-2.5",
  };

  return (
    <button
      className={`
        inline-flex
        items-center
        justify-center
        rounded-[3px]
        font-medium
        tracking-[-0.01em]
        transition-colors
        duration-150
        focus:outline-none
        focus-visible:ring-2
        focus-visible:ring-white/60
        focus-visible:ring-offset-2
        focus-visible:ring-offset-[#090909]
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