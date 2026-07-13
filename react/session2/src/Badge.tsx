// Badge component displays a small colored label.

interface BadgeProps {
  label: string;
  color: string;
}

function Badge({ label, color }: BadgeProps) {
  return (
    <span
      style={{
        background: color,
        color: "white",
        padding: "4px 10px",
        borderRadius: "5px",
        fontSize: "12px",
      }}
    >
      {label}
    </span>
  );
}

export default Badge;