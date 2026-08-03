import clsx from "clsx";

type PanelProps = {
    title?: string;
    children: React.ReactNode;
    className?: string;
};

export default function Panel({
    title,
    children,
    className,
}: PanelProps) {
    return (
        <section
            className={clsx(
                "rounded-xl border border-[var(--border)] bg-[var(--panel)] p-5 shadow-sm",
                className
            )}
        >
            {title && (
                <h2 className="mb-4 text-sm font-semibold uppercase tracking-wider text-[var(--text-secondary)]">
                    {title}
                </h2>
            )}

            {children}
        </section>
    );
}