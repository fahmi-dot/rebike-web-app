const variants = {
  primary:
    "bg-brand-primary text-white hover:bg-brand-hover disabled:bg-slate-400",
  secondary:
    "bg-slate-200 text-slate-800 hover:bg-slate-300 disabled:bg-slate-100",
  danger: "bg-danger text-white hover:bg-danger-hover disabled:bg-red-300",
};

const sizes = {
  md: "px-4 py-2 text-sm",
  sm: "px-3 py-1 text-xs",
};

export default function Button({
  children,
  onClick,
  variant = "primary",
  size = "md",
  type = "button",
  disabled = false,
  className = "",
}) {
  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      className={`rounded-lg font-semibold transition-colors ${variants[variant]} ${sizes[size]} ${className}`}
    >
      {children}
    </button>
  );
}
