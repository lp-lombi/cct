import { useState } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faChevronDown, faChevronRight } from "@fortawesome/free-solid-svg-icons";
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
      <h3>
        <button
          type="button"
          className="tool-section-toggle"
          aria-expanded={isExpanded}
          onClick={() => setIsExpanded(!isExpanded)}
        >
          <span>{title}</span>
          <FontAwesomeIcon
            className="tool-section-toggle-icon"
            icon={isExpanded ? faChevronDown : faChevronRight}
            aria-hidden="true"
          />
        </button>
      </h3>
      {isExpanded && children}
    </section>
  );
}
