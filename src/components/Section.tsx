type SectionTitleProps = {
  title: string;
  subtitle?: string;
  emoji?: string;
};

export function SectionTitle({ title, subtitle, emoji }: SectionTitleProps) {
  return (
    <div style={{ marginBottom: 16 }} className="fade-in">
      <h2>{emoji ? `${emoji} ${title}` : title}</h2>
      {subtitle && <p className="muted" style={{ marginTop: -4 }}>{subtitle}</p>}
    </div>
  );
}


