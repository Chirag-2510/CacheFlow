type SectionTitleProps = {
  children: React.ReactNode;
};

export default function SectionTitle({
  children,
}: SectionTitleProps) {
  return (
    <h2 className="text-lg font-semibold tracking-tight">
      {children}
    </h2>
  );
}