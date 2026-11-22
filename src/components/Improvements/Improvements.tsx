import { useState } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faCopy } from "@fortawesome/free-solid-svg-icons";
import ToolSection from "../pure/ToolSection";
import "./Improvements.css";

export default function Improvements() {
    const [copiedId, setCopiedId] = useState<string | null>(null);

    const bookmarklets = {
        example: {
            linkLabel: "Probar bookmarklet de ejemplo",
            description: "Al ejecutarlo, muestra un aviso para confirmar que funciona.",
            code: "javascript:alert('Bookmarklet de prueba')",
        },
        // Agregá nuevos bookmarklets como propiedades con una clave única.
    };

    const handleCopy = async (id: string, code: string) => {
        await navigator.clipboard.writeText(code);
        setCopiedId(id);
        window.setTimeout(() => {
            setCopiedId((currentId) => (currentId === id ? null : currentId));
        }, 1800);
    };

    // React blocks javascript: URLs passed as href props. This is a fixed,
    // local bookmarklet list, so set each URL directly on its rendered link.
    const setBookmarkletHref = (link: HTMLAnchorElement | null, code: string) => {
        link?.setAttribute("href", code);
    };

    return (
        <ToolSection title="Mejoras">
            <div className="improvements-content">
                <p>
                    Guardá este link (bookmarklet) en marcadores arrastrando el enlace a
                    la barra de marcadores. También podés crear un marcador y
                    pegar el texto de abajo en el campo URL.
                </p>

                {Object.entries(bookmarklets).map(([id, bookmarklet]) => (
                    <div className="improvements-bookmarklet-card" key={id}>
                        <a
                            ref={(link) => setBookmarkletHref(link, bookmarklet.code)}
                            className="improvements-bookmarklet-link"
                        >
                            {bookmarklet.linkLabel}
                        </a>
                        <p className="improvements-bookmarklet-description">
                            {bookmarklet.description}
                        </p>
                        <div className="improvements-bookmarklet-code-row">
                            <code>{bookmarklet.code}</code>
                            <button
                                onClick={() => handleCopy(id, bookmarklet.code)}
                                aria-label="Copiar bookmarklet"
                            >
                                <FontAwesomeIcon icon={faCopy} />{" "}
                                {copiedId === id ? "Copiado" : "Copiar"}
                            </button>
                        </div>
                    </div>
                ))}
            </div>
        </ToolSection>
    );
}
