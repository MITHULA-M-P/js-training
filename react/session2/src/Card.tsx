import type { ReactNode } from "react";

interface CardProps {
  title: string;
  children?: ReactNode;
}

function Card({ title, children }: CardProps) {
  return (
    <div className="card">
      <h2 className="card-title">{title}</h2>

      {children && (
        <div className="card-body">
          {children}
        </div>
      )}
    </div>
  );
}

export default Card;