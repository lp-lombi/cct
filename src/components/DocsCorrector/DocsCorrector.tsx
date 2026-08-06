import { useState } from "react";
import "./DocsCorrector.css";
import {
    parseCombinedInput,
    buildDocsCommand,
} from "../../utils/parse-docs";
import type { SsrDocsEntry } from "../../utils/parse-docs";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faCopy } from "@fortawesome/free-solid-svg-icons";
import { useModal } from "../../modal/ModalProvider";
import ToolSection from "../pure/ToolSection";

const GENDER_LABEL: Record<string, string> = { M: "M", F: "F" };

export default function DocsCorrector() {
    const [entries, setEntries] = useState<SsrDocsEntry[]>([]);
    const { mouseModal } = useModal();

    const handleInputChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
        const textarea = e.target;
        textarea.style.height = "auto";
        textarea.style.height = `${textarea.scrollHeight}px`;
        setEntries(parseCombinedInput(textarea.value));
    };

    const handleCopyAll = (e: React.MouseEvent<HTMLButtonElement>) => {
        const text = entries.map(buildDocsCommand).join("\n");
        navigator.clipboard.writeText(text);
        mouseModal(e, "Copiado");
    };

    const handleCopyOne = (
        e: React.MouseEvent<HTMLButtonElement>,
        entry: SsrDocsEntry,
    ) => {
        navigator.clipboard.writeText(buildDocsCommand(entry));
        mouseModal(e, "Copiado");
    };

    const hasEntries = entries.length > 0;

    return (
        <ToolSection title="Corrector DOCS">
            <textarea
                placeholder="Insertar DOCS ( *N*P4D )"
                onChange={handleInputChange}
            />

            {/* Commands output */}
            <div className="docs-result">
                {hasEntries ? (
                    entries.map((entry) => (
                        <div key={entry.passengerRef + entry.docNumber} className="docs-result-row">
                            <span className="docs-command">{buildDocsCommand(entry)}</span>
                            <button
                                className="docs-copy-one"
                                onClick={(e) => handleCopyOne(e, entry)}
                                title="Copiar"
                            >
                                <FontAwesomeIcon icon={faCopy} />
                            </button>
                        </div>
                    ))
                ) : (
                    <p className="no-data">Sin datos</p>
                )}
            </div>

            {/* Condensed summary */}
            {hasEntries && (
                <div className="docs-summary">
                    {entries.map((entry) => (
                        <p key={entry.passengerRef + entry.docNumber}>
                            <span className="docs-ref">{entry.passengerRef}</span>
                            {" "}
                            {entry.lastName}/{entry.firstName}
                            {" · "}
                            {entry.docType} {entry.issuingCountry} {entry.docNumber}
                            {" · "}
                            {entry.dob} {GENDER_LABEL[entry.gender] ?? entry.gender}
                            {" · vto "}{entry.expiry}
                        </p>
                    ))}
                </div>
            )}

            <div className="docs-actions">
                <button
                    className="copy-all-btn"
                    disabled={!hasEntries}
                    onClick={handleCopyAll}
                >
                    <FontAwesomeIcon icon={faCopy} /> Copiar todo
                </button>
            </div>
        </ToolSection>
    );
}
