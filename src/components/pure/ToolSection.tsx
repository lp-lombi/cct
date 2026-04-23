import { useState } from "react";
import "./ToolSection.css";

export default function ToolSection({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  const [isExpanded, setIsExpanded] = useState(true);

  return (
    <section className="tool-section">
      <h3
        onClick={() => {
          setIsExpanded(!isExpanded);
        }}
      >
        {isExpanded ? "▼" : "▶"} {title}
      </h3>
      {isExpanded && children}
    </section>
  );
}
