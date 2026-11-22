import { useState } from "react";
import "./ToolSection.css";

export default function ToolSection({
  title,
  children,
  defaultExpanded = true,
}: {
  title: string;
  children: React.ReactNode;
  defaultExpanded?: boolean;
}) {
  const [isExpanded, setIsExpanded] = useState(defaultExpanded);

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
