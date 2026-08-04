type ButtonProps = {
  children: React.ReactNode;
  onClick?: () => void;
  variant?: "primary" | "secondary" | "danger";
};

export default function Button({
  children,
  onClick,
  variant = "primary",
}: ButtonProps) {
  const styles = {
    primary:
      "bg-blue-600 hover:bg-blue-500",

    secondary:
      "bg-slate-700 hover:bg-slate-600",

    danger:
      "bg-red-600 hover:bg-red-500",
  };

  return (
    <button
      onClick={onClick}
      className={`w-full rounded-lg py-2 font-semibold transition-colors ${styles[variant]}`}
    >
      {children}
    </button>
  );
}