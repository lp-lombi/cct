import { useState } from "react";
import "./DocsCorrector.css";
import { parseSsrDocs, buildDocsCommand } from "../../utils/parse-docs";
import type { SsrDocsEntry } from "../../utils/parse-docs";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faCopy } from "@fortawesome/free-solid-svg-icons";
import { useModal } from "../../modal/ModalProvider";
import ToolSection from "../pure/ToolSection";

export default function DocsCorrector() {
    const [entry, setEntry] = useState<SsrDocsEntry | null>(null);
    const [command, setCommand] = useState<string>("");
    const { mouseModal } = useModal();

    const handleInputChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
        const textarea = e.target;
        textarea.style.height = "auto";
        textarea.style.height = `${textarea.scrollHeight}px`;

        const parsed = parseSsrDocs(textarea.value);
        setEntry(parsed);
        setCommand(parsed ? buildDocsCommand(parsed) : "");
    };

    const handleCopy = (e: React.MouseEvent<HTMLButtonElement>) => {
        if (!command) return;
        navigator.clipboard.writeText(command);
        mouseModal(e, "Copiado");
    };

    return (
        <ToolSection title="Corrector DOCS">
            <textarea
                placeholder={"Pegar SSR DOCS (2.SSR DOCS AR HK1/I/AR/...)"}
                onChange={handleInputChange}
            />
            <div className="docs-result">
                {command ? (
                    <p>{command}</p>
                ) : (
                    <p className="no-data">Sin datos</p>
                )}
            </div>
            {entry && (
                <div className="docs-result" style={{ marginTop: "0.25rem", fontSize: "0.8rem", opacity: 0.75 }}>
                    <p>Pasajero: {entry.passengerRef} — {entry.lastName}/{entry.firstName}</p>
                    <p>Doc: {entry.docType} · {entry.issuingCountry} · {entry.docNumber}</p>
                    <p>Nac: {entry.nationality} · Nac: {entry.dob} · {entry.gender === "M" ? "Masc" : "Fem"} · Vto: {entry.expiry}</p>
                </div>
            )}
            <div className="docs-actions">
                <button
                    className="copy-all-btn"
                    disabled={!command}
                    onClick={handleCopy}
                >
                    <FontAwesomeIcon icon={faCopy} /> Copiar
                </button>
            </div>
        </ToolSection>
    );
}
