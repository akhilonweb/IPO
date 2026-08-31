interface CoverProps {
  from: string;
  to: string;
  label: string;
  height?: number;
}

export default function Cover({ from, to, label, height }: CoverProps) {
  return (
    <div
      className="cover"
      style={{
        height,
        background: `linear-gradient(135deg, ${from}, ${to})`,
      }}
    >
      <span>{label}</span>
    </div>
  );
}
