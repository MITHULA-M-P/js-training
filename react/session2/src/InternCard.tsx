import Avatar from "./Avatar";
import Badge from "./Badge";
import ScoreBar from "./ScoreBar";

// Interface keeps props organized and reusable.

interface InternCardProps {
  name: string;
  score: number;
  isPresent: boolean;
  role: string;
}

function InternCard({
  name,
  score,
  isPresent,
  role,
}: InternCardProps) {

  // Props are read-only.
  // Never modify props directly.
  const adjustedScore = score >= 90 ? score : score + 5;

  return (
    <div className="card">

      <Avatar name={name} />

      <h2>{name}</h2>

      <p>Original Score: {score}</p>

      <p>Adjusted Score: {adjustedScore}</p>

      <ScoreBar score={score} />

      <div
        style={{
          display: "flex",
          gap: "8px",
          marginTop: "10px",
          flexWrap: "wrap",
        }}
      >
        <Badge
          label={role}
          color="#4f46e5"
        />

        <Badge
          label={isPresent ? "Present" : "Absent"}
          color={isPresent ? "green" : "red"}
        />

        {score >= 90 && (
          <Badge
            label="Top Performer"
            color="orange"
          />
        )}
      </div>

    </div>
  );
}

export default InternCard;