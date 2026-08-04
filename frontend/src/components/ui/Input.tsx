type InputProps = {
  label: string;
  value: string;
  placeholder?: string;
  onChange: (value: string) => void;
};

export default function Input({
  label,
  value,
  placeholder,
  onChange,
}: InputProps) {
  return (
    <div className="space-y-1">

      <label className="text-xs uppercase tracking-wider text-[var(--text-secondary)]">
        {label}
      </label>

      <input
        value={value}
        placeholder={placeholder}
        onChange={(e) => onChange(e.target.value)}
        className="w-full rounded-lg border border-[var(--border)] bg-[var(--bg-primary)] px-3 py-2 outline-none focus:border-[var(--accent)]"
      />

    </div>
  );
}