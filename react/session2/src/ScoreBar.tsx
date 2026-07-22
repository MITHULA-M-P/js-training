// ScoreBar component is responsible only for displaying the score visually.

interface ScoreBarProps {
  score: number;
}

function ScoreBar({ score }: ScoreBarProps) {
  return (
    <div
      style={{
        background: "#ddd",
        borderRadius: "6px",
        height: "10px",
        width: "100%",
        margin: "10px 0",
      }}
    >
      <div
        style={{
          width: `${score}%`,
          background: score >= 50 ? "green" : "red",
          height: "10px",
          borderRadius: "6px",
        }}
      />
    </div>
  );
}

export default ScoreBar;